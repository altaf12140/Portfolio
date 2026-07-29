import React from "react";
import {
  Sparkles,
  ArrowRight,
  Download,
  Bot,
  Terminal,
  Cpu,
  Layers,
  Database,
  Code2,
  CheckCircle2,
} from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

interface HeroSectionProps {
  onOpenResume: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenResume }) => {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen pt-28 pb-16 lg:pt-36 lg:pb-24 flex items-center justify-center overflow-hidden bg-slate-950 text-white"
    >
      {/* Visual Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,_var(--tw-gradient-stops))] from-cyan-950/40 via-slate-950 to-slate-950 pointer-events-none"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-cyan-500/10 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute top-1/3 right-10 w-[400px] h-[400px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      {/* Circuit Grid Pattern */}
      <div
        className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(#38bdf8 1px, transparent 1px)`,
          backgroundSize: "28px 28px",
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Main Hero Content Column */}
          <div className="lg:col-span-7 space-y-6 text-left">
            {/* Availability Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono shadow-sm shadow-cyan-500/20 animate-pulse">
              <span className="w-2 h-2 rounded-full bg-cyan-400"></span>
              <span>Available for Internships & Junior Dev Roles</span>
              <span className="text-slate-500">|</span>
              <span className="text-cyan-400 font-semibold">{PERSONAL_INFO.institution}</span>
            </div>

            {/* Name Heading */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-none">
                Hi, I'm{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-indigo-400 drop-shadow-sm">
                  {PERSONAL_INFO.name}
                </span>
              </h1>
              <p className="text-base sm:text-lg lg:text-xl font-semibold text-cyan-300 font-mono tracking-tight pt-1">
                {PERSONAL_INFO.tagline}
              </p>
            </div>

            {/* Headline */}
            <p className="text-slate-300 text-lg sm:text-xl leading-relaxed max-w-2xl font-normal">
              "{PERSONAL_INFO.headline}"
            </p>

            {/* Core Capability Chips */}
            <div className="flex flex-wrap items-center gap-2 pt-1">
              {[
                "MERN Stack Developer",
                "AI Agentic Workflows",
                "Node.js & Express REST APIs",
                "React & MongoDB",
              ].map((chip) => (
                <span
                  key={chip}
                  className="px-2.5 py-1 rounded-md bg-slate-900/80 border border-slate-800 text-slate-300 text-xs font-mono flex items-center gap-1.5"
                >
                  <CheckCircle2 className="w-3 h-3 text-cyan-400" />
                  {chip}
                </span>
              ))}
            </div>

            {/* CTA Action Buttons */}
            <div className="pt-4 flex flex-wrap items-center gap-4">
              <button
                onClick={() => scrollTo("projects")}
                id="hero-view-projects-btn"
                className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 hover:from-cyan-400 hover:to-blue-500 text-white text-sm font-semibold flex items-center gap-2 shadow-lg shadow-cyan-500/25 hover:shadow-cyan-400/40 hover:scale-[1.02] transition-all duration-300"
              >
                View Projects
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => scrollTo("contact")}
                id="hero-contact-me-btn"
                className="px-6 py-3.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-500/30 text-white text-sm font-semibold flex items-center gap-2 hover:border-cyan-400 transition-all duration-300 shadow-md"
              >
                <Sparkles className="w-4 h-4 text-cyan-400" />
                Contact Me
              </button>

              <button
                onClick={onOpenResume}
                id="hero-download-resume-btn"
                className="px-5 py-3.5 rounded-xl bg-slate-950 hover:bg-slate-900 border border-slate-800 text-cyan-300 hover:text-white text-sm font-medium flex items-center gap-2 transition-all duration-300"
              >
                <Download className="w-4 h-4 text-cyan-400" />
                Download Resume
              </button>

              <button
                onClick={() => scrollTo("ai-agent")}
                id="hero-try-ai-agent-btn"
                className="px-5 py-3.5 rounded-xl bg-cyan-950/60 hover:bg-cyan-900/80 border border-cyan-500/40 text-cyan-300 text-sm font-medium flex items-center gap-2 transition-all duration-300"
              >
                <Bot className="w-4 h-4 text-cyan-400 animate-bounce" />
                Ask My AI Agent
              </button>
            </div>
          </div>

          {/* Developer Photo & Terminal Visual Column */}
          <div className="lg:col-span-5 space-y-6">
            {/* Profile Avatar Card */}
            <div className="relative mx-auto max-w-md lg:max-w-none group">
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 opacity-40 blur-md group-hover:opacity-70 transition duration-500"></div>
              <div className="relative bg-slate-900/90 border border-cyan-500/40 rounded-2xl p-4 sm:p-5 shadow-2xl backdrop-blur-xl flex items-center gap-4 sm:gap-5">
                <div className="relative shrink-0">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl p-0.5 bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-500 shadow-lg shadow-cyan-500/30 overflow-hidden">
                    <img
                      src={PERSONAL_INFO.profileImage}
                      alt={PERSONAL_INFO.name}
                      className="w-full h-full object-cover rounded-[14px]"
                    />
                  </div>
                  <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-slate-950 flex items-center justify-center shadow-md" title="Available for Hiring">
                    <span className="w-2 h-2 rounded-full bg-white animate-ping"></span>
                  </span>
                </div>

                <div className="space-y-1.5 flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h2 className="text-lg sm:text-xl font-bold text-white tracking-tight truncate">
                      {PERSONAL_INFO.name}
                    </h2>
                    <span className="px-2 py-0.5 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-[10px] font-mono shrink-0">
                      BSCS Student
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-mono truncate">
                    {PERSONAL_INFO.institution}
                  </p>
                  
                  {/* Quick Contact Info */}
                  <div className="pt-1 flex flex-col gap-1 text-[11px] font-mono text-cyan-300">
                    <div className="flex items-center gap-1.5 truncate">
                      <span className="text-slate-400">Email:</span>
                      <a href={`mailto:${PERSONAL_INFO.email}`} className="hover:underline text-cyan-300 truncate">
                        {PERSONAL_INFO.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-slate-400">Phone:</span>
                      <a href={`tel:${PERSONAL_INFO.phone}`} className="hover:underline text-cyan-300">
                        {PERSONAL_INFO.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Terminal Card */}
            <div className="relative mx-auto max-w-md lg:max-w-none">
              {/* Glowing Outline */}
              <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-500 via-blue-600 to-indigo-600 opacity-20 blur-lg group-hover:opacity-60 transition duration-1000"></div>

              {/* Terminal Card */}
              <div className="relative rounded-2xl bg-slate-900/90 border border-cyan-500/30 shadow-2xl backdrop-blur-xl overflow-hidden text-left">
                {/* Terminal Header Bar */}
                <div className="px-4 py-3 bg-slate-950/90 border-b border-slate-800 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-red-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-yellow-500/80"></span>
                    <span className="w-3 h-3 rounded-full bg-green-500/80"></span>
                  </div>
                  <span className="text-xs font-mono text-slate-400 flex items-center gap-1.5">
                    <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                    altaf_dev_profile.ts
                  </span>
                  <div className="w-12"></div>
                </div>

                {/* Terminal Code Body */}
                <div className="p-5 font-mono text-xs sm:text-sm text-slate-300 space-y-2 leading-relaxed">
                  <p className="text-slate-500">// Developer Identity Profile</p>
                  <p className="text-purple-400">
                    <span className="text-cyan-400">const</span> developer{" "}
                    <span className="text-slate-400">=</span> &#123;
                  </p>
                  <p className="pl-4">
                    name: <span className="text-green-400">"{PERSONAL_INFO.name}"</span>,
                  </p>
                  <p className="pl-4">
                    education: <span className="text-green-400">"BSCS at MITE TMUC"</span>,
                  </p>
                  <p className="pl-4">
                    coreRole: <span className="text-green-400">"AI Agentic & Full Stack"</span>,
                  </p>
                  <p className="pl-4">
                    primaryStack: [
                  </p>
                  <p className="pl-8 text-amber-300">
                    "Agentic AI", "Node.js", "Express", "React", "Python", "SQL"
                  </p>
                  <p className="pl-4">],</p>
                  <p className="pl-4">
                    goal: <span className="text-green-400">"Building intelligent, scalable software"</span>,
                  </p>
                  <p className="pl-4">
                    status: <span className="text-cyan-400">"Ready for Impact"</span>
                  </p>
                  <p className="text-purple-400">&#125;;</p>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-400">
                    <span className="flex items-center gap-1.5 text-cyan-400">
                      <Cpu className="w-3.5 h-3.5" />
                      Status: Active
                    </span>
                    <span className="flex items-center gap-1.5 text-blue-400">
                      <Database className="w-3.5 h-3.5" />
                      MITE TMUC
                    </span>
                    <span className="flex items-center gap-1.5 text-emerald-400">
                      <Code2 className="w-3.5 h-3.5" />
                      100% Clean Code
                    </span>
                  </div>
                </div>
              </div>

              {/* Floating Stat Widget */}
              <div className="absolute -bottom-6 -left-6 bg-slate-900/95 border border-cyan-500/40 p-3.5 rounded-xl shadow-xl flex items-center gap-3 backdrop-blur-md hidden sm:flex">
                <div className="w-9 h-9 rounded-lg bg-cyan-950 flex items-center justify-center text-cyan-400">
                  <Layers className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-slate-400">Specialization</p>
                  <p className="text-xs font-bold text-white font-mono">Agentic AI & Backend REST</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
