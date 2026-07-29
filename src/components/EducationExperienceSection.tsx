import React from "react";
import {
  GraduationCap,
  Briefcase,
  Target,
  CheckCircle2,
  BookOpen,
  Award,
  Sparkles,
} from "lucide-react";
import { EDUCATION_DATA, EXPERIENCE_DATA, PERSONAL_INFO } from "../data/portfolioData";

export const EducationExperienceSection: React.FC = () => {
  return (
    <section id="education" className="py-20 bg-slate-900/60 relative overflow-hidden text-left">
      {/* Background Lighting */}
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-blue-600/10 rounded-full blur-[140px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
            <GraduationCap className="w-3.5 h-3.5 text-cyan-400" />
            <span>Academic & Professional Journey</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
            Education, Experience &{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
              Career Goal
            </span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            Detailed view of Altaf Ahmed's BSCS degree at MITE TMUC, practical project experience, and software engineering career objective.
          </p>
        </div>

        {/* Education & Experience Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Education Card */}
          <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6 relative group hover:border-cyan-500/40 transition-all duration-300">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-cyan-950 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <GraduationCap className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Education</h3>
                    <p className="text-xs text-cyan-400 font-mono">BSCS Degree Program</p>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                  {EDUCATION_DATA.duration}
                </span>
              </div>

              <div className="space-y-2">
                <h4 className="text-xl font-bold text-white tracking-tight">
                  {EDUCATION_DATA.degree}
                </h4>
                <p className="text-base font-semibold text-cyan-300">
                  {EDUCATION_DATA.institution}
                </p>
                <p className="text-xs text-slate-400 font-mono">
                  {EDUCATION_DATA.location} • {EDUCATION_DATA.status}
                </p>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed pt-2">
                {EDUCATION_DATA.description}
              </p>

              {/* Core Academic Focus Areas */}
              <div className="space-y-2 pt-2">
                <h5 className="text-xs font-bold text-slate-300 uppercase font-mono flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-cyan-400" />
                  Key Coursework & Specializations
                </h5>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {EDUCATION_DATA.focusAreas.map((area, idx) => (
                    <div
                      key={idx}
                      className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-center gap-2 font-mono"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                      <span>{area}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Experience Card */}
          <div className="bg-slate-950/90 border border-slate-800 rounded-2xl p-6 sm:p-8 shadow-xl flex flex-col justify-between space-y-6 relative group hover:border-cyan-500/40 transition-all duration-300">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-4 border-b border-slate-800">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-xl bg-cyan-950 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-white">Experience</h3>
                    <p className="text-xs text-cyan-400 font-mono">Fresher / Active Developer</p>
                  </div>
                </div>

                <span className="px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/30 text-cyan-300 text-xs font-mono">
                  {EXPERIENCE_DATA.period}
                </span>
              </div>

              <div className="space-y-1">
                <h4 className="text-xl font-bold text-white tracking-tight">
                  {EXPERIENCE_DATA.role}
                </h4>
                <p className="text-xs text-slate-400 font-mono">
                  {EXPERIENCE_DATA.type}
                </p>
              </div>

              <p className="text-slate-300 text-xs sm:text-sm leading-relaxed pt-2">
                {EXPERIENCE_DATA.summary}
              </p>

              {/* Practical Development Activities */}
              <div className="space-y-2 pt-2">
                <h5 className="text-xs font-bold text-slate-300 uppercase font-mono flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-cyan-400" />
                  Practical Skill Building
                </h5>
                <div className="space-y-2">
                  {EXPERIENCE_DATA.activities.map((act, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-300 flex items-start gap-2 leading-relaxed"
                    >
                      <Sparkles className="w-3.5 h-3.5 text-cyan-400 shrink-0 mt-0.5" />
                      <span>{act}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Career Objective Highlight Banner */}
        <div className="bg-gradient-to-r from-cyan-950/90 via-slate-950 to-blue-950/90 border border-cyan-500/40 rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative z-10">
            <div className="space-y-2 max-w-3xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950 border border-cyan-500/40 text-cyan-300 text-xs font-mono">
                <Target className="w-3.5 h-3.5 text-cyan-400" />
                <span>Career Objective</span>
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
                Looking for Internship & Junior Developer Opportunities
              </h3>
              <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                "{PERSONAL_INFO.careerObjective}"
              </p>
            </div>

            <button
              onClick={() => {
                const contactEl = document.getElementById("contact");
                if (contactEl) contactEl.scrollIntoView({ behavior: "smooth" });
              }}
              className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white font-semibold text-xs sm:text-sm flex items-center gap-2 shadow-lg shadow-cyan-500/25 shrink-0"
            >
              <Sparkles className="w-4 h-4" />
              Recruit Altaf Ahmed
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
