
import React from 'react';
import { FileText, ClipboardList, Map, Activity, ShieldCheck, ChevronRight, Download, Info } from 'lucide-react';

const PacketArchitecture: React.FC = () => {
  const sections = [
    {
      title: "I. Cover Page & Executive Summary",
      icon: FileText,
      desc: "Policyholder credentials, carrier-specific claim identifiers, and a technical summary of the primary loss event.",
      bullets: ["Carrier Claim # Reference", "Verified Date of Loss (DOL)", "Property Condition Rating"]
    },
    {
      title: "II. Atmospheric Audit",
      icon: Activity,
      desc: "Hyper-local weather station cross-referencing to validate the atmospheric conditions during the claimed loss period.",
      bullets: ["Peak Wind Gust Log", "Hail Kinetic Energy Estimates", "Station Proximity Report"]
    },
    {
      title: "III. Forensic Photo Provenance",
      icon: Map,
      desc: "EXIF-integrated visual record with GPS coordinates and cryptographic timestamps for undisputed authenticity.",
      bullets: ["GPS Coordinates Log", "Indicator Mapping (Soft Metals)", "Collateral Damage Analysis"]
    },
    {
      title: "IV. Mitigation & Preservation Record",
      icon: ClipboardList,
      desc: "A required log of all reasonable steps taken by the policyholder to prevent further damage post-loss.",
      bullets: ["Post-Loss Action Timeline", "Emergency Repair Log", "Temporary Protection Measures"]
    },
    {
      title: "V. Statutory Compliance & Disclosures",
      icon: ShieldCheck,
      desc: "Standardized technical statements ensuring the packet meets regional forensic documentation requirements.",
      bullets: ["Non-Adversarial Statement", "Technical Utility Disclosure", "Authentication Certificate"]
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-600 text-xs font-black uppercase tracking-widest mb-6">
            <ShieldCheck size={14} />
            Evidentiary Standard 2.0
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Packet <span className="text-blue-600">Architecture.</span></h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Standardized documentation for Property Insurance Claims. Designed for carrier-software ingestion and adjuster readability.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-12">
          {/* Visual Preview */}
          <div className="lg:col-span-1">
            <div className="sticky top-32">
              <div className="bg-white rounded-3xl border border-slate-200 p-8 shadow-2xl relative overflow-hidden aspect-[8.5/11]">
                {/* Header Mockup */}
                <div className="border-b-2 border-slate-900 pb-4 mb-6">
                  <div className="flex justify-between items-start">
                    <div className="w-1/2 h-4 bg-slate-900 rounded mb-2" />
                    <div className="w-1/4 h-3 bg-blue-600 rounded" />
                  </div>
                  <div className="w-1/3 h-2 bg-slate-200 rounded" />
                </div>
                
                {/* Content Mockup */}
                <div className="space-y-4">
                  <div className="w-full h-40 bg-slate-50 rounded-2xl flex items-center justify-center border-2 border-dashed border-slate-200">
                    <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Photo Evidence ID: 842</span>
                  </div>
                  <div className="space-y-2">
                    <div className="w-full h-2 bg-slate-100 rounded" />
                    <div className="w-full h-2 bg-slate-100 rounded" />
                    <div className="w-3/4 h-2 bg-slate-100 rounded" />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="h-20 bg-blue-50/50 rounded-xl border border-blue-100" />
                    <div className="h-20 bg-blue-50/50 rounded-xl border border-blue-100" />
                  </div>
                </div>

                {/* Footer Mockup */}
                <div className="absolute bottom-8 left-8 right-8 flex justify-between items-center border-t border-slate-100 pt-4 text-[8px] font-bold text-slate-400">
                  <span>Page 1 of 12</span>
                  <span className="uppercase tracking-widest">Case ID: FORENSIC-2024-X</span>
                </div>
              </div>

              <div className="mt-8 flex items-center gap-3 p-4 bg-blue-50 border border-blue-100 rounded-2xl text-blue-700">
                <Info size={18} className="shrink-0" />
                <p className="text-[10px] font-bold leading-tight uppercase tracking-wider">
                  Professional Guidance: Tone must remain objective, forensic, and non-adversarial to maximize adjuster acceptance.
                </p>
              </div>
            </div>
          </div>

          {/* Detailed Structure */}
          <div className="lg:col-span-2 space-y-8">
            {sections.map((s, i) => (
              <div key={i} className="bg-white p-10 rounded-[2.5rem] border border-slate-200 hover:border-blue-500 transition-all shadow-sm">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                    <s.icon size={24} />
                  </div>
                  <h3 className="text-2xl font-black text-slate-900">{s.title}</h3>
                </div>
                <p className="text-slate-500 font-medium mb-6 leading-relaxed">
                  {s.desc}
                </p>
                <div className="grid sm:grid-cols-3 gap-4">
                  {s.bullets.map((b, j) => (
                    <div key={j} className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-tight">
                      <div className="w-1 h-1 bg-blue-600 rounded-full" />
                      {b}
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="bg-slate-900 rounded-[2.5rem] p-10 text-white flex flex-col sm:flex-row items-center justify-between">
              <div className="mb-6 sm:mb-0">
                <h4 className="text-xl font-black mb-2">Order a Custom Architecture</h4>
                <p className="text-slate-400 text-xs font-bold uppercase tracking-widest">Pilot Service: $97 Per Packet</p>
              </div>
              <button className="px-8 py-4 bg-blue-600 text-white rounded-xl font-black flex items-center gap-2 hover:bg-blue-500 transition-all shadow-xl">
                Get Started
                <Download size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PacketArchitecture;
