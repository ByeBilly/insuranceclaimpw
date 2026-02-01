
import React from 'react';
// Added ArrowRight to the import list below
import { Download, FileText, ClipboardList, Camera, CloudRain, Clock, ShieldCheck, CheckCircle2, FileSearch, ArrowRight } from 'lucide-react';

const TemplateLibrary: React.FC = () => {
  const templates = [
    {
      title: "Storm Loss Intake Form",
      desc: "Standardized intake for all property claims. Ensures you don't miss critical DOL data during the first call.",
      icon: ClipboardList,
      format: "PDF / Excel",
      featured: true
    },
    {
      title: "Forensic Photo Log",
      desc: "Detailed instructions on how to document damage with GPS verification and specific metadata markers.",
      icon: Camera,
      format: "PDF",
      featured: true
    },
    {
      title: "Weather Correlation Worksheet",
      desc: "Triangulate your loss with local NOAA data. A must-have for date-of-loss disputes.",
      icon: CloudRain,
      format: "Excel",
      featured: false
    },
    {
      title: "Adjuster Call Script",
      desc: "Exactly what to say—and what to avoid—when speaking with carrier desk adjusters.",
      icon: FileText,
      format: "PDF",
      featured: false
    },
    {
      title: "Mitigation Activity Tracker",
      desc: "Fulfill your policy 'Duty to Protect' by documenting temporary repairs and water extraction steps.",
      icon: Clock,
      format: "Excel",
      featured: false
    },
    {
      title: "Personal Property Audit",
      desc: "Room-by-room inventory tool for content claims. Positions you as an organized policyholder.",
      icon: FileSearch,
      format: "PDF",
      featured: false
    }
  ];

  return (
    <div className="bg-white min-h-screen py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-black uppercase tracking-widest mb-6">
            <Download size={14} />
            The Homeowner's Vault
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter">Template <span className="text-blue-600">Library.</span></h1>
          <p className="text-xl text-slate-500 max-w-3xl mx-auto font-medium leading-relaxed">
            Free, professional tools designed to help you organize your claim evidence without the guesswork. No sign-up required.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {templates.map((t, i) => (
            <div key={i} className={`p-10 rounded-[3rem] border transition-all flex flex-col group ${t.featured ? 'bg-blue-600 text-white border-blue-600 shadow-2xl shadow-blue-100' : 'bg-slate-50 border-slate-100 hover:bg-white hover:border-blue-500 hover:shadow-xl'}`}>
              <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 group-hover:scale-110 transition-transform ${t.featured ? 'bg-white/10 text-white' : 'bg-blue-100 text-blue-600'}`}>
                <t.icon size={32} />
              </div>
              <h3 className="text-2xl font-black mb-4">{t.title}</h3>
              <p className={`text-sm leading-relaxed mb-10 font-medium ${t.featured ? 'text-blue-100' : 'text-slate-500'}`}>{t.desc}</p>
              
              <div className="mt-auto flex items-center justify-between pt-8 border-t border-current border-opacity-10">
                <span className={`text-[10px] font-black uppercase tracking-widest opacity-60`}>{t.format}</span>
                <button className={`flex items-center gap-2 font-bold hover:underline ${t.featured ? 'text-white' : 'text-blue-600'}`}>
                  Download <Download size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Quiet Lead Path */}
        <div className="mt-32 border-t border-slate-100 pt-32 text-center">
          <div className="max-w-2xl mx-auto">
            <h3 className="text-3xl font-black text-slate-900 mb-6">Want a professional review?</h3>
            <p className="text-slate-500 font-medium leading-relaxed mb-10">If you've gathered your photos and data but want our technical team to audit the metadata and package it for your carrier, explore our advanced packet service.</p>
            <button className="px-10 py-5 bg-slate-900 text-white rounded-2xl font-black text-lg hover:bg-blue-600 transition-all flex items-center gap-3 mx-auto">
              View Premium Upgrade
              <ArrowRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TemplateLibrary;