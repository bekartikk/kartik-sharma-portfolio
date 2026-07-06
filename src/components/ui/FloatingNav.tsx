"use client";
import { m, useScroll, useMotionValueEvent } from "framer-motion";
import { useState, useEffect } from "react";
import { useRecruiterMode } from "@/providers/RecruiterProvider";
import { Briefcase, User, FolderGit2, LayoutTemplate, Phone, ToggleLeft, ToggleRight, Lightbulb, BrainCircuit } from "lucide-react";

export function FloatingNav() {
  const { isRecruiterMode, toggleRecruiterMode } = useRecruiterMode();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter(entry => entry.isIntersecting);
        if (visibleSections.length > 0) {
          // Sort by visibility ratio or just take the first one
          setActiveSection(visibleSections[0].target.id);
        }
      },
      { threshold: 0.3, rootMargin: "-10% 0px -40% 0px" }
    );

    const sections = document.querySelectorAll("section, [id]");
    sections.forEach(section => {
      if (section.id) observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const navItems = [
    { id: "hero", icon: <LayoutTemplate size={18} />, label: "Home" },
    { id: "about", icon: <User size={18} />, label: "About" },
    { id: "journey", icon: <Briefcase size={18} />, label: "Journey" },
    { id: "projects", icon: <FolderGit2 size={18} />, label: "Projects" },
    { id: "innovation", icon: <Lightbulb size={18} />, label: "Innovation" },
    { id: "skills", icon: <BrainCircuit size={18} />, label: "Skills" },
    { id: "contact", icon: <Phone size={18} />, label: "Contact" },
  ];

  return (
    <m.div
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: 100, opacity: 0 }
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ type: "spring", stiffness: 200, damping: 25 }}
      className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex items-center gap-1 sm:gap-2 md:gap-4 p-1.5 sm:p-2 bg-deep-space/80 backdrop-blur-xl border border-white/10 rounded-full shadow-[0_0_30px_rgba(0,0,0,0.5)] max-w-[95vw] overflow-x-auto no-scrollbar"
    >
      <div className="flex items-center px-1 sm:px-2">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={`p-2 sm:p-3 rounded-full transition-colors relative group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue shrink-0 ${
              activeSection === item.id 
              ? "bg-electric-blue/20 text-electric-blue shadow-[0_0_15px_rgba(0,195,255,0.3)]" 
              : "text-gray-400 hover:text-white hover:bg-white/10"
            }`}
            title={item.label}
            aria-label={`Scroll to ${item.label} section`}
          >
            {item.icon}
            <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-white/10 backdrop-blur-md rounded text-xs opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
              {item.label}
            </span>
          </button>
        ))}
      </div>

      <div className="w-px h-8 bg-white/20 mx-1" />

      <button
        onClick={toggleRecruiterMode}
        aria-label={isRecruiterMode ? "Disable Recruiter Mode" : "Enable Recruiter Mode"}
        className={`flex items-center gap-1 sm:gap-2 px-3 sm:px-4 py-2 rounded-full transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-electric-blue shrink-0 ${
          isRecruiterMode 
            ? "bg-electric-blue/20 text-electric-blue border border-electric-blue/50 shadow-[0_0_15px_rgba(0,195,255,0.3)]" 
            : "bg-white/5 text-gray-400 border border-white/10 hover:text-white hover:bg-white/10"
        }`}
      >
        <Briefcase size={16} />
        <span className="text-sm font-medium hidden sm:inline">Recruiter Mode</span>
        {isRecruiterMode ? <ToggleRight size={20} /> : <ToggleLeft size={20} />}
      </button>
    </m.div>
  );
}
