
import React from 'react';
import { TrendingUp, Target, ShieldAlert, AlertCircle, Zap, ShieldCheck, Scale, Info, HelpCircle } from 'lucide-react';

const MarketPositioning: React.FC = () => {
  const analysis = [
    {
      category: "Overpromising Language",
      weakness: "Typical sites say 'We get you paid' or 'Max out your check'. This creates unrealistic expectations and adversarial friction with carriers.",
      risk: "Legal exposure for unauthorized practice of public adjusting.",
      fix: "Position as a technical utility. 'Data-driven proof for your claim'. We sell documentation integrity, not a specific settlement amount."
    },
    {
      category: "Emotional Manipulation",
      weakness: "Marketing relies heavily on anger ('Insurance companies are evil'). This burns bridges with the professionals needed to actually settle the claim.",
      risk: "Adjuster hostility toward the homeowner and their documentation.",
      fix: "Position as 'The Path of Least Resistance'. We make the adjuster's job easier by giving them structured, software-aligned data."
    },
    {
      category: "Weak Documentation",
      weakness: "Most 'help' sites provide generic PDF checklists of receipts. They lack weather cross-referencing or metadata provenance.",
      risk: "Easy for carriers to dismiss as 'inconclusive' or 'unauthenticated'.",
      fix: "Forensic provenance standard. Every photo is GPS-tagged and every event is NOAA-verified. We move the burden of proof."
    },
    {
      category: "UX Weaknesses",
      weakness: "Confusing portals that require hours of manual input. Users are already stressed; heavy forms cause high drop-off.",
      risk: "Low conversion and abandonment of the documentation process.",
      fix: "The 48h Evidence Sprint. Minimal homeowner input, maximum internal automation. High value/effort ratio."
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest mb-6">
            <TrendingUp size={14} />
            Market Positioning Strategy v1.0
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Systemic <span className="text-blue-600">Differentiation.</span></h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            Identifying market failures in the 'Insurance Help' sector to position InsuranceClaimPaperwork.com as the undisputed technical authority.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {analysis.map((item, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm hover:border-blue-500 transition-all">
              <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
                <div className="w-10 h-10 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                  {idx + 1}
                </div>
                {item.category}
              </h3>
              
              <div className="space-y-6">
                <div className="p-5 bg-rose-50 rounded-2xl border border-rose-100">
                  <p className="text-[10px] font-black uppercase tracking-widest text-rose-400 mb-1">Market Failure</p>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">{item.weakness}</p>
                </div>
                
                <div className="p-5 bg-amber-50 rounded-2xl border border-amber-100">
                  <div className="flex items-center gap-2 mb-1">
                    <ShieldAlert size={14} className="text-amber-500" />
                    <p className="text-[10px] font-black uppercase tracking-widest text-amber-400">Residual Risk</p>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">{item.risk}</p>
                </div>

                <div className="p-6 bg-blue-600 rounded-2xl text-white shadow-lg shadow-blue-100">
                  <div className="flex items-center gap-2 mb-1">
                    <Zap size={14} className="text-blue-200" />
                    <p className="text-[10px] font-black uppercase tracking-widest text-blue-200">Our Strategic Moat</p>
                  </div>
                  <p className="text-sm font-bold leading-relaxed">{item.fix}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-900 rounded-[3rem] p-12 text-white">
          <h3 className="text-3xl font-black mb-10 flex items-center gap-4">
            <Target className="text-blue-500" />
            Authority Matrix
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-4">
              <h4 className="text-blue-400 font-bold text-sm uppercase tracking-widest">Typical Help Site</h4>
              <div className="space-y-2 opacity-50">
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400"><Scale size={14} /> Representative (Risky)</div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400"><HelpCircle size={14} /> Emotional/Angry</div>
                <div className="flex items-center gap-2 text-xs font-bold text-slate-400"><Info size={14} /> Generic Checklists</div>
              </div>
            </div>
            <div className="flex items-center justify-center">
              <div className="h-20 w-px bg-slate-800 hidden md:block" />
              <div className="px-6 py-2 bg-blue-600 rounded-full text-[10px] font-black uppercase tracking-[0.2em]">Strategic Pivot</div>
              <div className="h-20 w-px bg-slate-800 hidden md:block" />
            </div>
            <div className="space-y-4">
              <h4 className="text-emerald-400 font-bold text-sm uppercase tracking-widest">Our Forensic Model</h4>
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-black text-white"><ShieldCheck size={14} className="text-emerald-500" /> Technical Utility (Safe)</div>
                <div className="flex items-center gap-2 text-xs font-black text-white"><ShieldCheck size={14} className="text-emerald-500" /> Logical/Forensic</div>
                <div className="flex items-center gap-2 text-xs font-black text-white"><ShieldCheck size={14} className="text-emerald-500" /> Data-Backed Provenance</div>
              </div>
            </div>
          </div>
          <div className="mt-12 p-8 bg-white/5 rounded-3xl border border-white/10 text-center">
             <p className="text-sm font-medium text-slate-400 italic">
               "We win by being the only player in the market that adjusters respect because we provide the technical data they need to justify a full payout to their supervisors."
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketPositioning;
