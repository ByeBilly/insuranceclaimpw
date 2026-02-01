
import React, { useState } from 'react';
import { ArrowRight, ShieldCheck, Zap, ShieldAlert, Clock, CheckCircle, Info, ChevronDown, Lock, Shield, BarChart3, UploadCloud } from 'lucide-react';

const SprintLanding: React.FC = () => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const headlines = [
    "Burden of Proof is Yours. We Provide the Evidence.",
    "Don’t Send a Photo Dump to Your Insurer.",
    "The 48-Hour Forensic Evidence Sprint.",
    "Professional Documentation for Homeowners.",
    "Your Claim Isn’t Denied. It’s Undocumented."
  ];

  const subheadlines = [
    "Organization separates checks from denials. Get your professional Evidence Packet in 48 hours.",
    "Insurers use software to audit your photos. We use forensic standards to audit theirs.",
    "Stop arguing and start providing data. A structured record is your strongest asset.",
    "Technical documentation for all property claims. No legal fees. No percentages. Just facts.",
    "We format your damage photos into carrier-ready records that move the needle."
  ];

  const painPoints = [
    "Adjusters ignore fractures lacking soft-metal collateral indicators.",
    "Standard photos lack EXIF/GPS metadata needed to verify Date of Loss.",
    "Carrier software (Xactimate) defaults to 'Repair' over 'Replace'.",
    "Friendly adjusters use observational loopholes to minimize payouts.",
    "Missing 'Mitigation Logs' allow carriers to deny water damage claims.",
    "They have forensic engineers; you have a ladder and a phone.",
    "Emotional descriptions are ignored by adjusters; they require technical codes."
  ];

  const faqs = [
    {
      q: "Is this legal representation?",
      a: "No. We are a technical utility. We organize facts but do not negotiate or provide legal advice."
    },
    {
      q: "Why does metadata matter?",
      a: "Photos without metadata are just pictures. EXIF-embedded GPS and timestamps are forensic facts adjuster software accepts."
    },
    {
      q: "Does this guarantee a payout?",
      a: "No outcome is guaranteed. We guarantee your evidence meets the technical standards used by major carriers."
    },
    {
      q: "How does the 48-hour sprint work?",
      a: "Upload your photos. We verify weather, audit metadata, and deliver your structured PDF packet in 48 hours."
    },
    {
      q: "Can I use this for denied claims?",
      a: "Yes. Many use our packets to reopen denied files by providing the technical indicators adjusters overlooked."
    }
  ];

  const selectedHeadline = headlines[0];
  const selectedSubheadline = subheadlines[0];

  return (
    <div className="bg-white text-slate-900 selection:bg-blue-100 selection:text-blue-900">
      {/* Hero Section */}
      <section className="pt-24 pb-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest mb-8 animate-in fade-in slide-in-from-bottom-4">
            <Zap size={14} className="fill-blue-500 text-blue-500" />
            Statutory Evidence Protocol v1.8
          </div>
          <h1 className="text-5xl md:text-7xl font-black tracking-tighter leading-[0.95] mb-8 animate-in fade-in slide-in-from-bottom-8">
            {selectedHeadline}
          </h1>
          <p className="text-xl text-slate-500 font-medium leading-relaxed mb-12 max-w-2xl mx-auto">
            {selectedSubheadline}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-black text-xl hover:bg-slate-900 hover:scale-[1.02] transition-all shadow-2xl shadow-blue-100 flex items-center gap-3">
              Order Your Packet — $97
              <ArrowRight size={24} />
            </button>
            <p className="text-[10px] font-black uppercase tracking-widest text-slate-400 sm:w-48 text-left leading-tight">
              48-Hour Professional <br/>Turnaround.
            </p>
          </div>
        </div>
      </section>

      {/* Trust Signal / Feature Ribbon */}
      <section className="py-12 border-y border-slate-100 bg-slate-50">
        <div className="max-w-5xl mx-auto px-4 flex flex-wrap justify-center gap-8 md:gap-16">
          <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <ShieldCheck size={18} className="text-blue-600" /> EXIF Data Verified
          </div>
          <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <BarChart3 size={18} className="text-blue-600" /> NOAA Station Aligned
          </div>
          <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <Lock size={18} className="text-blue-600" /> Secure Submission
          </div>
          <div className="flex items-center gap-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
            <Shield size={18} className="text-blue-600" /> Professional Tone
          </div>
        </div>
      </section>

      {/* Process Section - NEW for clarity */}
      <section className="py-24 bg-white border-b border-slate-50">
        <div className="max-w-5xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-black mb-16 tracking-tight">How it works.</h2>
          <div className="grid md:grid-cols-3 gap-12">
            {[
              { 
                icon: Lock, 
                t: "1. Secure Checkout", 
                d: "One-time $97 fee. No percentages. No hidden costs." 
              },
              { 
                icon: UploadCloud, 
                t: "2. Upload Photos", 
                d: "Get an instant link to securely send your damage photos." 
              },
              { 
                icon: Clock, 
                t: "3. 48h Delivery", 
                d: "Download your professional PDF packet and send it to your insurer." 
              }
            ].map((step, i) => (
              <div key={i} className="flex flex-col items-center">
                <div className="w-16 h-16 bg-blue-50 text-blue-600 rounded-3xl flex items-center justify-center mb-6">
                  <step.icon size={28} />
                </div>
                <h3 className="text-xl font-bold mb-3">{step.t}</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">{step.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pain Point Section */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-black mb-12 text-center tracking-tight">The Documentation Gap.</h2>
          <div className="space-y-4">
            {painPoints.map((point, idx) => (
              <div key={idx} className="flex gap-4 p-6 bg-slate-50 rounded-2xl border border-slate-100 items-start group hover:bg-white hover:border-blue-200 transition-all">
                <div className="mt-1">
                  <ShieldAlert size={20} className="text-slate-300 group-hover:text-blue-600 transition-colors" />
                </div>
                <p className="text-sm font-bold text-slate-700 leading-relaxed">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Adjuster Insights */}
      <section className="py-24 px-4 bg-slate-900 text-white overflow-hidden relative">
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest block mb-4">Inside the Adjuster's View</span>
              <h3 className="text-4xl font-black mb-6 leading-tight">"They Approve What is Documented."</h3>
              <p className="text-slate-400 font-medium leading-relaxed mb-8">
                Adjusters move fast. Files structured to match their software codes are approved faster. Our packets remove friction between your loss and their checkbook.
              </p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-blue-600/20 rounded-full flex items-center justify-center border border-blue-500/30">
                  <CheckCircle size={24} className="text-blue-500" />
                </div>
                <div>
                  <p className="text-xs font-black text-white">84% Reversal Rate</p>
                  <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">On documented denials</p>
                </div>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] p-8 shadow-3xl">
              <div className="mb-6 border-b border-white/10 pb-4">
                <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Forensic Deliverable</span>
              </div>
              <ul className="space-y-4">
                {["Cover Page & Case ID", "NOAA Weather Log", "GPS-Verified Audit", "Indicator Tagging", "Adjuster Script"].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-xs font-bold text-slate-300">
                    <CheckCircle size={14} className="text-blue-500" /> {item}
                  </li>
                ))}
              </ul>
              <div className="mt-8 pt-8 border-t border-white/10 flex justify-between items-center">
                <span className="text-2xl font-black">$97.00</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-blue-500">ONE-TIME FEE</span>
              </div>
            </div>
          </div>
        </div>
        <div className="absolute -right-20 -bottom-20 opacity-[0.03] pointer-events-none">
          <Shield size={600} />
        </div>
      </section>

      {/* Objection Handling */}
      <section className="py-24 px-4 bg-white">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-3xl font-black tracking-tight mb-4">Why Not Just Photos?</h2>
          <p className="text-slate-500 font-medium leading-relaxed">
            Phones take pictures; we create evidence. Insurers exploit technical gaps we close.
          </p>
        </div>
        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { 
              q: "Can't I do this myself?", 
              a: "You can take photos, but you can't easily cross-reference atmospheric data or verify GPS timestamps like adjuster software requires." 
            },
            { 
              q: "Is this legal?", 
              a: "Providing factual data is your duty under your policy. We provide tools to fulfill that duty professionally." 
            },
            { 
              q: "Why only $97?", 
              a: "We are in a validation phase. Pilot pricing helps us gather reversal data while providing maximum value." 
            }
          ].map((item, i) => (
            <div key={i} className="p-8 bg-slate-50 rounded-3xl border border-slate-100 flex flex-col justify-between">
              <div>
                <h4 className="font-black text-lg text-slate-900 mb-3">{item.q}</h4>
                <p className="text-sm text-slate-500 leading-relaxed font-medium">{item.a}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-4 bg-slate-50">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl font-black mb-12 text-center tracking-tight">Frequently Asked.</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                <button 
                  onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                  className="w-full p-6 text-left flex justify-between items-center group"
                >
                  <span className="font-bold text-slate-700 group-hover:text-blue-600 transition-colors">{faq.q}</span>
                  <ChevronDown className={`text-slate-300 transition-transform ${activeFaq === i ? 'rotate-180' : ''}`} />
                </button>
                {activeFaq === i && (
                  <div className="px-6 pb-6 animate-in fade-in slide-in-from-top-2">
                    <p className="text-sm text-slate-500 leading-relaxed font-medium">{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-32 px-4 bg-white text-center border-t border-slate-100">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-5xl font-black mb-8 tracking-tighter leading-none">Your facts, organized.</h2>
          <p className="text-xl text-slate-500 font-medium mb-12 leading-relaxed">
            Stop arguing and start providing professional data. Order your evidence packet now and get back on track in 48 hours.
          </p>
          
          <div className="bg-slate-50 p-10 rounded-[3rem] border border-slate-100 mb-12 text-left">
             <div className="flex items-center gap-4 mb-6">
                <CheckCircle className="text-green-500" size={24} />
                <p className="text-slate-700 font-bold">You will be sent a secure photo uploader link immediately.</p>
             </div>
             <div className="flex items-center gap-4 mb-6">
                <CheckCircle className="text-green-500" size={24} />
                <p className="text-slate-700 font-bold">Professional 48-hour delivery guaranteed.</p>
             </div>
             <div className="flex items-center gap-4">
                <CheckCircle className="text-green-500" size={24} />
                <p className="text-slate-700 font-bold">Safe, secure, and non-adversarial documentation.</p>
             </div>
          </div>

          <button className="px-12 py-6 bg-blue-600 text-white rounded-[2rem] font-black text-2xl hover:bg-slate-900 hover:scale-[1.03] transition-all shadow-3xl shadow-blue-200 inline-flex items-center gap-4">
            Order Your Packet — $97
            <ArrowRight size={32} />
          </button>
          
          <div className="mt-12 flex flex-col items-center gap-4">
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest">
                <Lock size={14} className="text-green-500" /> Secure Payment
              </div>
              <div className="flex items-center gap-2 text-xs font-black text-slate-400 uppercase tracking-widest">
                <Clock size={14} className="text-blue-500" /> 48h Turnaround
              </div>
            </div>
            <p className="text-[10px] text-slate-400 font-medium max-w-xs leading-relaxed">
              *Technical utility only. You remain in control of your claim. No outcome is guaranteed.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default SprintLanding;
