
import React from 'react';
import { Terminal, Database, ShieldCheck, FileText, Zap, Search, Layers, ClipboardCheck, ArrowRight, Activity } from 'lucide-react';

const ForensicSystem: React.FC = () => {
  const steps = [
    {
      title: "Data Provenance",
      icon: Database,
      items: ["EXIF metadata integrity audit", "GPS-triangulated position log", "Cryptographic timestamping"]
    },
    {
      title: "Atmospheric Audit",
      icon: Zap,
      items: ["NOAA/NWS station cross-referencing", "Wind-peak velocity mapping", "Hail-size kinetic energy estimates"]
    },
    {
      title: "Indicator Analysis",
      icon: Layers,
      items: ["Collateral impact identification", "Latent fracture detection", "Indicator-to-Code mapping"]
    },
    {
      title: "Carrier Export",
      icon: Terminal,
      items: ["Xactimate-ready photo log", "Forensic PDF generation", "Adjuster script preparation"]
    }
  ];

  return (
    <section className="py-24 bg-slate-900 text-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-xs font-black uppercase tracking-widest mb-6">
            <Activity size={14} className="animate-pulse" />
            Active Protocol: Forensic Provenance
          </div>
          <h2 className="text-4xl md:text-5xl font-black mb-8 leading-tight">The Forensic <span className="text-blue-500">Pipeline.</span></h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg">
            Our protocol transforms disorganized phone photos into a structured evidentiary record that aligns with the internal logic of carrier settlement software.
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8 mb-20">
          {steps.map((step, i) => (
            <div key={i} className="bg-slate-800/50 border border-slate-700 p-8 rounded-3xl hover:border-blue-500 transition-all group">
              <div className="w-12 h-12 bg-blue-600/10 text-blue-500 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <step.icon size={24} />
              </div>
              <h3 className="text-xl font-bold mb-4">{step.title}</h3>
              <ul className="space-y-3">
                {step.items.map((item, j) => (
                  <li key={j} className="text-xs text-slate-500 font-medium flex items-center gap-2">
                    <div className="w-1 h-1 bg-blue-500 rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-[3rem] p-12 md:p-16 flex flex-col md:flex-row items-center justify-between shadow-2xl">
          <div className="max-w-xl mb-8 md:mb-0">
            <h3 className="text-3xl font-black mb-6">Validation Success Rate</h3>
            <p className="text-blue-100 text-lg leading-relaxed mb-8">
              We are currently in a high-intensity validation window. Every packet is reviewed for "Denial-Proofing" indicators used by senior desk adjusters.
            </p>
            <div className="flex flex-wrap gap-4">
              <div className="bg-white/10 px-4 py-2 rounded-xl text-xs font-bold backdrop-blur-sm">48h SLA</div>
              <div className="bg-white/10 px-4 py-2 rounded-xl text-xs font-bold backdrop-blur-sm">Non-Adversarial</div>
              <div className="bg-white/10 px-4 py-2 rounded-xl text-xs font-bold backdrop-blur-sm">Data-Only</div>
            </div>
          </div>
          <button className="px-10 py-5 bg-white text-blue-700 rounded-2xl font-black text-xl hover:bg-blue-50 transition-all flex items-center gap-3 shadow-2xl">
            Intake Protocol
            <ArrowRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default ForensicSystem;
