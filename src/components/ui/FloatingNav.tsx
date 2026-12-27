"use client";
import { m, useScroll, useMotionValueEvent, useReducedMotion } from "framer-motion";
import { useState, useEffect, useRef, useCallback } from "react";
import { useRecruiterMode } from "@/providers/RecruiterProvider";
import { Briefcase, User, FolderGit2, LayoutTemplate, Phone, ToggleLeft, ToggleRight, Lightbulb, BrainCircuit } from "lucide-react";

const NAV_SECTION_IDS = ["hero", "about", "journey", "projects", "innovation", "skills", "contact"] as const;

export function FloatingNav() {
  const { isRecruiterMode, toggleRecruiterMode } = useRecruiterMode();
  const prefersReducedMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("hero");
  const isProgrammaticScrollRef = useRef<boolean>(false);
  const cleanupProgrammaticRef = useRef<(() => void) | null>(null);
  const rafRef = useRef<number>(0);

  const computeActiveSection = useCallback(() => {
    const scrollBottom = window.scrollY + window.innerHeight;
    const docHeight = document.documentElement.scrollHeight;
    if (docHeight > window.innerHeight && scrollBottom >= docHeight - 60) {
      setActiveSection("contact");
      return;
    }

    const probeY = Math.min(window.innerHeight * 0.35, 280);
    let current: string = "hero";

    for (const id of NAV_SECTION_IDS) {
      const el = document.getElementById(id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= probeY) {
        current = id;
      }
    }

    setActiveSection(current);
  }, []);

  const stopProgrammaticScroll = useCallback(() => {
    if (cleanupProgrammaticRef.current) {
      cleanupProgrammaticRef.current();
      cleanupProgrammaticRef.current = null;
    }
    isProgrammaticScrollRef.current = false;
  }, []);

  useEffect(() => {
    const scheduleUpdate = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = 0;
        computeActiveSection();
      });
    };

    scheduleUpdate();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      stopProgrammaticScroll();
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [computeActiveSection, stopProgrammaticScroll]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (isProgrammaticScrollRef.current) {
      setHidden(false);
      return;
    }

    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else if (latest < previous || latest <= 150) {
      setHidden(false);
    }
  });

  const scrollTo = (id: string) => {
    const target = document.getElementById(id);
    if (!target) return;

    stopProgrammaticScroll();
    setActiveSection(id);
    setHidden(false);
    isProgrammaticScrollRef.current = true;

    let idleTimer: ReturnType<typeof setTimeout> | null = null;
    let maxTimer: ReturnType<typeof setTimeout> | null = null;

    const finish = () => {
      stopProgrammaticScroll();
      setHidden(false);
      computeActiveSection();
    };

    const resetIdleTimer = () => {
      if (idleTimer) clearTimeout(idleTimer);
      idleTimer = setTimeout(finish, 250);
    };

    const handleUserInput = (event: Event) => {
      if (event.type === "keydown") {
        const key = (event as KeyboardEvent).key;
        if (!["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(key)) {
          return;
        }
      }
      stopProgrammaticScroll();
      computeActiveSection();
    };

    const handleScrollEnd = () => {
      finish();
    };

    window.addEventListener("scrollend", handleScrollEnd, { once: true });
    window.addEventListener("scroll", resetIdleTimer, { passive: true });
    window.addEventListener("wheel", handleUserInput, { passive: true });
    window.addEventListener("touchmove", handleUserInput, { passive: true });
    window.addEventListener("keydown", handleUserInput, { passive: true });

    // Start fallback idle timer immediately (handles already-at-target clicks)
    // and cap total suppression so it can never remain stuck.
    resetIdleTimer();
    maxTimer = setTimeout(finish, 4000);

    cleanupProgrammaticRef.current = () => {
      if (idleTimer) clearTimeout(idleTimer);
      if (maxTimer) clearTimeout(maxTimer);
      window.removeEventListener("scrollend", handleScrollEnd);
      window.removeEventListener("scroll", resetIdleTimer);
      window.removeEventListener("wheel", handleUserInput);
      window.removeEventListener("touchmove", handleUserInput);
      window.removeEventListener("keydown", handleUserInput);
    };

    target.scrollIntoView({
      behavior: prefersReducedMotion ? "auto" : "smooth",
      block: "start",
    });
  };

  const navItems = [
    { id: "hero", icon: <LayoutTemplate size={18} aria-hidden="true" />, label: "Home" },
    { id: "about", icon: <User size={18} aria-hidden="true" />, label: "About" },
    { id: "journey", icon: <Briefcase size={18} aria-hidden="true" />, label: "Journey" },
    { id: "projects", icon: <FolderGit2 size={18} aria-hidden="true" />, label: "Projects" },
    { id: "innovation", icon: <Lightbulb size={18} aria-hidden="true" />, label: "Innovation" },
    { id: "skills", icon: <BrainCircuit size={18} aria-hidden="true" />, label: "Skills" },
    { id: "contact", icon: <Phone size={18} aria-hidden="true" />, label: "Contact" },
  ];

  return (
    <m.nav
      aria-label="Section navigation"
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: prefersReducedMotion ? 0 : 100, opacity: 0 }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={prefersReducedMotion ? { duration: 0 } : { type: "spring", stiffness: 200, damping: 25 }}
      className="fixed bottom-[calc(env(safe-area-inset-bottom)+1rem)] sm:bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-0.5 sm:gap-2 md:gap-4 p-1 sm:p-2 bg-deep-space/85 backdrop-blur-xl border border-white/10 rounded-full shadow-[0_0_30px_rgba(0,0,0,0.5)] w-max max-w-[calc(100vw-1rem)] sm:max-w-[calc(100vw-2rem)] overflow-x-auto no-scrollbar"
    >
      <div className="flex items-center gap-0.5 px-0.5 sm:px-2">
        {navItems.map(item => (
          <button
            key={item.id}
            type="button"
            onClick={() => scrollTo(item.id)}
            aria-current={activeSection === item.id ? "true" : undefined}
            className={`min-w-[36px] min-h-[42px] sm:min-w-[44px] sm:min-h-[44px] p-2 sm:p-3 flex items-center justify-center rounded-full transition-colors relative group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue shrink-0 ${
              activeSection === item.id 
              ? "bg-electric-blue/20 text-electric-blue shadow-[0_0_15px_rgba(0,195,255,0.3)]" 
              : "text-gray-400 hover:text-white hover:bg-white/10"
            }`}
            title={item.label}
            aria-label={`Scroll to ${item.label} section`}
          >
            {item.icon}
            <span aria-hidden="true" className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-white/10 backdrop-blur-md rounded text-xs opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      <div aria-hidden="true" className="w-px h-7 sm:h-8 bg-white/20 mx-0.5 sm:mx-1 shrink-0" />

      <button
        type="button"
        onClick={toggleRecruiterMode}
        aria-pressed={isRecruiterMode}
        aria-label={isRecruiterMode ? "Disable Recruiter Mode" : "Enable Recruiter Mode"}
        className={`min-w-[42px] min-h-[42px] sm:min-h-[44px] flex items-center justify-center gap-1 sm:gap-2 px-2 sm:px-4 py-1.5 sm:py-2 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue shrink-0 ${
          isRecruiterMode 
            ? "bg-electric-blue/20 text-electric-blue border border-electric-blue/50 shadow-[0_0_15px_rgba(0,195,255,0.3)]" 
            : "bg-white/5 text-gray-400 border border-white/10 hover:text-white hover:bg-white/10"
        }`}
      >
        <Briefcase size={16} aria-hidden="true" />
        <span className="text-sm font-medium hidden sm:inline">Recruiter Mode</span>
        <span className="hidden sm:inline-flex">
          {isRecruiterMode ? <ToggleRight size={18} aria-hidden="true" /> : <ToggleLeft size={18} aria-hidden="true" />}
        </span>
      </button>
    </m.nav>
  );
}
