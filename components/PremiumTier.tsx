
import React from 'react';
import { Star, ShieldCheck, Zap, Layers, FileText, ArrowRight, Activity, Database, UserCheck } from 'lucide-react';

const PremiumTier: React.FC = () => {
  const features = [
    { title: "Forensic Peer Review", desc: "A human 'Desk Adjuster Review' of your AI-generated packet for nuance and edge-case indicators.", icon: UserCheck },
    { title: "Atmospheric Triangulation", desc: "Mapping from 3 nearest NOAA stations rather than 1, accounting for micro-burst dissipation.", icon: Activity },
    { title: "Bad Faith Audit Trail", desc: "Explicit documentation of your carrier's failure to meet policy timelines—perfect for future litigation.", icon: ShieldCheck },
    { title: "Xactimate Export File", desc: "Raw data compatible with carrier software for direct contractor/adjuster ingestion.", icon: Database }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-50 border border-yellow-100 text-yellow-700 text-[10px] font-black uppercase tracking-widest mb-6">
            <Star size={14} className="fill-yellow-600" />
            Product Roadmap: Premium Tier
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">The Forensic <span className="text-yellow-600">Review.</span></h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            Post-validation scaling into a high-anchor service for complex residential and commercial property disputes.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-black text-slate-900 leading-tight">High-Anchor <br/>Forensic Defense.</h3>
            <p className="text-slate-500 font-medium leading-relaxed">
              When a $100k claim is on the line, policyholders demand more than just automation. The Premium Tier introduces human forensic oversight while remaining strictly within "Documentation Only" guardrails.
            </p>
            <div className="p-8 bg-slate-900 rounded-[2.5rem] text-white">
               <div className="flex justify-between items-center mb-6">
                 <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Recommended Price</span>
                 <span className="text-4xl font-black">$297 – $497</span>
               </div>
               <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-4">Value Proposition</p>
               <p className="text-sm italic leading-relaxed text-slate-300">"Professional verification that survives a legal audit. We don't just organize the data; we audit it for forensic integrity."</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {features.map((f, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm hover:border-yellow-500 transition-all group">
                <div className="w-10 h-10 bg-yellow-50 text-yellow-600 rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <f.icon size={20} />
                </div>
                <h4 className="text-sm font-black text-slate-900 mb-2">{f.title}</h4>
                <p className="text-[10px] text-slate-500 font-medium leading-relaxed">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-12 rounded-[3rem] border border-slate-200 shadow-sm">
           <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
             <ShieldCheck className="text-yellow-600" />
             Strategic Guardrails & Scaling
           </h3>
           <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Scope Boundary</h4>
                <p className="text-xs font-bold text-slate-700 leading-relaxed">Zero Negotiation. We provide the 'Forensic Audit'; the policyholder or their legal rep handles the carrier interaction.</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Scaling Path</h4>
                <p className="text-xs font-bold text-slate-700 leading-relaxed">Fractional Adjusters. Hire former senior adjusters to perform remote 'Packet Audits' for $50/hour, maintaining high margin.</p>
              </div>
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Regulatory De-Risk</h4>
                <p className="text-xs font-bold text-slate-700 leading-relaxed">Required Disclaimer Update: 'Human review is for documentation accuracy and formatting, not legal advice.'</p>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumTier;
