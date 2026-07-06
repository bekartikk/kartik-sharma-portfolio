"use client";
import { useState } from "react";
import { GradientBackground } from "@/components/ui/GradientBackground";
import { Hero } from "@/components/sections/Hero";
import { AboutMe } from "@/components/sections/AboutMe";
import { ThirtySecondSummary } from "@/components/sections/ThirtySecondSummary";
import dynamic from "next/dynamic";
import { LoadingSequence } from "@/components/ui/LoadingSequence";
import { AnimatePresence } from "framer-motion";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { FloatingNav } from "@/components/ui/FloatingNav";

const JourneyTimeline = dynamic(() => import("@/components/sections/JourneyTimeline").then(mod => mod.JourneyTimeline));
const AcademicProfessionalJourney = dynamic(() => import("@/components/sections/AcademicProfessionalJourney").then(mod => mod.AcademicProfessionalJourney));
const FeaturedProjects = dynamic(() => import("@/components/sections/FeaturedProjects").then(mod => mod.FeaturedProjects));
const InnovationHub = dynamic(() => import("@/components/sections/InnovationHub").then(mod => mod.InnovationHub));
const SkillsIntelligenceHub = dynamic(() => import("@/components/sections/SkillsIntelligenceHub").then(mod => mod.SkillsIntelligenceHub));
const HiringCTA = dynamic(() => import("@/components/sections/HiringCTA").then(mod => mod.HiringCTA));

export default function Home() {
  const [isBooting, setIsBooting] = useState(true);

  return (
    <main className="relative min-h-screen">
      <CustomCursor />
      
      <AnimatePresence mode="wait">
        {isBooting && <LoadingSequence onComplete={() => setIsBooting(false)} key="loading" />}
      </AnimatePresence>

      <GradientBackground />
      <FloatingNav />
      
      {!isBooting && (
        <div className="flex flex-col w-full relative z-10">
          <Hero />
          <ThirtySecondSummary />
          <AboutMe />
          <JourneyTimeline />
          <AcademicProfessionalJourney />
          <FeaturedProjects />
          <InnovationHub />
          <SkillsIntelligenceHub />
          <HiringCTA />
          {/* More sections will be added here */}
        </div>
      )}
    </main>
  );
}
