"use client";
import { Message } from "@/services/ai/types";
import { m, useReducedMotion } from "framer-motion";
import { BrainCircuit, User } from "lucide-react";
import { cn } from "@/utils/cn";
import { useAssistant } from "@/providers/AssistantProvider";
import React from "react";

const LINK_OR_EMAIL_REGEX = /(https?:\/\/[^\s)]+|[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}|\/resume\.pdf\b)/g;

function renderTextWithLinks(text: string, keyPrefix: string) {
  const parts = text.split(LINK_OR_EMAIL_REGEX);
  return parts.map((segment, idx) => {
    if (!segment) return null;

    if (segment.startsWith("http://") || segment.startsWith("https://")) {
      const cleaned = segment.replace(/[.,;!?]+$/, "");
      const trailing = segment.slice(cleaned.length);
      return (
        <React.Fragment key={`${keyPrefix}-${idx}`}>
          <a
            href={cleaned}
            target="_blank"
            rel="noopener noreferrer"
            className="text-electric-blue underline underline-offset-2 hover:text-white break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue rounded-sm"
          >
            {cleaned}
          </a>
          {trailing}
        </React.Fragment>
      );
    }

    if (segment === "/resume.pdf") {
      return (
        <a
          key={`${keyPrefix}-${idx}`}
          href="/resume.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-electric-blue underline underline-offset-2 hover:text-white break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue rounded-sm"
        >
          /resume.pdf
        </a>
      );
    }

    if (/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(segment)) {
      return (
        <a
          key={`${keyPrefix}-${idx}`}
          href={`mailto:${segment}`}
          className="text-electric-blue underline underline-offset-2 hover:text-white break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue rounded-sm"
        >
          {segment}
        </a>
      );
    }

    return <React.Fragment key={`${keyPrefix}-${idx}`}>{segment}</React.Fragment>;
  });
}

function parseInline(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g);
  return parts.map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className="font-semibold text-white">
          {renderTextWithLinks(part.slice(2, -2), `b-${i}`)}
        </strong>
      );
    }
    return <span key={i}>{renderTextWithLinks(part, `t-${i}`)}</span>;
  });
}

function parseMarkdown(text: string) {
  if (!text) return <span className="motion-safe:animate-pulse" aria-label="Generating response">...</span>;
  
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
  const prefersReducedMotion = useReducedMotion();

  return (
    <m.div
      initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={prefersReducedMotion ? { duration: 0 } : undefined}
      layout={!prefersReducedMotion}
      className={cn(
        "flex w-full gap-3 mb-6",
        isAssistant ? "justify-start" : "justify-end"
      )}
    >
      {isAssistant && (
        <div aria-hidden="true" className="w-8 h-8 rounded-full bg-electric-blue/20 border border-electric-blue/50 flex items-center justify-center shrink-0 mt-1">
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
                  type="button"
                  onClick={() => !isTyping && sendMessage(opt)}
                  disabled={isTyping}
                  className="text-xs px-3 py-1.5 rounded-md bg-electric-blue/10 text-electric-blue border border-electric-blue/20 hover:bg-electric-blue/20 transition-colors disabled:opacity-50 text-left break-words focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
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
                  type="button"
                  onClick={() => !isTyping && sendMessage(topic)}
                  disabled={isTyping}
                  className="text-xs px-3 py-1.5 rounded-full bg-white/5 text-gray-300 border border-white/10 hover:bg-white/10 transition-colors disabled:opacity-50 text-left break-words focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
                >
                  {topic}
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {!isAssistant && (
        <div aria-hidden="true" className="w-8 h-8 rounded-full bg-electric-blue flex items-center justify-center shrink-0 shadow-[0_0_10px_rgba(0,195,255,0.5)] mt-1">
          <User size={14} className="text-black" />
        </div>
      )}
    </m.div>
  );
}
