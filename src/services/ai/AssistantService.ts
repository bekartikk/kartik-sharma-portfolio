import { LLMProvider, Message, ToolCall } from "./types";
import { PortfolioEngine } from "./PortfolioEngine";

// Factory pattern for future swap-out
export class AssistantService {
  private provider: LLMProvider;

  constructor() {
    // In the future: if (env.OPENAI_KEY) this.provider = new OpenAIEngine();
    this.provider = new PortfolioEngine();
  }

  async streamResponse(
    messages: Message[],
    context: import("./types").ConversationContext,
    onChunk: (text: string) => void,
    onContextUpdate: (context: import("./types").ConversationContext) => void,
    onToolCall?: (tool: ToolCall) => void,
    onSuggestedOptions?: (options: string[]) => void,
    onRelatedTopics?: (related: string[]) => void
  ) {
    await this.provider.sendMessage(messages, context, onChunk, onContextUpdate, onToolCall, onSuggestedOptions, onRelatedTopics);
  }
}

export const assistantService = new AssistantService();
