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
    <section id="hero" className="relative flex min-h-[100dvh] w-full flex-col items-center justify-start lg:justify-center overflow-hidden pt-6 sm:pt-10 lg:pt-6 xl:pt-10 pb-28 sm:pb-32">
      {/* 3D Background */}
      {isClient && !isRecruiterMode && <HeroCanvas />}
      {/* Subtle dark legibility scrim over ambient cyan orb */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-[5] bg-[radial-gradient(ellipse_at_center,rgba(3,7,18,0.58)_0%,rgba(3,7,18,0.34)_55%,rgba(3,7,18,0.12)_100%)]"
      />

      {/* Content Overlay */}
      <m.div
        className="relative z-10 w-full max-w-7xl px-4 sm:px-6 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center"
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
          transition={{ duration: prefersReducedMotion ? 0 : 0.4 }}
          className="flex flex-col text-left"
        >
          <m.div
            initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.35, delay: prefersReducedMotion ? 0 : 0.05 }}
            className="mb-3 sm:mb-4 lg:mb-2.5 xl:mb-4 inline-block rounded-full bg-deep-space/70 backdrop-blur-sm px-3.5 py-1 text-xs sm:text-sm font-medium text-electric-blue border border-electric-blue/30 self-start"
          >
            Open to New Opportunities
          </m.div>

          <h1 className="font-display text-[2.15rem] leading-tight sm:text-5xl xl:text-6xl font-bold tracking-tighter text-white mb-2 sm:mb-3 lg:mb-2 xl:mb-3">
            <AnimatedText text={HERO_DATA.name} delay={0.1} />
          </h1>

          <div className="h-7 sm:h-8 md:h-9 overflow-hidden mb-2.5 sm:mb-3.5 lg:mb-2 xl:mb-3.5">
            <m.p
              key={titleIndex}
              initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: -12 }}
              transition={{ duration: prefersReducedMotion ? 0 : 0.35 }}
              className="text-lg sm:text-xl md:text-2xl text-transparent bg-clip-text bg-gradient-to-r from-electric-blue to-royal-purple font-semibold"
            >
              {HERO_DATA.titles[titleIndex]}
            </m.p>
          </div>

          <m.p 
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: prefersReducedMotion ? 0 : 0.1 }}
            className="text-gray-200 text-[13.5px] sm:text-[15px] lg:text-[13.5px] xl:text-base leading-relaxed mb-3.5 sm:mb-5 lg:mb-3.5 xl:mb-5 max-w-2xl"
          >
            {HERO_DATA.description}
          </m.p>

          {/* Engineering Highlights */}
          <m.div 
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.4, delay: prefersReducedMotion ? 0 : 0.12 }}
            className="flex flex-wrap gap-1.5 sm:gap-2 mb-4 sm:mb-6 lg:mb-4 xl:mb-6"
          >
            {HERO_DATA.engineeringHighlights.map((highlight, idx) => (
              <span key={idx} className="px-2.5 sm:px-3 py-1 bg-deep-space/60 backdrop-blur-sm border border-white/15 rounded-md text-[11px] sm:text-xs font-medium text-gray-200">
                {highlight}
              </span>
            ))}
          </m.div>

          {/* Action Buttons */}
          <m.div 
            className="flex flex-col sm:flex-row sm:flex-wrap lg:flex-nowrap items-stretch sm:items-center gap-2.5 sm:gap-3"
            initial={prefersReducedMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.35, delay: prefersReducedMotion ? 0 : 0.15 }}
          >
            <Button 
              size="md"
              variant="primary" 
              className="w-full sm:w-auto whitespace-nowrap shrink-0 px-5 xl:px-6 py-2.5 sm:py-3 text-sm xl:text-base focus-visible:ring-white group"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              {HERO_DATA.buttons.primary.text}
              <ArrowRight size={18} aria-hidden="true" className="ml-2 shrink-0 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button 
              size="md"
              variant="outline" 
              className="w-full sm:w-auto whitespace-nowrap shrink-0 px-5 xl:px-6 py-2.5 sm:py-3 text-sm xl:text-base bg-deep-space/70 backdrop-blur-md"
              href={HERO_DATA.buttons.secondary.link}
              target="_blank"
              rel="noopener noreferrer"
            >
              <Download size={18} aria-hidden="true" className="mr-2 shrink-0" />
              {HERO_DATA.buttons.secondary.text}
            </Button>
            <Button 
              size="md"
              variant="outline" 
              className="w-full sm:w-auto whitespace-nowrap shrink-0 px-5 xl:px-6 py-2.5 sm:py-3 text-sm xl:text-base border-white/20 text-gray-100 bg-deep-space/75 backdrop-blur-md hover:bg-white/15 hover:text-white hover:border-white/35"
              href={HERO_DATA.buttons.tertiary.link}
            >
              <Mail size={18} aria-hidden="true" className="mr-2 shrink-0" />
              {HERO_DATA.buttons.tertiary.text}
            </Button>
          </m.div>
        </m.div>

        {/* Right Column: Professional Photograph */}
        <m.div
          initial={prefersReducedMotion ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.95, rotateY: -10 }}
          animate={{ opacity: 1, scale: 1, rotateY: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.6, delay: prefersReducedMotion ? 0 : 0.15, type: "spring" }}
          className="relative mx-auto w-full max-w-[280px] lg:max-w-[290px] xl:max-w-[340px]"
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

      {/* Scroll Indicator — only displayed on tall screens so it never sits behind FloatingNav */}
      <m.div 
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: prefersReducedMotion ? 0 : 0.4, duration: prefersReducedMotion ? 0 : 0.4 }}
        className="mt-5 hidden [@media(min-height:960px)]:flex flex-col items-center gap-1.5 text-gray-400"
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
