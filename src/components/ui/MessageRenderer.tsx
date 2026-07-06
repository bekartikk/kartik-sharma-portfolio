"use client";
import { Message } from "@/services/ai/types";
import { m } from "framer-motion";
import { BrainCircuit, User } from "lucide-react";
import { cn } from "@/utils/cn";
import { useAssistant } from "@/providers/AssistantProvider";
import React from "react";

function parseInline(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i} className="font-semibold text-white">{part.slice(2, -2)}</strong>;
    }
    return <span key={i}>{part}</span>;
  });
}

function parseMarkdown(text: string) {
  if (!text) return <span className="animate-pulse">...</span>;
  
  const paragraphs = text.split('\n\n');
  return paragraphs.map((p, i) => {
    if (p.includes('\n- ') || p.startsWith('- ')) {
      const items = p.split('\n').filter(Boolean);
      return (
        <ul key={i} className="list-disc pl-5 mb-3 space-y-1 text-gray-300">
          {items.map((item, j) => {
            const cleanItem = item.replace(/^- /, '').trim();
            return <li key={j}>{parseInline(cleanItem)}</li>;
          })}
        </ul>
      );
    }
    return <p key={i} className="mb-3 last:mb-0 text-gray-200">{parseInline(p)}</p>;
  });
}

export function MessageRenderer({ message }: { message: Message }) {
  const isAssistant = message.role === "assistant";
  const { sendMessage, isTyping } = useAssistant();

  return (
    <m.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      layout
      className={cn(
        "flex w-full gap-3 mb-6",
        isAssistant ? "justify-start" : "justify-end"
      )}
    >
      {isAssistant && (
        <div className="w-8 h-8 rounded-full bg-electric-blue/20 border border-electric-blue/50 flex items-center justify-center shrink-0 mt-1">
          <BrainCircuit size={14} className="text-electric-blue" />
        </div>
      )}

      <div className={cn(
        "px-4 py-3 rounded-2xl max-w-[85%] text-sm leading-relaxed shadow-lg break-words min-w-0 overflow-hidden",
        isAssistant 
          ? "bg-white/5 border border-white/10 rounded-tl-none" 
          : "bg-electric-blue text-black font-medium rounded-tr-none"
      )}>
        {isAssistant ? parseMarkdown(message.content) : message.content}
        
        {/* Suggested Options (Stages or Clarifications) */}
        {message.suggestedOptions && message.suggestedOptions.length > 0 && (
          <div className="mt-4 pt-3 border-t border-white/10">
            <p className="text-xs text-gray-400 mb-2 font-medium">Continue Exploring:</p>
            <div className="flex flex-wrap gap-2">
              {message.suggestedOptions.map(opt => (
                <button
                  key={opt}
                  onClick={() => !isTyping && sendMessage(opt)}
                  disabled={isTyping}
                  className="text-xs px-3 py-1.5 rounded-md bg-electric-blue/10 text-electric-blue border border-electric-blue/20 hover:bg-electric-blue/20 transition-colors disabled:opacity-50 text-left break-words"
                >
                  {opt}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Related Topics */}
        {message.relatedTopics && message.relatedTopics.length > 0 && (
          <div className="mt-4 pt-3 border-t border-white/10">
            <p className="text-xs text-gray-400 mb-2 font-medium">Related Topics:</p>
            <div className="flex flex-wrap gap-2">
              {message.relatedTopics.map(topic => (
                <button
                  key={topic}
                  onClick={() => !isTyping && sendMessage(topic)}
                  disabled={isTyping}
                  className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 transition-colors disabled:opacity-50 text-left break-words"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {!isAssistant && (
        <div className="w-8 h-8 rounded-full bg-electric-blue flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(0,195,255,0.5)] mt-1">
          <User size={14} className="text-black" />
        </div>
      )}
    </m.div>
  );
}
