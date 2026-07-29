import React from "react";
import {
  Github,
  GitCommit,
  GitPullRequest,
  Star,
  GitFork,
  ExternalLink,
  Code2,
} from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

export const GithubStatsSection: React.FC = () => {
  const languageBreakdown = [
    { name: "JavaScript / React", percentage: 38, color: "bg-amber-400" },
    { name: "Python / AI", percentage: 28, color: "bg-blue-400" },
    { name: "TypeScript / Node", percentage: 20, color: "bg-cyan-400" },
    { name: "C++ & SQL", percentage: 14, color: "bg-purple-400" },
  ];

  // Simulated GitHub heat map activity grid (52 weeks x 7 days sample)
  const heatmapData = Array.from({ length: 84 }, (_, i) => {
    const level = (i * 7 + 3) % 5; // 0 to 4
    return level;
  });

  return (
    <section className="py-16 bg-slate-950 relative border-t border-slate-800/80 text-left">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-slate-900/80 border border-cyan-500/30 rounded-2xl p-6 sm:p-8 shadow-2xl space-y-8">
          {/* Header */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-cyan-400">
                <Github className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white flex items-center gap-2">
                  GitHub Open Source Activity
                  <span className="text-xs px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 font-mono border border-cyan-500/30">
                    Active Committer
                  </span>
                </h3>
                <p className="text-xs text-slate-400 font-mono">
                  @altafahmed-dev • Open Source & Continuous Project Commits
                </p>
              </div>
            </div>

            <a
              href={PERSONAL_INFO.socials.github}
              target="_blank"
              rel="noreferrer"
              className="px-4 py-2 rounded-xl bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 text-xs font-semibold flex items-center gap-2 transition-all shadow-md"
            >
              <span>Visit GitHub Profile</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Activity Heatmap Grid Preview */}
          <div className="space-y-3">
            <div className="flex items-center justify-between text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5 text-cyan-300">
                <GitCommit className="w-4 h-4 text-cyan-400" />
                420+ Contributions in the Last Year
              </span>
              <span className="hidden sm:inline">Less ← ■ ■ ■ ■ ■ → More</span>
            </div>

            <div className="grid grid-cols-12 sm:grid-cols-28 gap-1.5 p-4 rounded-xl bg-slate-950 border border-slate-800/80">
              {heatmapData.map((lvl, idx) => {
                let colorClass = "bg-slate-900";
                if (lvl === 1) colorClass = "bg-cyan-950 border border-cyan-800/50";
                if (lvl === 2) colorClass = "bg-cyan-800";
                if (lvl === 3) colorClass = "bg-cyan-500";
                if (lvl === 4) colorClass = "bg-cyan-300 shadow-sm shadow-cyan-400";

                return (
                  <div
                    key={idx}
                    className={`h-3 rounded-sm ${colorClass} transition-all hover:scale-125`}
                    title={`Day ${idx + 1}: ${lvl * 3} commits`}
                  ></div>
                );
              })}
            </div>
          </div>

          {/* Languages & Metrics Breakdown Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
            {/* Languages Bar */}
            <div className="lg:col-span-7 bg-slate-950 p-5 rounded-xl border border-slate-800 space-y-4">
              <h4 className="text-xs font-bold text-slate-300 uppercase font-mono flex items-center gap-2">
                <Code2 className="w-4 h-4 text-cyan-400" />
                Most Used Languages
              </h4>

              {/* Stacked Progress Bar */}
              <div className="h-3 w-full rounded-full bg-slate-900 overflow-hidden flex p-0.5 border border-slate-800">
                {languageBreakdown.map((lang) => (
                  <div
                    key={lang.name}
                    className={`h-full ${lang.color}`}
                    style={{ width: `${lang.percentage}%` }}
                  ></div>
                ))}
              </div>

              {/* Legend Grid */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                {languageBreakdown.map((lang) => (
                  <div key={lang.name} className="flex items-center gap-2 text-xs font-mono text-slate-300">
                    <span className={`w-2.5 h-2.5 rounded-full ${lang.color}`}></span>
                    <span>{lang.name}</span>
                    <span className="text-slate-500 text-[10px]">({lang.percentage}%)</span>
                  </div>
                ))}
              </div>
            </div>

            {/* GitHub Quick Metrics */}
            <div className="lg:col-span-5 grid grid-cols-2 gap-3">
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-cyan-950 text-cyan-400">
                  <GitPullRequest className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-extrabold text-white font-mono">15+</p>
                  <p className="text-[11px] text-slate-400 font-mono">Pull Requests</p>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-cyan-950 text-cyan-400">
                  <Star className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-extrabold text-white font-mono">24+</p>
                  <p className="text-[11px] text-slate-400 font-mono">Repo Stars</p>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-cyan-950 text-cyan-400">
                  <GitFork className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-extrabold text-white font-mono">10+</p>
                  <p className="text-[11px] text-slate-400 font-mono">Forks & Contributions</p>
                </div>
              </div>

              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex items-center gap-3">
                <div className="p-2.5 rounded-lg bg-cyan-950 text-cyan-400">
                  <GitCommit className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-lg font-extrabold text-white font-mono">100%</p>
                  <p className="text-[11px] text-slate-400 font-mono">Commit Consistency</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
