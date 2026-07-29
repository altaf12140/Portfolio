import React from "react";
import {
  Code2,
  ArrowUp,
  Github,
  Linkedin,
  Facebook,
  Instagram,
  Twitter,
  Heart,
} from "lucide-react";
import { PERSONAL_INFO } from "../data/portfolioData";

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialLinks = [
    { name: "GitHub", url: PERSONAL_INFO.socials.github, icon: Github },
    { name: "LinkedIn", url: PERSONAL_INFO.socials.linkedin, icon: Linkedin },
    { name: "Facebook", url: PERSONAL_INFO.socials.facebook, icon: Facebook },
    { name: "Instagram", url: PERSONAL_INFO.socials.instagram, icon: Instagram },
    { name: "X (Twitter)", url: PERSONAL_INFO.socials.twitter, icon: Twitter },
  ];

  return (
    <footer className="bg-slate-950 border-t border-slate-800/80 pt-12 pb-8 relative text-left font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800/80">
          {/* Logo & Tagline */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-blue-600 p-0.5 shadow-md">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                <Code2 className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <span className="text-lg font-bold text-white tracking-tight">
                {PERSONAL_INFO.name}
              </span>
              <p className="text-xs text-slate-400 font-mono">
                BSCS Student at MITE TMUC | AI Agentic Developer
              </p>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-2">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  id={`footer-social-${social.name.toLowerCase().replace(/[^a-z0-9]/g, "")}`}
                  className="p-2.5 rounded-xl bg-slate-900 hover:bg-cyan-950 text-slate-400 hover:text-cyan-300 border border-slate-800 transition-all duration-200"
                  title={social.name}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>

          {/* Scroll to top button */}
          <button
            onClick={scrollToTop}
            id="footer-back-to-top"
            className="p-3 rounded-xl bg-slate-900 hover:bg-cyan-950 text-slate-300 hover:text-white border border-slate-800 hover:border-cyan-500/40 transition-all flex items-center gap-2 text-xs font-mono"
          >
            <span>Back to top</span>
            <ArrowUp className="w-4 h-4 text-cyan-400" />
          </button>
        </div>

        {/* Footer Copyright */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400">
          <p className="flex flex-wrap items-center gap-1.5">
            <span>Designed & Developed by</span>
            <strong className="text-cyan-300 font-semibold">{PERSONAL_INFO.name}</strong>
            <span className="text-slate-600">|</span>
            <a href={`mailto:${PERSONAL_INFO.email}`} className="text-cyan-400 hover:underline">{PERSONAL_INFO.email}</a>
            <span className="text-slate-600">|</span>
            <a href={`tel:${PERSONAL_INFO.phone}`} className="text-cyan-400 hover:underline">{PERSONAL_INFO.phone}</a>
          </p>

          <p>© 2026 All Rights Reserved.</p>
        </div>
      </div>
    </footer>
  );
};
