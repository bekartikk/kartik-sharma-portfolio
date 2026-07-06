export type Role = "user" | "assistant" | "system";

export interface Message {
  id: string;
  role: Role;
  content: string;
  createdAt: number;
  suggestedOptions?: string[];
  relatedTopics?: string[];
}

export interface ToolCall {
  name: string;
  arguments: Record<string, unknown>;
}

export type EntityType = 
  | "Project" 
  | "Patent" 
  | "Research" 
  | "Certification" 
  | "Education" 
  | "Skill" 
  | "Technology" 
  | "Learning Topic" 
  | "Career" 
  | "Contact"
  | "General" 
  | null;

export interface ConversationContext {
  topic: string | null;
  entity: string | null;
  entityType: EntityType;
  unrelatedTurns: number;
  discussionStage: string | null;
  discussedStages: string[];
}

export interface KnowledgeEntity {
  id: string;
  title: string;
  keywords: string[];
  stages: Record<string, string>;
  related: string[];
  entityType: EntityType;
}

export interface LLMProvider {
  sendMessage(
    messages: Message[],
    context: ConversationContext,
    onChunk: (text: string) => void,
    onContextUpdate: (context: ConversationContext) => void,
    onToolCall?: (tool: ToolCall) => void,
    onSuggestedOptions?: (options: string[]) => void,
    onRelatedTopics?: (related: string[]) => void
  ): Promise<void>;
}
