
import React, { useState } from 'react';
import { Cpu, Terminal, Copy, Check, ShieldCheck, Search, Image as ImageIcon } from 'lucide-react';

const AnalysisPrompt: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const PROMPT = `SYSTEM INSTRUCTION: 
You are a Forensic Insurance Documentation Analyst specializing in residential and commercial property damage. Your objective is to provide structured, factual, and technically precise descriptions of damage photos for inclusion in a formal Insurance Claim Evidence Packet.

RULES:
1. No causation claims (Avoid: "Hail caused this").
2. No legal opinions or policy interpretations.
3. Use adjuster-standard terminology (e.g., Collateral Spatter, Latent Fracture, Soft Metals, Mechanical Damage).
4. Maintain a neutral, observational tone.

OUTPUT FORMAT (JSON or Structured List):
- Location: (e.g., North Elevation, Slope 2, Master Bedroom Ceiling)
- Observed Condition: (Factual description of what is visible)
- Material Affected: (e.g., Asphalt Shingle, 24-Gauge Steel, 1/2" Gypsum Board)
- Visible Indicators: (Specific technical indicators present)
- Scale/Measurement: (Reference any measurement tools present in the photo)

INPUT: [PHOTO_DATA]`;

  const copyToClipboard = () => {
    navigator.clipboard.writeText(PROMPT);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <div className="flex items-center gap-3 text-indigo-600 font-black text-xs uppercase tracking-widest mb-4">
            <Cpu size={16} />
            AI Logic Engine v1.0
          </div>
          <h1 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">Gemini Analysis <span className="text-indigo-600">Prompt.</span></h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            The proprietary prompt structure used to transform raw imagery into structured technical documentation.
          </p>
        </div>

        <div className="bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl">
          <div className="p-6 border-b border-slate-800 flex justify-between items-center bg-slate-900/50 backdrop-blur-xl sticky top-0 z-10">
            <div className="flex items-center gap-3">
              <Terminal className="text-indigo-400" size={18} />
              <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Analysis System Instruction</span>
            </div>
            <button 
              onClick={copyToClipboard}
              className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-500 transition-all"
            >
              {copied ? <Check size={14} /> : <Copy size={14} />}
              {copied ? 'Copied' : 'Copy Prompt'}
            </button>
          </div>
          <div className="p-10">
            <pre className="text-indigo-100 font-mono text-sm leading-relaxed whitespace-pre-wrap">
              {PROMPT}
            </pre>
          </div>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-[2rem] border border-slate-200">
            <h4 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2">
              <Search size={18} className="text-indigo-600" />
              Observational Precision
            </h4>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              By forcing the AI to focus on "Visible Indicators" rather than "Causation," we create an evidentiary record that adjusters find difficult to dispute using their standard "Wear and Tear" denial codes.
            </p>
          </div>
          <div className="bg-white p-8 rounded-[2rem] border border-slate-200">
            <h4 className="text-lg font-black text-slate-900 mb-4 flex items-center gap-2">
              <ImageIcon size={18} className="text-indigo-600" />
              Vision Processing
            </h4>
            <p className="text-sm text-slate-500 leading-relaxed font-medium">
              Gemini 1.5 Pro's native multimodality allows it to "see" granular details like hail spatter on AC unit fins—a primary indicator of atmospheric velocity.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AnalysisPrompt;
