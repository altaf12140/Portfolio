import React, { useState } from "react";
import {
  Briefcase,
  ExternalLink,
  Github,
  Sparkles,
  Layers,
  Code2,
  X,
  Bot,
  CheckCircle2,
  Terminal,
  Cpu,
} from "lucide-react";
import { PROJECTS_DATA } from "../data/portfolioData";
import { ProjectItem } from "../types";

export const ProjectsSection: React.FC = () => {
  const [selectedFilter, setSelectedFilter] = useState<string>("All");
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);

  const categories = ["All", "AI & Agentic", "Full Stack", "Backend", "AI Automation"];

  const filteredProjects = PROJECTS_DATA.filter((project) => {
    if (selectedFilter === "All") return true;
    return project.category === selectedFilter;
  });

  return (
    <section id="projects" className="py-20 bg-slate-950 relative overflow-hidden text-left">
      {/* Background Lighting */}
      <div className="absolute top-1/4 left-10 w-96 h-96 bg-cyan-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <Briefcase className="w-3.5 h-3.5 text-cyan-400" />
            <span>Featured Portfolio Work</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Software &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400">
              AI Projects
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Explore software engineered by Altaf Ahmed across Agentic AI, full stack web apps, JWT auth, and REST backends.
          </p>
        </div>

        {/* Filter Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedFilter(cat)}
              id={`project-filter-${cat.toLowerCase().replace(/[^a-z0-id]/g, "")}`}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all duration-200 ${
                selectedFilter === cat
                  ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md shadow-cyan-500/20 scale-105"
                  : "bg-slate-900/80 text-slate-400 border border-slate-800 hover:text-white hover:bg-slate-800"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-slate-900/80 border border-slate-800 hover:border-cyan-500/40 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:-translate-y-1.5 flex flex-col justify-between group text-left"
            >
              <div>
                {/* Image & Category Overlay */}
                <div className="relative h-48 overflow-hidden bg-slate-950">
                  <img
                    src={project.image}
                    alt={project.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/30 to-transparent"></div>

                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-slate-950/80 border border-cyan-500/30 text-cyan-300 text-[11px] font-mono font-semibold backdrop-blur-md">
                    {project.category}
                  </span>

                  {project.featured && (
                    <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-[10px] font-bold uppercase tracking-wider shadow-md">
                      Featured
                    </span>
                  )}
                </div>

                {/* Body Content */}
                <div className="p-5 space-y-3">
                  <h3 className="text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                    {project.title}
                  </h3>

                  <p className="text-slate-400 text-xs sm:text-sm line-clamp-2 leading-relaxed">
                    {project.shortDescription}
                  </p>

                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-cyan-400 font-mono text-[11px]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-5 pt-0 border-t border-slate-800/80 mt-4 flex items-center justify-between gap-2">
                <button
                  onClick={() => setActiveModalProject(project)}
                  id={`project-details-btn-${project.id}`}
                  className="text-xs font-semibold text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-mono"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  View Details & Architecture
                </button>

                <div className="flex items-center gap-2">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    id={`project-github-link-${project.id}`}
                    className="p-2 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-all"
                    title="GitHub Repository"
                  >
                    <Github className="w-4 h-4" />
                  </a>

                  <a
                    href={project.liveDemoUrl}
                    onClick={(e) => {
                      if (project.liveDemoUrl.startsWith("#")) {
                        e.preventDefault();
                        const el = document.getElementById("ai-agent");
                        if (el) el.scrollIntoView({ behavior: "smooth" });
                      }
                    }}
                    id={`project-live-link-${project.id}`}
                    className="px-3 py-1.5 rounded-lg bg-cyan-950 hover:bg-cyan-900 text-cyan-300 text-xs font-semibold border border-cyan-500/30 flex items-center gap-1 transition-all"
                  >
                    Demo
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200">
          <div className="bg-slate-900 border border-cyan-500/30 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 space-y-6 text-left shadow-2xl relative">
            <button
              onClick={() => setActiveModalProject(null)}
              className="absolute top-4 right-4 p-2 rounded-xl bg-slate-950 text-slate-400 hover:text-white border border-slate-800"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="space-y-2">
              <span className="px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                {activeModalProject.category}
              </span>
              <h3 className="text-2xl font-extrabold text-white">{activeModalProject.title}</h3>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed">
              {activeModalProject.fullDescription}
            </p>

            {/* Key Features */}
            <div className="space-y-2 bg-slate-950 p-4 rounded-xl border border-slate-800">
              <h4 className="text-xs font-bold text-cyan-400 uppercase font-mono flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                Key Engineering Highlights
              </h4>
              <ul className="space-y-1.5 text-xs text-slate-300">
                {activeModalProject.keyFeatures.map((feat, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold">•</span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* System Architecture */}
            {activeModalProject.architectureOverview && (
              <div className="space-y-2 bg-slate-950 p-4 rounded-xl border border-slate-800">
                <h4 className="text-xs font-bold text-blue-400 uppercase font-mono flex items-center gap-1.5">
                  <Cpu className="w-4 h-4" />
                  System Data Pipeline
                </h4>
                <p className="text-xs font-mono text-cyan-300 bg-slate-900 p-2.5 rounded-lg border border-slate-800">
                  {activeModalProject.architectureOverview}
                </p>
              </div>
            )}

            {/* Modal Tech Chips */}
            <div className="flex flex-wrap gap-2">
              {activeModalProject.techStack.map((tech) => (
                <span
                  key={tech}
                  className="px-3 py-1 rounded-md bg-slate-950 border border-cyan-500/20 text-cyan-300 font-mono text-xs"
                >
                  {tech}
                </span>
              ))}
            </div>

            {/* Footer Modal Actions */}
            <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
              <a
                href={activeModalProject.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="px-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 text-xs font-semibold flex items-center gap-2 hover:text-white"
              >
                <Github className="w-4 h-4" />
                GitHub Repo
              </a>

              <button
                onClick={() => setActiveModalProject(null)}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 text-white text-xs font-semibold"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
