
import React from 'react';
import { ClipboardCheck, ShieldCheck, Activity, Search, FileText, Lock, CheckSquare, AlertCircle } from 'lucide-react';

const QualityControl: React.FC = () => {
  const auditSections = [
    {
      title: "Weather & Atmospheric Verification",
      icon: Activity,
      checks: [
        "NOAA station ID correctly identified and proximity verified (<10 miles).",
        "Date of Loss (DOL) aligned within 48h window of peak atmospheric activity.",
        "Wind/Hail peak values match reported sensor history precisely.",
        "Atmospheric audit section contains specific citation to station data."
      ]
    },
    {
      title: "Visual Provenance & Metadata",
      icon: Search,
      checks: [
        "EXIF GPS coordinates match property address within 500ft radius.",
        "Cryptographic timestamps sequential and consistent with DOL.",
        "Indicator photos (soft metals) clearly labeled and directionalized.",
        "Visual scale (pitch gauge/shingle gauge) present in primary roof photos."
      ]
    },
    {
      title: "Linguistic Neutrality & Tone",
      icon: ShieldCheck,
      checks: [
        "Zero 'Causation Claims' found (e.g. replaced 'caused' with 'consistent with').",
        "Neutral observational tone maintained throughout all captions.",
        "No legal advice, policy interpretation, or settlement suggestions.",
        "Compliance footer present and legible on all pages."
      ]
    },
    {
      title: "Formatting & Structural Logic",
      icon: FileText,
      checks: [
        "Xactimate-style monospaced data tables used for technical indicators.",
        "1.5\" left gutter margin maintained for physical binder compliance.",
        "Photo sequence follows logical directional path (N > E > S > W).",
        "Case ID Hash consistent across all page headers and footers."
      ]
    },
    {
      title: "File Integrity & Security",
      icon: Lock,
      checks: [
        "PII Scrubbing: No homeowner faces or sensitive docs visible in photos.",
        "PDF file size optimized for email delivery (<15MB).",
        "Secure download link expiration set and active.",
        "Final hash verification matches generated source record."
      ]
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest mb-6">
            <ClipboardCheck size={14} />
            Quality Assurance Protocol v1.4
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">The Delivery <span className="text-emerald-600">Audit.</span></h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            Internal 20-point checklist used to authenticate every Evidence Packet before delivery to the policyholder.
          </p>
        </div>

        <div className="grid gap-8">
          {auditSections.map((section, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm overflow-hidden group hover:border-emerald-500 transition-all">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
                  <section.icon size={24} />
                </div>
                <h3 className="text-2xl font-black text-slate-900">{section.title}</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-4">
                {section.checks.map((check, i) => (
                  <div key={i} className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100 items-start group/check hover:bg-white hover:border-emerald-200 transition-all">
                    <div className="mt-1">
                      <CheckSquare className="text-slate-300 group-hover/check:text-emerald-500 transition-colors" size={20} />
                    </div>
                    <p className="text-sm font-bold text-slate-700 leading-relaxed">{check}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
           <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
              <div className="max-w-xl">
                 <h4 className="text-3xl font-black mb-4">Final Authentication Seal</h4>
                 <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium">
                   Only packets that pass 20/20 checks receive the "Forensic Provenance Certified" seal. This seal signals to the adjuster that the data has survived a rigorous technical audit.
                 </p>
                 <div className="flex items-center gap-2 text-emerald-400 text-[10px] font-black uppercase tracking-widest">
                   <AlertCircle size={14} />
                   Critical failure on any point requires a complete packet rebuild.
                 </div>
              </div>
              <div className="w-48 h-48 rounded-full border-8 border-emerald-600/20 flex items-center justify-center p-6 bg-emerald-600/10">
                 <ShieldCheck size={100} className="text-emerald-500" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default QualityControl;
