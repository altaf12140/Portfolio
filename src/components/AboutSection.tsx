import React from "react";
import {
  UserCheck,
  GraduationCap,
  Sparkles,
  Target,
  Brain,
  Code2,
  HeartHandshake,
  Lightbulb,
} from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

export const AboutSection: React.FC = () => {
  const coreValues = [
    {
      title: "Continuous Learning",
      desc: "Constantly expanding expertise across AI Agentic frameworks, backend architectures, and modern web tech.",
      icon: Brain,
    },
    {
      title: "Clean Code",
      desc: "Writing readable, modular, well-structured, and maintainable software according to industry standards.",
      icon: Code2,
    },
    {
      title: "Problem Solving",
      desc: "Tackling complex algorithmic challenges, API edge cases, and optimization bottlenecks with analytical precision.",
      icon: Lightbulb,
    },
    {
      title: "Impactful Software",
      desc: "Building meaningful applications that solve actual real-world user and business problems effectively.",
      icon: Target,
    },
  ];

  return (
    <section id="about" className="py-20 bg-slate-900/60 relative overflow-hidden text-left">
      {/* Decorative Glow */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-cyan-600/10 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <UserCheck className="w-3.5 h-3.5 text-cyan-400" />
            <span>Developer Profile</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            About{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Altaf Ahmed
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            BSCS Student at MITE TMUC | Passionate AI Agentic & Full Stack Engineer
          </p>
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Main Biography Card */}
          <div className="lg:col-span-7 bg-slate-950/80 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6">
            <div className="space-y-4 text-slate-300 text-base sm:text-lg leading-relaxed">
              <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 pb-4 border-b border-slate-800">
                <div className="relative shrink-0">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl p-0.5 bg-gradient-to-tr from-cyan-400 via-blue-500 to-indigo-500 shadow-md shadow-cyan-500/20 overflow-hidden">
                    <img
                      src={PERSONAL_INFO.profileImage}
                      alt={PERSONAL_INFO.name}
                      className="w-full h-full object-cover rounded-[14px]"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 p-1 rounded-full bg-cyan-950 border border-cyan-400 text-cyan-400" title="Verified BSCS Student">
                    <GraduationCap className="w-3.5 h-3.5" />
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xl font-bold text-white flex items-center gap-2">
                    {PERSONAL_INFO.name}
                  </h3>
                  <p className="text-xs text-cyan-400 font-mono font-medium">
                    BSCS Student at MITE TMUC
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-1 text-xs font-mono text-slate-300">
                    <span className="flex items-center gap-1 text-cyan-300">
                      📧 {PERSONAL_INFO.email}
                    </span>
                    <span className="text-slate-600">|</span>
                    <span className="flex items-center gap-1 text-cyan-300">
                      📞 {PERSONAL_INFO.phone}
                    </span>
                  </div>
                </div>
              </div>

              <p className="pt-2">
                I am <strong className="text-white font-semibold">Altaf Ahmed</strong>, a BSCS student at{" "}
                <span className="text-cyan-300 font-medium">MITE TMUC</span> with a strong passion for Artificial Intelligence, AI Agents, Backend Development, and Full Stack Web Development.
              </p>

              <p>
                I continuously learn modern technologies and enjoy solving real-world problems through software. My goal is to become a highly skilled AI Engineer and Software Developer capable of building intelligent, scalable, and secure applications.
              </p>

              <p className="italic text-cyan-200/90 bg-cyan-950/40 p-4 rounded-xl border border-cyan-500/20 text-sm">
                "I believe in continuous learning, clean code, problem solving, and creating software that makes an impact."
              </p>
            </div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-slate-800/80">
              {PERSONAL_INFO.stats.map((stat, idx) => (
                <div
                  key={idx}
                  className="p-3 rounded-xl bg-slate-900/90 border border-slate-800/90 text-center"
                >
                  <span className="block text-xl font-extrabold text-cyan-400 font-mono">
                    {stat.value}
                  </span>
                  <span className="text-[11px] text-slate-400 leading-tight block mt-0.5">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Core Values / Philosophy Column */}
          <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
              <h3 className="text-lg font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" />
                Core Engineering Philosophy
              </h3>

              <div className="space-y-3">
                {coreValues.map((val, idx) => {
                  const Icon = val.icon;
                  return (
                    <div
                      key={idx}
                      className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800/80 hover:border-cyan-500/30 transition-all duration-200 flex items-start gap-3"
                    >
                      <div className="p-2 rounded-lg bg-cyan-950/80 text-cyan-400 shrink-0 mt-0.5">
                        <Icon className="w-4 h-4" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white">{val.title}</h4>
                        <p className="text-xs text-slate-400 leading-relaxed mt-0.5">
                          {val.desc}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* MITE TMUC Highlight Card */}
            <div className="p-5 rounded-2xl bg-gradient-to-r from-cyan-950/80 to-blue-950/80 border border-cyan-500/30 flex items-center justify-between shadow-lg">
              <div className="space-y-1">
                <span className="text-[11px] font-mono text-cyan-400 uppercase tracking-wider">Academic Focus</span>
                <p className="text-sm font-bold text-white">BSCS Degree at MITE TMUC</p>
                <p className="text-xs text-slate-300">AI, Backend Systems & Software Architecture</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-950 border border-cyan-500/40 text-cyan-400">
                <HeartHandshake className="w-6 h-6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
