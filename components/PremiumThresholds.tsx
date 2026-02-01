
import React from 'react';
/* Added Zap to the imports from lucide-react */
import { Filter, DollarSign, ShieldAlert, Clock, Building2, AlertCircle, TrendingUp, Search, Scale, ChevronRight, Zap } from 'lucide-react';

const PremiumThresholds: React.FC = () => {
  const thresholds = [
    {
      title: "Financial Quantum",
      icon: DollarSign,
      color: "bg-amber-50 text-amber-600",
      criteria: [
        "Estimated Total Loss Value > $50,000.",
        "Deductible > $5,000 (indicates high-asset risk tolerance).",
        "Commercial Policy / ISR (Industrial Special Risk) classification."
      ],
      logic: "When the financial stake is high, the relative cost of a $297 upgrade is psychologically negligible compared to the risk of a 20% underpayment."
    },
    {
      title: "Carrier Resistance Level",
      icon: ShieldAlert,
      color: "bg-rose-50 text-rose-600",
      criteria: [
        "Initial 'Partial Denial' letter already received.",
        "Carrier has explicitly cited 'Wear & Tear' or 'Pre-existing Conditions'.",
        "Adjuster has refused to perform a physical inspection."
      ],
      logic: "Active conflict creates high demand for 'Expert Reinforcement'. The Premium Review offers the forensic weight needed to reopen a closed file."
    },
    {
      title: "Technical Complexity",
      icon: Building2,
      color: "bg-blue-50 text-blue-600",
      criteria: [
        "Specialized Materials: Slate, Tile, Wood Shake, or Metal Roofing.",
        "Multiple Structures: Primary residence + Detached garage + Shed.",
        "Solar Panel integration (requires electrical/mechanical decoupling logs)."
      ],
      logic: "Standard automation fails at high-complexity intersections. Human forensic oversight is required to ensure 'Indicator Alignment' across all assets."
    },
    {
      title: "Temporal Sensitivity",
      icon: Clock,
      color: "bg-slate-900 text-white",
      criteria: [
        "Statute of Limitations < 90 days away.",
        "DOL (Date of Loss) occurred > 18 months ago.",
        "Multiple storm dates reported in the same region (requires event separation)."
      ],
      logic: "Old claims are the hardest to prove. Event separation requires triple-station triangulation—a high-labor task reserved for the Premium tier."
    }
  ];

  const triggerEvents = [
    { event: "AI Chat Trigger", desc: "User mentions 'lawyer', 'sue', or 'bad faith' in the AI Assistant." },
    { event: "Diagnostic Trigger", desc: "User scores > 80% Documentation Risk on the Claim Health Check." },
    { event: "Checkout Trigger", desc: "Abandoned cart at $97 with 'commercial' address detected via API." }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest mb-6">
            <Filter size={14} />
            Upgrade Logic Matrix v1.0
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Premium <span className="text-yellow-600">Thresholds.</span></h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            Objective criteria for escalating a policyholder from the $97 Evidence Sprint to the $297+ Premium Forensic Review.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {thresholds.map((t, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm hover:border-yellow-500 transition-all flex flex-col">
              <div className="flex items-center gap-4 mb-8">
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${t.color}`}>
                  <t.icon size={28} />
                </div>
                <h3 className="text-2xl font-black text-slate-900">{t.title}</h3>
              </div>
              
              <div className="flex-grow space-y-6">
                <div>
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-3">Objective Criteria</p>
                  <ul className="space-y-3">
                    {t.criteria.map((c, i) => (
                      <li key={i} className="flex gap-3 text-sm font-bold text-slate-700 leading-tight">
                        <div className="w-1.5 h-1.5 rounded-full bg-yellow-500 mt-1.5 shrink-0" />
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                  <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2">Strategic Trigger Logic</p>
                  <p className="text-xs text-slate-500 leading-relaxed font-medium italic">
                    {t.logic}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="bg-slate-900 rounded-[3rem] p-12 text-white overflow-hidden relative">
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h3 className="text-3xl font-black mb-6">Automatic Upsell Triggers</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-10 font-medium">
                The platform monitors user behavior to detect high-value/high-complexity signals. When these thresholds are crossed, the UI dynamically shifts from "Standard" to "Forensic Defense" messaging.
              </p>
              <div className="space-y-4">
                {triggerEvents.map((te, i) => (
                  <div key={i} className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl border border-white/10">
                    <div className="w-10 h-10 bg-yellow-500/20 text-yellow-500 rounded-xl flex items-center justify-center shrink-0">
                      <Zap size={20} />
                    </div>
                    <div>
                      <p className="text-xs font-black text-white uppercase tracking-widest">{te.event}</p>
                      <p className="text-[11px] text-slate-400 font-medium">{te.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 text-center">
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-yellow-500 block mb-4">Conversion Target</span>
              <div className="flex items-center justify-center gap-2 mb-4">
                <TrendingUp size={32} className="text-yellow-500" />
                <span className="text-5xl font-black">15-22%</span>
              </div>
              <p className="text-xs text-slate-400 font-medium">Expected upgrade rate for users meeting at least 2 Threshold Criteria.</p>
              <button className="mt-8 w-full py-4 bg-yellow-600 rounded-xl font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-yellow-500 transition-all">
                Audit Upsell Funnel <ChevronRight size={16} />
              </button>
            </div>
          </div>
          <div className="absolute -left-20 -bottom-20 opacity-5">
            <Scale size={500} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default PremiumThresholds;
