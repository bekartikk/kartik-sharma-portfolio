"use client";
import { m, AnimatePresence, useReducedMotion } from "framer-motion";
import { useAssistant } from "@/providers/AssistantProvider";
import { MessageRenderer } from "./MessageRenderer";
import { BrainCircuit, X, Send, Sparkles, Trash2 } from "lucide-react";
import { useState, useRef, useEffect, useCallback } from "react";
import { CONTACT_DATA } from "@/data/contact";
import { KNOWLEDGE_CONFIG } from "@/data/knowledge";
import { Download, Code, Briefcase, Mail } from "lucide-react";

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function PortfolioAssistant() {
  const { isOpen, setIsOpen, requestFocusRestore, messages, isTyping, sendMessage, clearHistory, conversationContext } = useAssistant();
  const prefersReducedMotion = useReducedMotion();
  const [input, setInput] = useState("");
  const endOfMessagesRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const closeAssistant = useCallback(() => {
    requestFocusRestore();
    setIsOpen(false);
  }, [requestFocusRestore, setIsOpen]);

  useEffect(() => {
    if (endOfMessagesRef.current) {
      endOfMessagesRef.current.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
    }
  }, [messages, isTyping, prefersReducedMotion]);

  useEffect(() => {
    if (!isOpen) return;

    const focusTimer = requestAnimationFrame(() => {
      dialogRef.current?.focus();
    });

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeAssistant();
        return;
      }

      if (event.key === "Tab" && dialogRef.current) {
        const focusables = Array.from(
          dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
        ).filter((el) => el.offsetParent !== null);

        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        const active = document.activeElement;

        if (event.shiftKey && (active === first || active === dialogRef.current)) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && active === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      cancelAnimationFrame(focusTimer);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, closeAssistant]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (input.trim() && !isTyping) {
      sendMessage(input);
      setInput("");
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop for mobile */}
          <m.div 
            aria-hidden="true"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={prefersReducedMotion ? { duration: 0 } : undefined}
            onClick={closeAssistant}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] md:hidden"
          />

          {/* Sliding Panel */}
          <m.div
            ref={dialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-assistant-title"
            tabIndex={-1}
            initial={prefersReducedMotion ? { x: 0, opacity: 1 } : { x: "100%" }}
            animate={{ x: 0, opacity: 1 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { x: "100%" }}
            transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 w-full md:w-[400px] h-[100dvh] bg-[#0a0a0a]/95 backdrop-blur-2xl border-l border-white/10 z-[100] flex flex-col shadow-2xl focus:outline-none"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div aria-hidden="true" className="w-10 h-10 rounded-full bg-electric-blue/20 border border-electric-blue/50 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(0,195,255,0.3)]">
                  <BrainCircuit size={20} className="text-electric-blue" />
                </div>
                <div>
                  <h3 id="portfolio-assistant-title" className="font-bold text-white text-lg flex items-center gap-2">
                    AI Assistant <Sparkles size={14} aria-hidden="true" className="text-electric-blue" />
                  </h3>
                  <p className="text-xs text-success-emerald flex items-center gap-1">
                    <span aria-hidden="true" className="w-1.5 h-1.5 rounded-full bg-success-emerald motion-safe:animate-pulse" /> Online
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={clearHistory}
                  className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
                  title="Clear History"
                  aria-label="Clear Chat History"
                >
                  <Trash2 size={18} aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={closeAssistant}
                  className="p-2 rounded-full hover:bg-white/10 text-gray-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
                  aria-label="Close AI Assistant"
                >
                  <X size={20} aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Context Breadcrumbs */}
            {conversationContext.entity && (
              <div aria-label="Current topic context" className="bg-electric-blue/5 border-b border-electric-blue/10 px-6 py-2 flex items-center gap-2 text-xs text-electric-blue min-w-0 w-full">
                <span className="opacity-70 shrink-0">{conversationContext.entityType || "Topic"}</span>
                <span aria-hidden="true" className="opacity-50 shrink-0">&gt;</span>
                <span className="font-medium truncate">{conversationContext.entity}</span>
              </div>
            )}

            {/* Chat Area */}
            <div
              role="log"
              aria-live="polite"
              aria-relevant="additions text"
              aria-label="Assistant conversation"
              className="flex-1 overflow-y-auto p-6 scroll-smooth"
            >
              {messages.map((msg) => (
                <MessageRenderer key={msg.id} message={msg} />
              ))}
              
              {isTyping && messages[messages.length - 1]?.role !== "assistant" && (
                <div role="status" className="flex items-center gap-2 text-gray-400 text-sm italic mb-4">
                  <BrainCircuit size={14} aria-hidden="true" className="motion-safe:animate-spin text-electric-blue" /> Thinking...
                </div>
              )}
              
              <div ref={endOfMessagesRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 bg-black/50">
              {messages.length < 3 && (
                <div className="flex flex-wrap gap-2 pb-4" role="group" aria-label="Suggested questions">
                  {KNOWLEDGE_CONFIG.suggestedQuestions.map(q => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => { setInput(q); sendMessage(q); setInput(""); }}
                      disabled={isTyping}
                      className="text-left px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 hover:bg-white/10 hover:border-electric-blue/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed break-words focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {/* Quick Recruiter Actions */}
              <div className="flex flex-wrap gap-2 pb-4" role="group" aria-label="Quick recruiter links">
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-electric-blue/10 border border-electric-blue/20 text-xs text-electric-blue hover:bg-electric-blue/20 hover:-translate-y-0.5 transition-all break-words outline-none focus-visible:ring-2 focus-visible:ring-electric-blue">
                  <Download size={12} aria-hidden="true" /> Resume
                </a>
                <a href={CONTACT_DATA.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 hover:bg-white/10 hover:-translate-y-0.5 transition-all break-words outline-none focus-visible:ring-2 focus-visible:ring-electric-blue">
                  <Code size={12} aria-hidden="true" /> GitHub
                </a>
                <a href={CONTACT_DATA.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 hover:bg-white/10 hover:-translate-y-0.5 transition-all break-words outline-none focus-visible:ring-2 focus-visible:ring-electric-blue">
                  <Briefcase size={12} aria-hidden="true" /> LinkedIn
                </a>
                <a href={`mailto:${CONTACT_DATA.email}`} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 hover:bg-white/10 hover:-translate-y-0.5 transition-all break-words outline-none focus-visible:ring-2 focus-visible:ring-electric-blue">
                  <Mail size={12} aria-hidden="true" /> Email
                </a>
              </div>

              <form onSubmit={handleSubmit} className="relative flex items-center">
                <label htmlFor="portfolio-assistant-input" className="sr-only">
                  Ask the portfolio assistant a question
                </label>
                <input
                  id="portfolio-assistant-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  disabled={isTyping}
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent disabled:opacity-50 transition-all shadow-inner"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  aria-label="Send message"
                  className="absolute right-2 p-2 rounded-lg bg-electric-blue text-black hover:bg-electric-blue/90 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <Send size={16} aria-hidden="true" />
                </button>
              </form>
              <div className="text-center mt-3">
                 <p className="text-[10px] text-gray-400">Simulated AI Engine. Architecture ready for OpenAI integration.</p>
              </div>
            </div>
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}
