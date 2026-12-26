import { LLMProvider, Message, ToolCall, KnowledgeEntity, ConversationContext } from "./types";
import { PORTFOLIO_KNOWLEDGE } from "./PortfolioKnowledge";
import { PortfolioActions } from "./PortfolioActions";

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function matchesKeyword(normalizedQuery: string, keyword: string): boolean {
  const normalizedKeyword = keyword.toLowerCase().replace(/[^a-z0-9 ]/g, "").trim();
  if (!normalizedKeyword) return false;
  const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegExp(normalizedKeyword)}(?:$|[^a-z0-9])`);
  return pattern.test(normalizedQuery);
}

export class PortfolioEngine implements LLMProvider {
  
  private detectEntity(query: string): KnowledgeEntity | null {
    const lowerQuery = query.toLowerCase().replace(/[^a-z0-9 ]/g, " ").replace(/\s+/g, " ").trim();
    let bestMatch: KnowledgeEntity | null = null;
    let maxMatchLen = 0;
    
    for (const entity of PORTFOLIO_KNOWLEDGE) {
      for (const keyword of entity.keywords) {
        if (matchesKeyword(lowerQuery, keyword) && keyword.length > maxMatchLen) {
          bestMatch = entity;
          maxMatchLen = keyword.length;
        }
      }
    }
    return bestMatch;
  }

  private detectDirectStage(query: string, entity: KnowledgeEntity): string | null {
    const normalized = query.toLowerCase().trim();
    for (const stage of Object.keys(entity.stages)) {
      if (stage.toLowerCase() === normalized) {
        return stage;
      }
    }
    return null;
  }

  private isResumeIntent(query: string): boolean {
    return /\b(resume|cv)\b/i.test(query);
  }

  private detectStageRequest(query: string, availableStages: string[]): string | null {
    const lowerQuery = query.toLowerCase();
    
    // Direct match
    for (const stage of availableStages) {
      if (lowerQuery.includes(stage.toLowerCase())) {
        return stage;
      }
    }
    
    // Interview Mode Mapping
    if (lowerQuery.includes("why did you build") || lowerQuery.includes("motivation")) {
      if (availableStages.includes("Problem Being Solved")) return "Problem Being Solved";
    }
    if (lowerQuery.includes("why this architecture") || lowerQuery.includes("how did you design") || lowerQuery.includes("architecture")) {
      if (availableStages.includes("Architecture")) return "Architecture";
    }
    if (lowerQuery.includes("how do you use ai") || lowerQuery.includes("tech") || lowerQuery.includes("stack") || lowerQuery.includes("backend") || lowerQuery.includes("frontend")) {
      if (availableStages.includes("Technologies")) return "Technologies";
      if (availableStages.includes("Implementation")) return "Implementation";
    }
    if (lowerQuery.includes("contribution") || lowerQuery.includes("did you do")) {
      if (availableStages.includes("Implementation")) return "Implementation";
    }
    if (lowerQuery.includes("challenge") || lowerQuery.includes("debug") || lowerQuery.includes("tradeoff")) {
      if (availableStages.includes("Engineering Challenges")) return "Engineering Challenges";
    }
    if (lowerQuery.includes("what did you learn") || lowerQuery.includes("learn")) {
      if (availableStages.includes("Lessons Learned")) return "Lessons Learned";
    }
    if (lowerQuery.includes("improve today") || lowerQuery.includes("future")) {
      if (availableStages.includes("Future Improvements")) return "Future Improvements";
    }
    
    return null;
  }

  private planner(query: string, context: ConversationContext): { 
    updatedContext: ConversationContext, 
    knowledge: KnowledgeEntity | null,
    clarificationOptions?: string[]
  } {
    const updatedContext = { ...context };
    let knowledge: KnowledgeEntity | null = null;
    let clarificationOptions: string[] | undefined = undefined;
    const lowerQuery = query.toLowerCase();

    // 0. Explicit Resume Intent
    if (this.isResumeIntent(query)) {
      const resumeEntity = PORTFOLIO_KNOWLEDGE.find((e) => e.id === "resume_doc") || null;
      if (resumeEntity) {
        updatedContext.entity = resumeEntity.title;
        updatedContext.entityType = resumeEntity.entityType || null;
        updatedContext.topic = resumeEntity.entityType || null;
        updatedContext.unrelatedTurns = 0;
        updatedContext.discussionStage = "Overview";
        updatedContext.discussedStages = ["Overview"];
        return { updatedContext, knowledge: resumeEntity };
      }
    }

    // 0.5. Active Entity Exact Stage Selection (e.g., clicking "Details" after "contact")
    if (context.entity) {
      const activeEntity = PORTFOLIO_KNOWLEDGE.find((e) => e.title === context.entity) || null;
      if (activeEntity) {
        const directStage = this.detectDirectStage(query, activeEntity);
        if (directStage) {
          updatedContext.discussionStage = directStage;
          updatedContext.unrelatedTurns = 0;
          updatedContext.discussedStages = Array.from(
            new Set([...(updatedContext.discussedStages || []), directStage])
          );
          return { updatedContext, knowledge: activeEntity };
        }
      }
    }

    const detected = this.detectEntity(query);

    // 1. Entity Focus
    if (detected) {
      updatedContext.entity = detected.title;
      updatedContext.entityType = detected.entityType || null;
      updatedContext.topic = detected.entityType || null;
      updatedContext.unrelatedTurns = 0;
      knowledge = detected;
      
      const requestedStage = this.detectStageRequest(query, Object.keys(knowledge.stages));
      updatedContext.discussionStage = requestedStage || "Overview";
      
      if (!updatedContext.discussedStages) updatedContext.discussedStages = [];
      if (!updatedContext.discussedStages.includes(updatedContext.discussionStage)) {
         updatedContext.discussedStages.push(updatedContext.discussionStage);
      }
      
      return { updatedContext, knowledge };
    }

    // 2. Ambiguity Detection & Clarification
    const isAmbiguousSpecificQuestion = lowerQuery.includes("architecture") || lowerQuery.includes("tech") || lowerQuery.includes("challenge") || lowerQuery.includes("implementation");
    
    if (isAmbiguousSpecificQuestion && (!context.entity || context.unrelatedTurns >= 2)) {
      clarificationOptions = PORTFOLIO_KNOWLEDGE.filter(k => k.entityType === "Project").map(k => k.title);
      return { updatedContext, knowledge: null, clarificationOptions };
    }

    // 3. Context Continuation
    if (context.entity && context.unrelatedTurns < 2) {
      knowledge = PORTFOLIO_KNOWLEDGE.find(e => e.title === context.entity) || null;
      if (knowledge) {
        const requestedStage = this.detectStageRequest(query, Object.keys(knowledge.stages));
        
        if (requestedStage) {
           updatedContext.discussionStage = requestedStage;
           updatedContext.unrelatedTurns = 0;
           if (!updatedContext.discussedStages.includes(requestedStage)) {
             updatedContext.discussedStages.push(requestedStage);
           }
        } else {
           updatedContext.unrelatedTurns += 1;
        }
      }
    } else {
      updatedContext.entity = null;
      updatedContext.entityType = null;
      updatedContext.topic = null;
      updatedContext.discussionStage = null;
      updatedContext.discussedStages = [];
      updatedContext.unrelatedTurns = 0;
    }

    return { updatedContext, knowledge };
  }

  private determineToolCalls(knowledge: KnowledgeEntity | null): ToolCall | null {
    if (!knowledge || !knowledge.entityType) return null;

    if (knowledge.id === "resume_doc") {
      return { name: "downloadResume", arguments: {} };
    }
    
    switch (knowledge.entityType) {
      case "Project": return { name: "scrollToSection", arguments: { sectionId: "projects" } };
      case "Patent":
      case "Research": return { name: "scrollToSection", arguments: { sectionId: "innovation" } };
      case "Skill":
      case "Technology":
      case "Learning Topic": return { name: "scrollToSection", arguments: { sectionId: "skills" } };
      case "Contact": return { name: "scrollToSection", arguments: { sectionId: "contact" } };
      case "Education":
      case "Certification": return { name: "scrollToSection", arguments: { sectionId: "academic-journey" } };
      default: return null;
    }
  }

  private generateResponse(
    query: string, 
    knowledge: KnowledgeEntity | null, 
    context: ConversationContext,
    clarificationOptions?: string[]
  ): { text: string, options?: string[], related?: string[] } {
    const lowerQuery = query.toLowerCase();

    if (clarificationOptions) {
      return {
        text: "I have information about several projects in my portfolio. Which one would you like to discuss?",
        options: clarificationOptions
      };
    }

    if (knowledge && context.discussionStage) {
      const stageContent = knowledge.stages[context.discussionStage];
      
      const allStages = Object.keys(knowledge.stages);
      const remainingOptions = allStages.filter(s => !context.discussedStages.includes(s));
      
      if (!stageContent) {
        return {
           text: `I don't have specific information about the **${context.discussionStage}** for ${knowledge.title}, but I can tell you about:`,
           options: remainingOptions
        };
      }

      // Natural Conversation Delivery without repetitive prefixes
      const resText = stageContent;

      // Smart guidance
      let related = knowledge.related.length > 0 ? knowledge.related : undefined;
      const options = remainingOptions.length > 0 ? remainingOptions : undefined;

      // If they finished a project's stages, guide them globally
      if (remainingOptions.length === 0 && knowledge.entityType === "Project") {
        related = ["Research Paper", "Innovation Hub", "Certifications", "About Kartik"];
      }

      return {
        text: resText,
        options,
        related
      };
    }

    if (/\b(hi|hello|hey)\b/.test(lowerQuery)) {
      return {
        text: "Hello! I am Kartik's AI Portfolio Assistant. I can help you explore his projects, technical skills, or research. What would you like to know?"
      };
    }

    if (context.entity && context.unrelatedTurns > 0) {
      return {
        text: `I couldn't find verified information about that aspect. We were discussing **${context.entity}**. What else would you like to know about it?`,
        options: knowledge ? Object.keys(knowledge.stages).filter(s => !context.discussedStages.includes(s)) : undefined
      };
    }

    return {
      text: "I couldn't find verified information about that in my portfolio. I only answer using verified project and profile data to ensure technical accuracy. You can ask me about projects, skills, patents, or general interview questions like 'Why should we hire you?'"
    };
  }

  async sendMessage(
    messages: Message[],
    context: ConversationContext,
    onChunk: (text: string) => void,
    onContextUpdate: (context: ConversationContext) => void,
    onToolCall?: (tool: ToolCall) => void,
    onSuggestedOptions?: (options: string[]) => void,
    onRelatedTopics?: (related: string[]) => void
  ): Promise<void> {
    const lastUserMessage = messages[messages.length - 1].content;
    
    await new Promise(resolve => setTimeout(resolve, 300));

    const { updatedContext, knowledge, clarificationOptions } = this.planner(lastUserMessage, context);
    
    const tool = this.determineToolCalls(knowledge);
    
    if (tool && onToolCall) {
      onToolCall(tool);
      if (tool.name === "scrollToSection" && tool.arguments && typeof tool.arguments.sectionId === "string") {
        PortfolioActions.scrollToSection(tool.arguments.sectionId);
      } else {
        const action = PortfolioActions[tool.name as keyof typeof PortfolioActions] as (args?: unknown) => void;
        if (action) action(tool.arguments);
      }
    }

    const response = this.generateResponse(lastUserMessage, knowledge, updatedContext, clarificationOptions);

    onContextUpdate(updatedContext);

    const words = response.text.split(" ");
    for (let i = 0; i < words.length; i++) {
      onChunk(words[i] + (i === words.length - 1 ? "" : " "));
      await new Promise(resolve => setTimeout(resolve, Math.random() * 20 + 5));
    }
    
    if (response.options && onSuggestedOptions) {
       onSuggestedOptions(response.options);
    }
    if (response.related && onRelatedTopics) {
       onRelatedTopics(response.related);
    }
  }
}

