"use client";
import React, { createContext, useContext, useState, ReactNode, useCallback, useRef, useEffect } from "react";
import { Message, ToolCall, ConversationContext } from "@/services/ai/types";
import { assistantService } from "@/services/ai/AssistantService";

interface AssistantContextType {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
  requestFocusRestore: () => void;
  consumeFocusRestore: () => boolean;
  messages: Message[];
  isTyping: boolean;
  sendMessage: (content: string) => void;
  clearHistory: () => void;
  conversationContext: ConversationContext;
}

const AssistantContext = createContext<AssistantContextType | undefined>(undefined);

const WELCOME_MESSAGE =
  "Hi! I'm Kartik's AI Assistant. I can help you navigate his portfolio, explain his projects, or detail his technical skills. How can I help you today?";

const FALLBACK_ERROR_MESSAGE =
  "Sorry, I couldn't process that request right now. Please try again, or use the quick links below for my resume (/resume.pdf), GitHub, LinkedIn, or email.";

function createMessageId(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  return `msg-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function emptyContext(): ConversationContext {
  return {
    topic: null,
    entity: null,
    entityType: null,
    unrelatedTurns: 0,
    discussionStage: null,
    discussedStages: [],
  };
}

export function AssistantProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const shouldRestoreFocusRef = useRef(false);
  const isSendingRef = useRef(false);
  const messagesRef = useRef<Message[]>([]);
  const contextRef = useRef<ConversationContext>(emptyContext());

  const requestFocusRestore = useCallback(() => {
    shouldRestoreFocusRef.current = true;
  }, []);

  const consumeFocusRestore = useCallback(() => {
    if (shouldRestoreFocusRef.current) {
      shouldRestoreFocusRef.current = false;
      return true;
    }
    return false;
  }, []);

  const [messages, setMessages] = useState<Message[]>(() => [
    {
      id: "welcome-msg",
      role: "assistant",
      content: WELCOME_MESSAGE,
      createdAt: Date.now(),
    },
  ]);
  const [isTyping, setIsTyping] = useState(false);
  const [conversationContext, setConversationContext] = useState<ConversationContext>(() => emptyContext());

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    contextRef.current = conversationContext;
  }, [conversationContext]);

  const updateMessages = useCallback((updater: (prev: Message[]) => Message[]) => {
    setMessages((prev) => {
      const next = updater(prev);
      messagesRef.current = next;
      return next;
    });
  }, []);

  const sendMessage = useCallback(async (content: string) => {
    const trimmed = content.trim();
    if (!trimmed || isSendingRef.current) return;

    isSendingRef.current = true;
    setIsTyping(true);

    const userMsg: Message = {
      id: createMessageId(),
      role: "user",
      content: trimmed,
      createdAt: Date.now(),
    };
    const assistantMsgId = createMessageId();
    const historySnapshot = [...messagesRef.current, userMsg];
    const contextSnapshot = contextRef.current;

    // Add user message and streaming assistant placeholder while preserving history.
    updateMessages((prev) => [
      ...prev,
      userMsg,
      {
        id: assistantMsgId,
        role: "assistant",
        content: "",
        createdAt: Date.now(),
      },
    ]);

    let accumulatedResponse = "";

    try {
      await assistantService.streamResponse(
        historySnapshot,
        contextSnapshot,
        (chunk: string) => {
          accumulatedResponse += chunk;
          updateMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantMsgId
                ? { ...msg, content: accumulatedResponse }
                : msg
            )
          );
        },
        (newContext: ConversationContext) => {
          contextRef.current = newContext;
          setConversationContext(newContext);
        },
        (tool: ToolCall) => {
          if (process.env.NODE_ENV === "development") {
            console.debug("AI called tool:", tool.name);
          }
        },
        (options: string[]) => {
          updateMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantMsgId ? { ...msg, suggestedOptions: options } : msg
            )
          );
        },
        (related: string[]) => {
          updateMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantMsgId ? { ...msg, relatedTopics: related } : msg
            )
          );
        }
      );

      if (!accumulatedResponse.trim()) {
        updateMessages((prev) =>
          prev.map((msg) =>
            msg.id === assistantMsgId
              ? { ...msg, content: FALLBACK_ERROR_MESSAGE }
              : msg
          )
        );
      }
    } catch {
      updateMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMsgId
            ? {
                ...msg,
                content: FALLBACK_ERROR_MESSAGE,
                suggestedOptions: undefined,
                relatedTopics: undefined,
              }
            : msg
        )
      );
    } finally {
      isSendingRef.current = false;
      setIsTyping(false);
    }
  }, [updateMessages]);

  const clearHistory = useCallback(() => {
    const resetContext = emptyContext();
    contextRef.current = resetContext;
    setConversationContext(resetContext);
    updateMessages(() => [
      {
        id: createMessageId(),
        role: "assistant",
        content: WELCOME_MESSAGE,
        createdAt: Date.now(),
      },
    ]);
  }, [updateMessages]);

  return (
    <AssistantContext.Provider value={{
      isOpen,
      setIsOpen,
      requestFocusRestore,
      consumeFocusRestore,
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
