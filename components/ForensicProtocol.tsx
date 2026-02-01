
import React from 'react';
import { Activity, ShieldCheck, MapPin, Search, Database, FileText, ArrowLeft, Info } from 'lucide-react';

const ForensicProtocol: React.FC = () => {
  const steps = [
    {
      title: "1. Data Acquisition",
      desc: "Pull high-resolution atmospheric records from nearest NOAA/NWS sensors and validated local weather stations (e.g. Weather Underground PWS).",
      items: ["NOAA Local Climatological Data (LCD)", "NWS Storm Prediction Center (SPC) Archive", "Mesonet Station Network cross-ref"]
    },
    {
      title: "2. Temporal Alignment",
      desc: "Cross-reference the reported Date of Loss (DOL) with peak atmospheric activity. If multiple events exist, identify the most likely primary cause.",
      items: ["Wind Peak Gust mapping", "Hail velocity & size history", "Precipitation duration logs"]
    },
    {
      title: "3. Spatial Proximity Verification",
      desc: "Confirm sensor-to-property distance. Apply standard dissipation models if the nearest station is >5 miles from the subject property.",
      items: ["GPS coordinates of property", "Station-to-Property distance log", "Micro-climate variable audit"]
    },
    {
      title: "4. Fact-Based Documentation",
      desc: "Render findings in neutral, observational language. Avoid making definitive causation claims to prevent legal exposure.",
      items: ["'Observed atmospheric conditions' vs 'Caused damage'", "Direct station quotes", "Peak value reporting"]
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="mb-12">
          <div className="flex items-center gap-3 text-blue-600 font-black text-xs uppercase tracking-widest mb-4">
            <Activity size={16} />
            Evidentiary Standard Protocol v2.4
          </div>
          <h1 className="text-4xl font-black text-slate-900 mb-6 tracking-tight">Storm Verification <span className="text-blue-600">Protocol.</span></h1>
          <p className="text-lg text-slate-500 leading-relaxed">
            The repeatable methodology for authenticating atmospheric events to satisfy carrier software requirements.
          </p>
        </div>

        <div className="space-y-8">
          {steps.map((step, idx) => (
            <div key={idx} className="bg-white p-8 rounded-[2rem] border border-slate-200 shadow-sm relative overflow-hidden group hover:border-blue-500 transition-all">
              <div className="flex items-start gap-6 relative z-10">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center shrink-0 font-black">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="text-xl font-black text-slate-900 mb-3">{step.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">{step.desc}</p>
                  <div className="flex flex-wrap gap-3">
                    {step.items.map((item, i) => (
                      <span key={i} className="px-3 py-1 bg-slate-50 text-slate-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-slate-100">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}

          <div className="bg-blue-600 rounded-[2.5rem] p-10 text-white shadow-xl shadow-blue-200">
            <h3 className="text-2xl font-black mb-6">Template Language: Photo Packet</h3>
            <div className="bg-slate-950/30 p-6 rounded-2xl border border-white/10 font-mono text-xs leading-relaxed mb-6">
              "Forensic Audit Summary: Atmospheric records from NWS Station [ID] indicate a peak wind event of [X] mph and hail activity measuring [Y] in diameter occurred within a [Z] mile radius of the subject property at [Coordinates] on [Date]. Current property condition indicators (Collateral Spatter, Latent Fractures) are technically consistent with the atmospheric profile of this recorded event."
            </div>
            <div className="flex items-center gap-3 text-xs font-bold text-blue-100 italic">
              <Info size={16} />
              Note: This language focuses on technical consistency rather than definitive causation.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ForensicProtocol;
