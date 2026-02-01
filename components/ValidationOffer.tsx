
import React from 'react';
import { ShieldCheck, Clock, FileText, CheckCircle, ArrowRight, Zap, Lock, UploadCloud } from 'lucide-react';

const ValidationOffer: React.FC = () => {
  return (
    <section className="py-32 bg-blue-600 text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500 border border-blue-400 text-[11px] font-black uppercase tracking-widest mb-8">
              <Zap size={12} className="fill-white" />
              Direct-to-Homeowner Pricing
            </div>
            <h2 className="text-5xl md:text-7xl font-black mb-10 leading-[0.9] tracking-tighter">
              Get Your 48h <br/>Claim Packet.
            </h2>
            <p className="text-2xl text-blue-100 mb-12 leading-relaxed max-w-xl font-medium">
              Don't send random photos. We organize your damage into a professional record that is ready for your insurance company.
            </p>
            
            <div className="space-y-8 mb-16">
              {[
                { t: "Official Weather Log", d: "We pull the official storm data for your specific address." },
                { t: "Verified Damage Map", d: "Your photos are tagged with exact location and time markers." },
                { t: "Hidden Damage Tags", d: "We mark the impact points adjusters often miss during inspections." },
                { t: "Adjuster Script", d: "Clear talking points to use during your phone calls." }
              ].map((item, i) => (
                <div key={i} className="flex gap-5">
                  <CheckCircle className="text-blue-300 w-7 h-7 shrink-0" />
                  <div>
                    <h4 className="font-black text-xl leading-none mb-2">{item.t}</h4>
                    <p className="text-blue-100 text-base opacity-90 font-medium">{item.d}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="bg-blue-700/50 p-8 rounded-[2rem] border border-blue-400/30">
              <h4 className="font-black text-xs uppercase tracking-widest mb-3 text-blue-300">Notice</h4>
              <p className="text-sm text-blue-100 leading-relaxed font-medium italic">
                We are a documentation service. We do not provide legal advice or negotiate with your insurer. We provide the facts for your claim.
              </p>
            </div>
          </div>

          <div className="bg-white rounded-[4rem] p-12 md:p-20 text-slate-900 shadow-3xl transform hover:scale-[1.01] transition-transform duration-500">
            <div className="text-center mb-12">
              <span className="text-slate-400 font-black text-xs uppercase tracking-widest block mb-3">Professional Claim Packet</span>
              <div className="flex items-center justify-center gap-3">
                <span className="text-7xl font-black">$97</span>
                <div className="text-left">
                  <span className="text-slate-400 font-bold block leading-none text-sm">Flat Fee</span>
                  <span className="text-blue-600 font-bold text-xs uppercase tracking-widest">Single Claim</span>
                </div>
              </div>
            </div>

            <div className="bg-slate-50 p-8 rounded-3xl border border-slate-100 mb-10 text-left">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-black">1</div>
                <p className="text-sm font-bold text-slate-700">Pay once securely ($97).</p>
              </div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-black">2</div>
                <p className="text-sm font-bold text-slate-700">Upload your photos via secure link.</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center text-xs font-black">3</div>
                <p className="text-sm font-bold text-slate-700">Receive your PDF packet in 48 hours.</p>
              </div>
            </div>

            <button className="w-full py-7 bg-blue-600 text-white rounded-3xl font-black text-2xl hover:bg-slate-900 hover:scale-[1.02] transition-all shadow-2xl shadow-blue-100 flex items-center justify-center gap-4">
              Order Your Packet
              <ArrowRight size={28} />
            </button>
            
            <div className="mt-8 space-y-4">
              <p className="text-slate-500 text-sm font-medium leading-relaxed">
                <span className="text-slate-900 font-bold">What happens next:</span> You'll be redirected to our secure uploader immediately after checkout. We'll handle the weather audit and photo mapping for you.
              </p>
              <div className="flex items-center justify-center gap-6">
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <Lock size={14} className="text-green-500" /> Secure SSL
                </div>
                <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 uppercase tracking-widest">
                  <Clock size={14} className="text-blue-500" /> 48h Delivery
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="absolute top-0 right-0 opacity-10 pointer-events-none translate-x-1/3 -translate-y-1/3">
        <ShieldCheck size={900} />
      </div>
    </section>
  );
};

export default ValidationOffer;
