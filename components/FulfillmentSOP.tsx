
import React from 'react';
import { Briefcase, Clock, FileCheck, ShieldCheck, Layers, ClipboardList, Send, Activity, Info } from 'lucide-react';

const FulfillmentSOP: React.FC = () => {
  const timeline = [
    { hour: "T+0", label: "Intake Protocol", desc: "User completes Typeform with property data, DOL, and Carrier ID. Secure upload link generated for photos.", icon: Send },
    { hour: "T+4", label: "File Triage", desc: "Rename photos to standard format: [DOL]_[PROPERTY_ID]_[ELEVATION]_[TYPE]. Audit EXIF metadata for GPS integrity.", icon: ClipboardList },
    { hour: "T+12", label: "Atmospheric Audit", desc: "Execute Storm Verification Protocol. Cross-reference NWS/NOAA stations. Draft the Weather Audit section.", icon: Activity },
    { hour: "T+24", label: "Evidence Mapping", desc: "Map damage photos to technical indicators. Generate descriptions using Gemini Analysis Engine. Tag Xactimate codes.", icon: Layers },
    { hour: "T+36", label: "Packet Assembly", desc: "Merge sections into standardized PDF. Draft Adjuster Script based on specific forensic findings.", icon: FileCheck },
    { hour: "T+44", label: "Quality Assurance", desc: "Senior technical review (10 min). Verify DOL alignment and photo provenance. Authenticate PDF seal.", icon: ShieldCheck },
    { hour: "T+48", label: "Delivery", desc: "PDF dispatched via secure portal. Post-delivery survey triggered for 'Adjuster Acknowledgment' tracking.", icon: Clock }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="mb-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest mb-6">
            <Briefcase size={14} />
            Internal SOP: Sprint v1.0
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">The 48h Sprint <span className="text-blue-600">SOP.</span></h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            The operational blueprint for manual fulfillment during the market validation phase. Designed for 35-minute total labor per packet.
          </p>
        </div>

        <div className="relative">
          {/* Timeline Vertical Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-slate-200 hidden md:block" />

          <div className="space-y-12">
            {timeline.map((step, idx) => (
              <div key={idx} className={`flex flex-col md:flex-row gap-8 items-center ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}>
                <div className="flex-1 w-full">
                  <div className={`bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:border-blue-500 transition-all ${idx % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                    <div className={`flex items-center gap-3 mb-3 ${idx % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                      <div className="p-2 bg-blue-50 text-blue-600 rounded-xl">
                        <step.icon size={20} />
                      </div>
                      <h3 className="text-xl font-black text-slate-900">{step.label}</h3>
                    </div>
                    <p className="text-slate-500 text-sm leading-relaxed font-medium">
                      {step.desc}
                    </p>
                  </div>
                </div>

                <div className="relative z-10 w-16 h-16 bg-slate-900 text-white rounded-full flex flex-col items-center justify-center font-black text-xs shadow-xl border-4 border-white">
                  {step.hour}
                </div>

                <div className="flex-1 hidden md:block" />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-20 bg-slate-900 rounded-[3rem] p-12 text-white">
          <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
            <ShieldCheck className="text-blue-500" />
            Validation Stage QA Checklist
          </h3>
          <div className="grid md:grid-cols-2 gap-6">
            {[
              "DOL within 72h of recorded atmospheric peak?",
              "Photo EXIF metadata matches property GPS within 500ft?",
              "At least 3 'Collateral Indicators' tagged per slope?",
              "Mitigation log timeline precedes photo timestamps?",
              "Adjuster script contains property-specific Xactimate codes?",
              "No causation claims made in the technical descriptions?"
            ].map((check, i) => (
              <div key={i} className="flex items-center gap-3 p-4 bg-slate-800/50 rounded-2xl border border-slate-700">
                <div className="w-5 h-5 rounded-full border-2 border-slate-600 flex items-center justify-center text-[10px] font-black">
                  {i + 1}
                </div>
                <span className="text-xs font-medium text-slate-300">{check}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default FulfillmentSOP;
