"use client";
import { m, AnimatePresence } from "framer-motion";
import { useAssistant } from "@/providers/AssistantProvider";
import { MessageRenderer } from "./MessageRenderer";
import { BrainCircuit, X, Send, Sparkles, Trash2 } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { CONTACT_DATA } from "@/data/contact";
import { KNOWLEDGE_CONFIG } from "@/data/knowledge";
import { Download, Code, Briefcase, Mail } from "lucide-react";

export function PortfolioAssistant() {
  const { isOpen, setIsOpen, messages, isTyping, sendMessage, clearHistory, conversationContext } = useAssistant();
  const [input, setInput] = useState("");
  const endOfMessagesRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (endOfMessagesRef.current) {
      endOfMessagesRef.current.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, isTyping]);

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
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[90] md:hidden"
          />

          {/* Sliding Panel */}
          <m.div
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 w-full md:w-[400px] h-[100dvh] bg-[#0a0a0a]/95 backdrop-blur-2xl border-l border-white/10 z-[100] flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-6 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-electric-blue/20 border border-electric-blue/50 flex items-center justify-center shrink-0 shadow-[0_0_15px_rgba(0,195,255,0.3)]">
                  <BrainCircuit size={20} className="text-electric-blue" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-lg flex items-center gap-2">
                    AI Assistant <Sparkles size={14} className="text-electric-blue" />
                  </h3>
                  <p className="text-xs text-success-emerald flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-success-emerald animate-pulse" /> Online
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button onClick={clearHistory} className="p-2 rounded-full hover:bg-white/10 text-gray-400 transition-colors" title="Clear History" aria-label="Clear Chat History">
                  <Trash2 size={18} />
                </button>
                <button onClick={() => setIsOpen(false)} className="p-2 rounded-full hover:bg-white/10 text-gray-400 transition-colors" aria-label="Close AI Assistant">
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Context Breadcrumbs */}
            {conversationContext.entity && (
              <div className="bg-electric-blue/5 border-b border-electric-blue/10 px-6 py-2 flex items-center gap-2 text-xs text-electric-blue min-w-0 w-full">
                <span className="opacity-70 shrink-0">{conversationContext.entityType || "Topic"}</span>
                <span className="opacity-50 shrink-0">&gt;</span>
                <span className="font-medium truncate">{conversationContext.entity}</span>
              </div>
            )}

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
              {messages.map((msg) => (
                <MessageRenderer key={msg.id} message={msg} />
              ))}
              
              {isTyping && messages[messages.length - 1]?.role !== "assistant" && (
                <div className="flex items-center gap-2 text-gray-500 text-sm italic mb-4">
                  <BrainCircuit size={14} className="animate-spin text-electric-blue" /> Thinking...
                </div>
              )}
              
              <div ref={endOfMessagesRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 bg-black/50">
              {messages.length < 3 && (
                <div className="flex flex-wrap gap-2 pb-4">
                  {KNOWLEDGE_CONFIG.suggestedQuestions.map(q => (
                    <button
                      key={q}
                      onClick={() => { setInput(q); sendMessage(q); setInput(""); }}
                      disabled={isTyping}
                      className="text-left px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 hover:bg-white/10 hover:border-electric-blue/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed break-words"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              )}

              {/* Quick Recruiter Actions */}
              <div className="flex flex-wrap gap-2 pb-4">
                <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-electric-blue/10 border border-electric-blue/20 text-xs text-electric-blue hover:bg-electric-blue/20 hover:-translate-y-0.5 transition-all break-words outline-none focus:ring-2 focus:ring-electric-blue">
                  <Download size={12} /> Resume
                </a>
                <a href={CONTACT_DATA.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 hover:bg-white/10 hover:-translate-y-0.5 transition-all break-words outline-none focus:ring-2 focus:ring-electric-blue">
                  <Code size={12} /> GitHub
                </a>
                <a href={CONTACT_DATA.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 hover:bg-white/10 hover:-translate-y-0.5 transition-all break-words outline-none focus:ring-2 focus:ring-electric-blue">
                  <Briefcase size={12} /> LinkedIn
                </a>
                <a href={`mailto:${CONTACT_DATA.email}`} className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-gray-300 hover:bg-white/10 hover:-translate-y-0.5 transition-all break-words outline-none focus:ring-2 focus:ring-electric-blue">
                  <Mail size={12} /> Email
                </a>
              </div>

              <form onSubmit={handleSubmit} className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask me anything..."
                  aria-label="Type your message"
                  disabled={isTyping}
                  autoFocus
                  className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-4 pr-12 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-electric-blue focus:border-transparent disabled:opacity-50 transition-all shadow-inner"
                />
                <button
                  type="submit"
                  disabled={!input.trim() || isTyping}
                  aria-label="Send message"
                  className="absolute right-2 p-2 rounded-lg bg-electric-blue text-black hover:bg-electric-blue/90 hover:scale-105 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <Send size={16} />
                </button>
              </form>
              <div className="text-center mt-3">
                 <p className="text-[10px] text-gray-600">Simulated AI Engine. Architecture ready for OpenAI integration.</p>
              </div>
            </div>
          </m.div>
        </>
      )}
    </AnimatePresence>
  );
}
