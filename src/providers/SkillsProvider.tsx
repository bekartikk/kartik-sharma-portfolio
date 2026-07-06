"use client";
import React, { createContext, useContext, useState, ReactNode } from "react";
import { CategoryId } from "@/data/skills";

interface SkillsContextType {
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  activeFilters: CategoryId[];
  toggleFilter: (filter: CategoryId) => void;
  hoveredSkill: string | null;
  setHoveredSkill: (id: string | null) => void;
  selectedProject: string | null;
  setSelectedProject: (id: string | null) => void;
}

const SkillsContext = createContext<SkillsContextType | undefined>(undefined);

export function SkillsProvider({ children }: { children: ReactNode }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeFilters, setActiveFilters] = useState<CategoryId[]>([]);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);

  const toggleFilter = (filter: CategoryId) => {
    setActiveFilters(prev => 
      prev.includes(filter) 
        ? prev.filter(f => f !== filter) 
        : [...prev, filter]
    );
  };

  return (
    <SkillsContext.Provider value={{
      searchQuery,
      setSearchQuery,
      activeFilters,
      toggleFilter,
      hoveredSkill,
      setHoveredSkill,
      selectedProject,
      setSelectedProject
    }}>
      {children}
    </SkillsContext.Provider>
  );
}

export function useSkills() {
  const context = useContext(SkillsContext);
  if (context === undefined) {
    throw new Error("useSkills must be used within a SkillsProvider");
  }
  return context;
}
