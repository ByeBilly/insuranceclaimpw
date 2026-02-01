
import React from 'react';
import { DollarSign, BarChart3, TrendingUp, Target, Zap, ShieldCheck, ArrowRight } from 'lucide-react';

const PricingAnalysis: React.FC = () => {
  const tiers = [
    {
      price: "$97",
      label: "Validation Pilot",
      authority: "Low",
      friction: "Minimal",
      pros: ["Maximum conversion for testing", "Zero-friction data gathering", "Builds fast proof-of-concept"],
      cons: ["May seem 'cheap' for $50k claims", "Low perceived technical depth", "Higher volume of 'low quality' users"]
    },
    {
      price: "$147",
      label: "Technical Standard",
      authority: "Moderate",
      friction: "Balanced",
      pros: ["Signals higher forensic effort", "Filters for serious policyholders", "Sustainable manual fulfillment margin"],
      cons: ["Requires stronger social proof", "Slightly higher CAC", "Increased user expectations"]
    },
    {
      price: "$197",
      label: "Forensic Anchor",
      authority: "High",
      friction: "Moderate",
      pros: ["Strong 'Expert' signal", "High profit margin", "Positions product near pro-services"],
      cons: ["Harder to sell without case studies", "Highest barrier to entry", "Longer decision cycle"]
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-amber-50 border border-amber-100 text-amber-700 text-[10px] font-black uppercase tracking-widest mb-6">
            <BarChart3 size={14} />
            CRO Strategy v1.0
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Price <span className="text-amber-600">Strategy.</span></h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            Strategic evaluation of the entry price-point to maximize validation speed while preserving long-term brand authority.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {tiers.map((tier, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm relative overflow-hidden flex flex-col group hover:border-amber-500 transition-all">
              {idx === 0 && (
                <div className="absolute top-6 right-6 bg-amber-600 text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest animate-pulse">
                  Current Choice
                </div>
              )}
              <div className="mb-8">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">{tier.label}</span>
                <h3 className="text-5xl font-black text-slate-900 mb-4">{tier.price}</h3>
                <div className="flex gap-4">
                  <div className="text-[10px] font-bold">
                    <span className="text-slate-400 uppercase">Authority:</span> <span className="text-amber-600">{tier.authority}</span>
                  </div>
                  <div className="text-[10px] font-bold">
                    <span className="text-slate-400 uppercase">Friction:</span> <span className="text-amber-600">{tier.friction}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex-grow space-y-6">
                <div>
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-3 text-emerald-600">Strategic Pros</h4>
                  <ul className="space-y-2">
                    {tier.pros.map((p, i) => (
                      <li key={i} className="text-xs text-slate-500 font-medium flex items-center gap-2">
                        <div className="w-1 h-1 bg-emerald-500 rounded-full" /> {p}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h4 className="text-xs font-black text-slate-900 uppercase tracking-widest mb-3 text-rose-600">Strategic Cons</h4>
                  <ul className="space-y-2">
                    {tier.cons.map((c, i) => (
                      <li key={i} className="text-xs text-slate-500 font-medium flex items-center gap-2">
                        <div className="w-1 h-1 bg-rose-500 rounded-full" /> {c}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row gap-12 items-center">
            <div className="flex-1">
              <h2 className="text-3xl font-black mb-6">Recommendation: Stick to $97 Pilot</h2>
              <p className="text-slate-400 text-sm leading-relaxed mb-6">
                In the validation phase, <strong>Conversion Speed &gt; Profit Margin</strong>. $97 is an impulsive purchase for someone facing a $20,000 repair. It allows us to gather data on 'Adjuster Acknowledgement' and refine the Gemini Analysis logic without the high CAC friction of a $200 product.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                  <TrendingUp className="text-amber-500" size={18} />
                  <p className="text-xs font-bold">Scale trigger: After 15 sales, move to $147 as the default.</p>
                </div>
                <div className="flex items-center gap-3 p-4 bg-white/5 rounded-2xl border border-white/10">
                  <Target className="text-amber-500" size={18} />
                  <p className="text-xs font-bold">Strategy: Use $197 as an anchor for a "Premium Forensic Review" tier.</p>
                </div>
              </div>
            </div>
            <div className="flex-shrink-0 w-64 h-64 bg-amber-600/20 rounded-full flex items-center justify-center border-4 border-amber-600/30">
               <div className="text-center">
                 <span className="text-xs font-black uppercase tracking-widest text-amber-500 block mb-1">Target CAC</span>
                 <span className="text-4xl font-black">$35 - $40</span>
               </div>
            </div>
          </div>
          <div className="absolute -right-20 -bottom-20 opacity-10">
            <Zap size={400} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PricingAnalysis;
