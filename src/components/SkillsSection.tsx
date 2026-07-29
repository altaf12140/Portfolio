import React, { useState } from "react";
import {
  Code2,
  Search,
  Sparkles,
  Terminal,
  Cpu,
  Server,
  Database,
  Bot,
  Wrench,
  CheckCircle,
  Zap,
} from "lucide-react";
import { SKILLS_DATA } from "../data/portfolioData";
import { SkillCategory } from "../types";

export const SkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>("all");
  const [searchQuery, setSearchQuery] = useState("");

  const categories: { id: SkillCategory; label: string; icon: any }[] = [
    { id: "all", label: "All Skills", icon: Sparkles },
    { id: "languages", label: "Languages", icon: Terminal },
    { id: "frontend", label: "Frontend", icon: Code2 },
    { id: "backend", label: "Backend", icon: Server },
    { id: "databases", label: "Databases", icon: Database },
    { id: "ai_tech", label: "AI & Modern Tech", icon: Bot },
    { id: "tools", label: "Tools", icon: Wrench },
    { id: "testing", label: "Testing & Debugging", icon: CheckCircle },
    { id: "other", label: "Other Core Skills", icon: Zap },
  ];

  const filteredSkills = SKILLS_DATA.filter((skill) => {
    const matchesCategory =
      selectedCategory === "all" || skill.category === selectedCategory;
    const matchesSearch = skill.name
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skills" className="py-20 bg-slate-950 relative overflow-hidden text-left">
      {/* Background Accent */}
      <div className="absolute top-1/3 right-0 w-80 h-80 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Cpu className="w-3.5 h-3.5 text-cyan-400" />
            <span>Technical Capabilities</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Technical{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
              Skills & Expertise
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Comprehensive skill set spanning AI Agentic development, full stack web engineering, backend APIs, and testing.
          </p>
        </div>

        {/* Controls: Search Bar & Category Filter Tabs */}
        <div className="space-y-6 mb-10">
          {/* Search Input */}
          <div className="max-w-md mx-auto relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search skills (e.g., Python, React, AI Agents, JWT)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              id="skill-search-input"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900/90 border border-slate-800 text-white text-xs placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:ring-1 focus:ring-cyan-500/30 transition-all font-mono"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 max-w-5xl mx-auto">
            {categories.map((cat) => {
              const Icon = cat.icon;
              const isActive = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  id={`skill-category-${cat.id}`}
                  className={`px-3.5 py-2 rounded-xl text-xs font-semibold transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20 scale-105"
                      : "bg-slate-900/80 text-slate-400 border border-slate-800 hover:text-white hover:bg-slate-800"
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Skill Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredSkills.map((skill, index) => (
            <div
              key={`${skill.name}-${index}`}
              className={`p-4 rounded-xl border transition-all duration-300 relative group text-left ${
                skill.featured
                  ? "bg-slate-900/90 border-cyan-500/30 shadow-md shadow-cyan-950/30 hover:border-cyan-400/60"
                  : "bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:bg-slate-900/90"
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
                  <h3 className="text-sm font-bold text-white tracking-wide font-mono">
                    {skill.name}
                  </h3>
                </div>

                <span className="text-xs font-mono font-bold text-cyan-300 bg-cyan-950/80 px-2 py-0.5 rounded border border-cyan-500/20">
                  {skill.level}%
                </span>
              </div>

              {/* Progress Bar Track */}
              <div className="w-full bg-slate-950 rounded-full h-2 overflow-hidden p-0.5 border border-slate-800">
                <div
                  className="bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 h-full rounded-full transition-all duration-700 ease-out group-hover:brightness-125"
                  style={{ width: `${skill.level}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>

        {filteredSkills.length === 0 && (
          <div className="text-center py-12 bg-slate-900/40 rounded-2xl border border-slate-800">
            <p className="text-slate-400 text-sm font-mono">
              No skills found matching "{searchQuery}". Try another search term!
            </p>
          </div>
        )}
      </div>
    </section>
  );
};
