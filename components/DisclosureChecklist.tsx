
import React, { useState } from 'react';
import { Download, ShieldCheck, CheckSquare, Info, ArrowLeft, Mail, ArrowRight, Lock } from 'lucide-react';

interface ChecklistSection {
  title: string;
  items: string[];
}

const SECTIONS: ChecklistSection[] = [
  {
    title: "Before You Apply or File",
    items: [
      "Review all past insurance applications for consistency",
      "Gather past inspection reports (roof, plumbing, electrical)",
      "List all prior claims (even if not filed or paid)",
      "Note any known pre-existing damage (water stains, cracks, wear)",
      "Disclose all secondary uses of property (rental, business, storage)",
      "Document renovations or repairs done without permits"
    ]
  },
  {
    title: "Health/Disability Claims (If Applicable)",
    items: [
      "Disclose all medical consultations in the last 5–7 years",
      "Include 'minor' conditions (recurring pain, anxiety, UTIs)",
      "Share all prescribed medications and regular supplements",
      "Note family medical history if explicitly asked",
      "Update insurer after any new diagnosis before filing"
    ]
  },
  {
    title: "Property-Specific Disclosures",
    items: [
      "Previous fire/water/wind damage (even if repaired)",
      "History of infestations (termites, rodents, mold)",
      "Age of major systems (roof, HVAC, plumbing, electrical)",
      "Known code violations or unpermitted work",
      "Current mortgage or lien holder details"
    ]
  },
  {
    title: "Lifestyle/Risk Factors",
    items: [
      "Home business activities (even small home offices)",
      "Regular guests, tenants, or short-term rentals",
      "Pet ownership history (breed, prior incidents)",
      "Security system specifics and maintenance logs",
      "Vacancies longer than 30 days in the last year"
    ]
  }
];

const DisclosureChecklist: React.FC<{ onBack: () => void }> = ({ onBack }) => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="bg-white min-h-screen py-32 px-6 animate-in fade-in zoom-in-95">
        <div className="max-w-2xl mx-auto text-center">
          <div className="w-24 h-24 bg-green-50 text-green-600 rounded-full flex items-center justify-center mx-auto mb-10">
            <ShieldCheck size={48} />
          </div>
          <h1 className="text-4xl font-black text-slate-900 mb-6">Checklist Sent.</h1>
          <p className="text-xl text-slate-500 mb-12 font-medium">
            The Pre-Claim Disclosure Checklist has been sent to <span className="text-slate-900">{email}</span>. Check your inbox (and spam folder) in the next 2 minutes.
          </p>
          
          <div className="bg-blue-600 rounded-[3rem] p-12 text-white text-left mb-12">
            <h3 className="text-2xl font-black mb-6">While you wait...</h3>
            <p className="text-blue-100 mb-10 leading-relaxed font-medium">
              If you have gathered your history but want our technical team to cross-verify your Date of Loss with NOAA weather records and audit your photo metadata for forensic integrity, explore our Premium Evidence Packet.
            </p>
            <button className="w-full py-5 bg-white text-blue-600 rounded-2xl font-black text-lg hover:bg-blue-50 transition-all flex items-center justify-center gap-3">
              View the $97 Evidence Packet
              <ArrowRight size={20} />
            </button>
          </div>
          
          <button onClick={onBack} className="text-slate-400 font-bold hover:text-blue-600 transition-colors">
            Return to Lessons
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-50 min-h-screen py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <button onClick={onBack} className="flex items-center gap-2 text-slate-400 hover:text-blue-600 font-bold text-sm mb-12 transition-colors">
          <ArrowLeft size={18} /> Back to Authority Lessons
        </button>

        <div className="grid lg:grid-cols-2 gap-20 items-start">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-black uppercase tracking-widest mb-6">
              <Download size={14} /> Lead Magnet
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter">Pre-Claim <br/>Disclosure <span className="text-blue-600">Checklist.</span></h1>
            <p className="text-xl text-slate-500 font-medium leading-relaxed mb-12">
              A step-by-step guide to full transparency with your insurer. Avoid accidental non-disclosure—one of the top reasons claims are denied.
            </p>

            <form onSubmit={handleSubmit} className="bg-white p-10 rounded-[3rem] shadow-xl border border-slate-100 mb-12">
              <h3 className="text-2xl font-black text-slate-900 mb-8 flex items-center gap-3">
                <Mail className="text-blue-600" />
                Get Your Free PDF
              </h3>
              <div className="space-y-4 mb-8">
                <input 
                  type="email" 
                  required
                  placeholder="Your professional email..." 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none font-medium"
                />
              </div>
              <button 
                type="submit"
                className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-slate-900 transition-all shadow-xl shadow-blue-100 flex items-center justify-center gap-3"
              >
                Send My Free Checklist
                <ArrowRight size={20} />
              </button>
              <div className="mt-6 flex items-center justify-center gap-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <Lock size={12} className="text-green-500" /> Secure Download
                <span className="text-slate-200">|</span>
                <ShieldCheck size={12} className="text-blue-500" /> No-Spam Promise
              </div>
            </form>

            <div className="bg-blue-50 p-8 rounded-3xl border border-blue-100">
               <div className="flex gap-4 items-start">
                  <Info className="text-blue-600 shrink-0 mt-1" />
                  <p className="text-xs text-blue-800 font-medium leading-relaxed">
                    This checklist is for educational purposes. We are not attorneys. Consult with a licensed professional for advice specific to your policy.
                  </p>
               </div>
            </div>
          </div>

          <div className="bg-white rounded-[3.5rem] border border-slate-200 shadow-2xl p-12 overflow-hidden sticky top-32">
            <div className="flex justify-between items-center mb-12 border-b border-slate-100 pb-8">
              <div className="flex items-center gap-3">
                <div className="bg-slate-900 p-2 rounded-lg">
                  <ShieldCheck className="text-white w-5 h-5" />
                </div>
                <span className="text-xs font-black uppercase tracking-tighter">Forensic Disclosure Protocol</span>
              </div>
              <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">v1.2 // 2024</span>
            </div>

            <div className="space-y-10">
              {SECTIONS.map((sec, i) => (
                <div key={i}>
                  <h4 className="text-xs font-black text-blue-600 uppercase tracking-widest mb-6 flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-600" />
                    {sec.title}
                  </h4>
                  <div className="space-y-4">
                    {sec.items.slice(0, 3).map((item, j) => (
                      <div key={j} className="flex gap-4 items-start">
                        <div className="w-5 h-5 border-2 border-slate-200 rounded-md shrink-0 flex items-center justify-center">
                          <CheckSquare className="text-slate-100 w-3.5 h-3.5" />
                        </div>
                        <p className="text-xs font-bold text-slate-600">{item}</p>
                      </div>
                    ))}
                    <div className="flex gap-4 items-start opacity-30">
                      <div className="w-5 h-5 border-2 border-slate-200 rounded-md shrink-0" />
                      <div className="h-2 w-32 bg-slate-200 rounded mt-1" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 pt-12 border-t border-slate-100 text-center">
              <p className="text-[10px] text-slate-400 font-medium italic">
                Preview of full 4-page technical audit document.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DisclosureChecklist;
