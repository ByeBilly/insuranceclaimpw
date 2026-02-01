
import React from 'react';
import { Briefcase, BarChart3, Users, Zap, Building2, Terminal, ArrowRight, ShieldCheck } from 'lucide-react';

const ProfessionalPortal: React.FC = () => {
  const solutions = [
    {
      icon: Building2,
      title: "Roofing Contractors",
      desc: "Equip your sales team with forensic storm verification. Close 30% more claims by providing carriers with 'Adjuster-Proof' documentation from day one.",
      tag: "SaaS Dashboard"
    },
    {
      icon: Users,
      title: "Public Adjusters",
      desc: "Speed up your cycle time. Use our automated evidence mapping to build your administrative record in minutes, not hours.",
      tag: "Case Management"
    },
    {
      icon: Terminal,
      title: "Attorneys & Litigators",
      desc: "Access high-provenance forensic data via API. Perfect for bad-faith litigation and high-value commercial property disputes.",
      tag: "Evidence API"
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-100 border border-blue-200 text-blue-600 text-xs font-black uppercase tracking-widest mb-6">
            <Briefcase size={14} />
            Professional Partner Network
          </div>
          <h1 className="text-5xl md:text-6xl font-black text-slate-900 mb-8 tracking-tight">
            Level the <span className="text-blue-600">Field.</span> Scale Your Growth.
          </h1>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto leading-relaxed">
            Stop arguing with carriers and start documenting with data. Our professional suite provides the forensic evidence needed to force fair settlements.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 mb-24">
          {solutions.map((s, i) => (
            <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-slate-200 hover:border-blue-500 hover:shadow-2xl transition-all group">
              <div className="w-14 h-14 bg-slate-900 text-white rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform">
                <s.icon size={28} />
              </div>
              <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2 block">{s.tag}</span>
              <h3 className="text-2xl font-black text-slate-900 mb-4">{s.title}</h3>
              <p className="text-slate-500 leading-relaxed text-sm mb-8">{s.desc}</p>
              <button className="flex items-center gap-2 text-blue-600 font-bold hover:gap-3 transition-all">
                Request Partner Access <ArrowRight size={18} />
              </button>
            </div>
          ))}
        </div>

        <div className="bg-slate-900 rounded-[3rem] p-12 md:p-20 text-white overflow-hidden relative">
          <div className="relative z-10 grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-4xl font-black mb-8">Contractor Pro Dashboard</h2>
              <p className="text-slate-400 text-lg mb-10 leading-relaxed">
                Empower your field team with our mobile-first forensic audit tool. Capture GPS-tagged images, map collateral impacts, and generate a carrier-ready report before you leave the roof.
              </p>
              <ul className="space-y-4 mb-10">
                {['Hyper-Local Weather Verification', 'Xactimate Code Suggestions', 'Bad Faith Documentation Trail', 'Unlimited Evidence Storage'].map((f, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-bold">
                    <ShieldCheck className="text-blue-500" size={18} />
                    {f}
                  </li>
                ))}
              </ul>
              <button className="px-10 py-5 bg-blue-600 rounded-2xl font-black text-lg hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/20">
                Join the Network
              </button>
            </div>
            <div className="bg-slate-800 rounded-3xl border border-slate-700 p-8 shadow-3xl">
              <div className="flex justify-between items-center mb-8">
                <span className="text-xs font-black text-slate-500 uppercase tracking-widest">Verification API Dashboard</span>
                <span className="px-3 py-1 bg-green-500/10 text-green-400 rounded-full text-[10px] font-black uppercase">Service Online</span>
              </div>
              <div className="space-y-6">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-12 bg-slate-900/50 rounded-xl border border-slate-700/50 animate-pulse flex items-center px-4 justify-between">
                    <div className="w-24 h-2 bg-slate-700 rounded"></div>
                    <div className="w-12 h-2 bg-blue-500/30 rounded"></div>
                  </div>
                ))}
              </div>
            </div>
          </div>
          <div className="absolute -left-20 -bottom-20 opacity-5">
            <BarChart3 size={600} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfessionalPortal;
