import React from "react";
import {
  X,
  Printer,
  Download,
  GraduationCap,
  Briefcase,
  Code2,
  Mail,
  Phone,
  MapPin,
  CheckCircle2,
  FileText,
} from "lucide-react";
import { PERSONAL_INFO, SKILLS_DATA, EDUCATION_DATA, EXPERIENCE_DATA, PROJECTS_DATA } from "../data/portfolioData";

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Simulated PDF download alert or trigger
    const element = document.createElement("a");
    const file = new Blob([generateResumeText()], { type: "text/plain" });
    element.href = URL.createObjectURL(file);
    element.download = "Altaf_Ahmed_Resume_BSCS.txt";
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  const generateResumeText = () => {
    return `
ALTAF AHMED
${PERSONAL_INFO.tagline}
Email: ${PERSONAL_INFO.email} | Phone: ${PERSONAL_INFO.phone} | Location: ${PERSONAL_INFO.location}

ABOUT
${PERSONAL_INFO.about}

CAREER OBJECTIVE
${PERSONAL_INFO.careerObjective}

EDUCATION
${EDUCATION_DATA.degree} - ${EDUCATION_DATA.institution} (${EDUCATION_DATA.duration})
Focus: ${EDUCATION_DATA.focusAreas.join(", ")}

SKILLS
- Languages: JavaScript, Python, C++, SQL
- AI & Agentic: AI Agents, Agentic AI, Prompt Engineering, LLM Integration
- Full Stack: React, Node.js, Express, REST APIs, HTML5, CSS3, Tailwind
- Databases: MongoDB, MySQL
- Tools & Testing: Git, GitHub, VS Code, Postman, API Testing, Debugging

PROJECTS
${PROJECTS_DATA.map((p) => `- ${p.title} (${p.category}): ${p.shortDescription}`).join("\n")}
    `.trim();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-cyan-500/40 rounded-2xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl flex flex-col text-left relative">
        {/* Modal Top Toolbar */}
        <div className="p-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-2 text-white">
            <FileText className="w-5 h-5 text-cyan-400" />
            <h3 className="text-sm sm:text-base font-bold font-mono">
              Curriculum Vitae Preview — Altaf Ahmed
            </h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 hover:text-white text-xs font-mono flex items-center gap-1.5 transition-colors"
              title="Print Resume"
            >
              <Printer className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden sm:inline">Print</span>
            </button>

            <button
              onClick={handleDownload}
              className="px-3.5 py-1.5 rounded-lg bg-cyan-950 hover:bg-cyan-900 border border-cyan-500/40 text-cyan-300 hover:text-white text-xs font-mono font-bold flex items-center gap-1.5 transition-colors shadow-md"
              title="Download Plain Resume Text"
            >
              <Download className="w-3.5 h-3.5 text-cyan-400" />
              <span>Download</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg bg-slate-950 text-slate-400 hover:text-white border border-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Formatted Resume Sheet Content */}
        <div className="p-6 sm:p-10 space-y-8 font-sans bg-slate-950 text-slate-200" id="printable-resume">
          {/* Header Section */}
          <div className="border-b border-slate-800 pb-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="space-y-2">
              <h1 className="text-3xl font-extrabold text-white tracking-tight">
                {PERSONAL_INFO.name}
              </h1>
              <p className="text-sm font-semibold text-cyan-400 font-mono">
                {PERSONAL_INFO.tagline}
              </p>

              <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400 font-mono pt-2">
                <span className="flex items-center gap-1">
                  <Mail className="w-3.5 h-3.5 text-cyan-400" />
                  {PERSONAL_INFO.email}
                </span>
                <span className="flex items-center gap-1">
                  <Phone className="w-3.5 h-3.5 text-cyan-400" />
                  {PERSONAL_INFO.phone}
                </span>
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                  MITE TMUC, {PERSONAL_INFO.location}
                </span>
              </div>
            </div>

            <div className="w-20 h-20 rounded-2xl p-0.5 bg-gradient-to-tr from-cyan-400 to-blue-600 shadow-md shadow-cyan-500/20 overflow-hidden shrink-0">
              <img
                src={PERSONAL_INFO.profileImage}
                alt={PERSONAL_INFO.name}
                className="w-full h-full object-cover rounded-[14px]"
              />
            </div>
          </div>

          {/* Objective */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold uppercase font-mono text-cyan-400 tracking-wider">
              Career Objective
            </h2>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed italic bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
              "{PERSONAL_INFO.careerObjective}"
            </p>
          </div>

          {/* Education */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase font-mono text-cyan-400 tracking-wider flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Education
            </h2>
            <div className="bg-slate-900 p-4 rounded-xl border border-slate-800 space-y-1">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">{EDUCATION_DATA.degree}</h3>
                <span className="text-xs font-mono text-cyan-300">{EDUCATION_DATA.duration}</span>
              </div>
              <p className="text-xs font-semibold text-cyan-400">{EDUCATION_DATA.institution}</p>
              <p className="text-xs text-slate-400 pt-1">{EDUCATION_DATA.description}</p>
            </div>
          </div>

          {/* Skills Breakdown */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase font-mono text-cyan-400 tracking-wider flex items-center gap-2">
              <Code2 className="w-4 h-4" />
              Technical Skills Summary
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="font-bold text-white block">Programming & Web:</span>
                <p className="text-slate-300 font-mono">
                  JavaScript, Python, C++, SQL, HTML5, CSS3, React, Tailwind
                </p>
              </div>

              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="font-bold text-white block">Backend & Databases:</span>
                <p className="text-slate-300 font-mono">
                  Node.js, Express.js, REST APIs, JWT, MongoDB, MySQL
                </p>
              </div>

              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="font-bold text-white block">AI & Agentic Tech:</span>
                <p className="text-slate-300 font-mono">
                  AI Agents, Agentic AI, Prompt Engineering, OpenAI/Gemini APIs
                </p>
              </div>

              <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 space-y-1">
                <span className="font-bold text-white block">Tools & Testing:</span>
                <p className="text-slate-300 font-mono">
                  Git, GitHub, Postman, API Testing, Debugging, Bug Fixing
                </p>
              </div>
            </div>
          </div>

          {/* Projects Highlights */}
          <div className="space-y-3">
            <h2 className="text-xs font-bold uppercase font-mono text-cyan-400 tracking-wider flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Key Software Projects
            </h2>
            <div className="space-y-2">
              {PROJECTS_DATA.map((proj) => (
                <div key={proj.id} className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-xs space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-white">{proj.title}</span>
                    <span className="text-[10px] font-mono text-cyan-400">{proj.category}</span>
                  </div>
                  <p className="text-slate-400">{proj.shortDescription}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
