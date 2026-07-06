"use client";
import React, { createContext, useContext, useState, ReactNode, useCallback } from "react";
import { Message, ToolCall, ConversationContext } from "@/services/ai/types";
import { assistantService } from "@/services/ai/AssistantService";

interface AssistantContextType {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
  messages: Message[];
  isTyping: boolean;
  sendMessage: (content: string) => void;
  clearHistory: () => void;
  conversationContext: ConversationContext;
}

const AssistantContext = createContext<AssistantContextType | undefined>(undefined);

export function AssistantProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: "welcome-msg",
      role: "assistant",
      content: "Hi! I'm Kartik's AI Assistant. I can help you navigate his portfolio, explain his projects, or detail his technical skills. How can I help you today?",
      createdAt: Date.now()
    }
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [conversationContext, setConversationContext] = useState<ConversationContext>({
    topic: null,
    entity: null,
    entityType: null,
    unrelatedTurns: 0,
    discussionStage: null,
    discussedStages: []
  });

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      role: "user",
      content,
      createdAt: Date.now(),
    };

    setMessages(prev => [...prev, userMsg]);
    setIsTyping(true);

    const assistantMsgId = (Date.now() + 1).toString();
    
    // Add empty assistant message that will be streamed into
    setMessages(prev => [
      ...prev,
      {
        id: assistantMsgId,
        role: "assistant",
        content: "",
        createdAt: Date.now()
      }
    ]);

    let accumulatedResponse = "";

    await assistantService.streamResponse(
      [...messages, userMsg],
      conversationContext,
      (chunk: string) => {
        accumulatedResponse += chunk;
        setMessages(prev => 
          prev.map(msg => 
            msg.id === assistantMsgId 
              ? { ...msg, content: accumulatedResponse }
              : msg
          )
        );
      },
      (newContext: ConversationContext) => {
        setConversationContext(newContext);
      },
      (tool: ToolCall) => {
        console.log("AI called tool:", tool.name);
      },
      (options: string[]) => {
        setMessages(prev => 
          prev.map(msg => 
            msg.id === assistantMsgId ? { ...msg, suggestedOptions: options } : msg
          )
        );
      },
      (related: string[]) => {
        setMessages(prev => 
          prev.map(msg => 
            msg.id === assistantMsgId ? { ...msg, relatedTopics: related } : msg
          )
        );
      }
    );

    setIsTyping(false);
  }, [messages, conversationContext]);

  const clearHistory = () => {
    setMessages([
      {
        id: "init",
        role: "assistant",
        content: "Hi! I'm Kartik's AI Assistant. I can help you navigate his portfolio, explain his projects, or detail his technical skills. How can I help you today?",
        createdAt: Date.now()
      }
    ]);
    setConversationContext({
      topic: null,
      entity: null,
      entityType: null,
      unrelatedTurns: 0,
      discussionStage: null,
      discussedStages: []
    });
  };

  return (
    <AssistantContext.Provider value={{
      isOpen,
      setIsOpen,
      messages,
      isTyping,
      sendMessage,
      clearHistory,
      conversationContext
    }}>
      {children}
    </AssistantContext.Provider>
  );
}

export function useAssistant() {
  const context = useContext(AssistantContext);
  if (context === undefined) {
    throw new Error("useAssistant must be used within an AssistantProvider");
  }
  return context;
}
