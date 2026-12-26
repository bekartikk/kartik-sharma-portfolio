"use client";

import { m, useReducedMotion } from "framer-motion";
import dynamic from "next/dynamic";

const HeroCanvas = dynamic(() => import("@/components/ui/HeroCanvas").then(mod => mod.HeroCanvas), { ssr: false });
import { Button } from "@/components/ui/Button";
import { GlassPanel } from "@/components/ui/GlassPanel";
import { AnimatedText } from "@/components/ui/AnimatedText";
import { AchievementStrip } from "@/components/ui/AchievementStrip";
import { useEffect, useState } from "react";
import { ChevronDown, ArrowRight, Download, Mail } from "lucide-react";
import Image from "next/image";
import { HERO_DATA } from "@/data/hero";
import { useRecruiterMode } from "@/providers/RecruiterProvider";

export function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isClient, setIsClient] = useState(false);
  const [titleIndex, setTitleIndex] = useState(0);
  const { isRecruiterMode } = useRecruiterMode();

  useEffect(() => {
    const timer = setTimeout(() => setIsClient(true), 0);
    const handleMouseMove = (e: MouseEvent) => {
      if (prefersReducedMotion) return;
      const x = (e.clientX / window.innerWidth) * 2 - 1;
      const y = (e.clientY / window.innerHeight) * 2 - 1;
      setMousePos({ x, y });
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => {
      clearTimeout(timer);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (prefersReducedMotion) return;
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % HERO_DATA.titles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [prefersReducedMotion]);

  return (
    <section id="hero" className="relative flex min-h-[100dvh] w-full flex-col items-center justify-center overflow-hidden pt-24 pb-12">
      {/* 3D Background */}
      {isClient && !isRecruiterMode && <HeroCanvas />}

      {/* Content Overlay */}
      <m.div
        className="relative z-10 w-full max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
        animate={{
          x: prefersReducedMotion ? 0 : mousePos.x * -10,
          y: prefersReducedMotion ? 0 : mousePos.y * -10,
        }}
        transition={{ type: "spring", stiffness: 40, damping: 20 }}
      >
        {/* Left Column: Text Content */}
        <m.div
          initial={prefersReducedMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5 }}
          className="flex flex-col text-left"
        >
          <m.div
            initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: prefersReducedMotion ? 0 : 0.1 }}
            className="mb-6 inline-block rounded-full bg-electric-blue/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-electric-blue border border-electric-blue/20 self-start"
          >
            Open to New Opportunities
          </m.div>

          <h1 className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold tracking-tighter text-white mb-4">
            <AnimatedText text={HERO_DATA.name} delay={0.15} />
          </h1>

          <div className="h-8 md:h-10 overflow-hidden mb-6">
            <m.p
              key={titleIndex}
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
              className="text-lg sm:text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-royal-purple font-semibold"
            >
              {HERO_DATA.titles[titleIndex]}
            </m.p>
          </div>

          <m.p 
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : 0.2 }}
            className="text-gray-300 text-base md:text-lg leading-relaxed mb-8 max-w-2xl"
          >
            {HERO_DATA.description}
          </m.p>

          {/* Engineering Highlights */}
          <m.div 
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : 0.25 }}
            className="flex flex-wrap gap-2 mb-10"
          >
            {HERO_DATA.engineeringHighlights.map((highlight, idx) => (
              <span key={idx} className="px-3 py-1 bg-white/5 border border-white/10 rounded-md text-xs font-medium text-gray-300">
                {highlight}
              </span>
            ))}
          </m.div>

          {/* Action Buttons */}
          <m.div 
            className="flex flex-col sm:flex-row items-start gap-4"
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: prefersReducedMotion ? 0 : 0.3 }}
          >
            <Button 
              size="lg" 
              variant="primary" 
              className="w-full sm:w-auto min-w-[180px] group"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              {HERO_DATA.buttons.primary.text}
              <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="w-full sm:w-auto min-w-[180px]"
              href={HERO_DATA.buttons.secondary.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={18} className="mr-2" />
              {HERO_DATA.buttons.secondary.text}
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="w-full sm:w-auto min-w-[150px] border-transparent bg-white/5 hover:bg-white/10"
              href={HERO_DATA.buttons.tertiary.link}
            >
              <Mail size={18} className="mr-2" />
              {HERO_DATA.buttons.tertiary.text}
            </Button>
          </m.div>
        </m.div>

        {/* Right Column: Professional Photograph */}
        <m.div
          initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95, rotateY: -10 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.6, delay: prefersReducedMotion ? 0 : 0.15, type: "spring" }}
          className="relative mx-auto w-full max-w-[280px] lg:max-w-[340px]"
        >
          {/* Gradient Halo */}
          <div className="absolute inset-0 bg-gradient-to-tr from-electric-blue/30 to-royal-purple/30 blur-3xl rounded-full mix-blend-screen opacity-50 motion-safe:animate-pulse-slow" />
          
          {/* Premium Glass Card Container */}
          <m.div
            animate={prefersReducedMotion ? { y: 0 } : { y: [0, -10, 0] }}
            transition={prefersReducedMotion ? { duration: 0 } : { duration: 6, repeat: Infinity, ease: "easeInOut" }}
          >
            <GlassPanel className="relative p-2 md:p-3 aspect-[4/5] w-full overflow-hidden border-white/20 shadow-[0_0_50px_rgba(0,195,255,0.15)] group">
              <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent opacity-50 z-10 pointer-events-none" />
              
              <div className="relative w-full h-full rounded-2xl overflow-hidden bg-deep-space">
                <Image
                  src={HERO_DATA.imagePath}
                  alt={HERO_DATA.name}
                  fill
                  sizes="(max-width: 1024px) 280px, 340px"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                  priority
                />
              </div>
            </GlassPanel>
          </m.div>
        </m.div>
      </m.div>

      {/* Achievement Strip */}
      <AchievementStrip />

      {/* Scroll Indicator */}
      <m.div 
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: prefersReducedMotion ? 0 : 0.6, duration: prefersReducedMotion ? 0 : 0.6 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 hidden md:flex"
      >
        <span className="text-xs uppercase tracking-widest font-mono">Scroll</span>
        <m.div
          animate={prefersReducedMotion ? { y: 0 } : { y: [0, 8, 0] }}
          transition={prefersReducedMotion ? { duration: 0 } : { repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
        >
          <ChevronDown className="h-5 w-5 text-electric-blue" />
        </m.div>
      </m.div>
    </section>
  );
}
