
import React from 'react';
import { ArrowRight, ShieldCheck, Zap, Clock, FileText, CheckCircle, Lock, UploadCloud } from 'lucide-react';

const PremiumPacket: React.FC = () => {
  return (
    <section className="py-32 bg-slate-50/50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[11px] font-black uppercase tracking-widest mb-8">
              <Zap size={12} className="fill-blue-600" />
              Advanced Documentation Suite
            </div>
            <h2 className="text-5xl md:text-7xl font-black mb-10 leading-[0.9] tracking-tighter">
              Professional <br/>Evidence Packet.
            </h2>
            <p className="text-2xl text-slate-500 mb-12 leading-relaxed max-w-xl font-medium">
              If you want your evidence polished, cross-referenced with weather data, and formatted specifically for carrier software ingestion.
            </p>
            
            <div className="space-y-8 mb-16">
              {[
                { t: "Official Weather Log", d: "We pull hyper-local NOAA storm data for your specific address." },
                { t: "Verified Metadata Audit", d: "We audit your photos for GPS and time-integrity to ensure provenance." },
                { t: "Technical Indicator Mapping", d: "Photos tagged with specific indicators (soft metals, latent fractures)." },
                { t: "The Carrier-Ready PDF", d: "A combined, professional record ready to send to your adjuster." }
              ].map((item, i) => (
                <div key={i} className="flex gap-5">
                  <CheckCircle className="text-blue-600 w-7 h-7 shrink-0" />
                  <div>
                    <h4 className="font-black text-xl leading-none mb-2">{item.t}</h4>
                    <p className="text-slate-500 text-base opacity-90 font-medium">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-[4rem] p-12 md:p-20 text-slate-900 shadow-3xl border border-slate-100">
            <div className="text-center mb-12">
              <span className="text-slate-400 font-black text-xs uppercase tracking-widest block mb-3">One-Time Technical Service</span>
              <div className="flex items-center justify-center gap-3">
                <span className="text-7xl font-black">$97</span>
                <div className="text-left">
                  <span className="text-slate-400 font-bold block leading-none text-sm">Flat Fee</span>
                  <span className="text-blue-600 font-bold text-xs uppercase tracking-widest">No Subscriptions</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mb-10 text-left">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-black">1</div>
                <p className="text-sm font-bold text-slate-700">Pay once securely via Stripe.</p>
              </div>
              <div className="flex items-center gap-4 mb-6">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-black">2</div>
                <p className="text-sm font-bold text-slate-700">Upload your raw photos and storm info.</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-black">3</div>
                <p className="text-sm font-bold text-slate-700">Receive your 48h professional PDF.</p>
              </div>
            </div>

            <button className="w-full py-7 bg-blue-600 text-white rounded-[2.5rem] font-black text-2xl hover:bg-slate-900 transition-all shadow-2xl shadow-blue-100 flex items-center justify-center gap-4">
              Get Started Now
              <ArrowRight size={28} />
            </button>
            
            <div className="mt-12 flex items-center justify-center gap-10">
              <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <Lock size={14} className="text-green-500" /> Secure Payment
              </div>
              <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                <Clock size={14} className="text-blue-500" /> 48h Turnaround
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PremiumPacket;
