
import React from 'react';
import { ShieldCheck, FileWarning, Eye, Search, AlertCircle, Quote } from 'lucide-react';

const InsiderInsights: React.FC = () => {
  return (
    <section className="py-24 bg-white border-y border-slate-100 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="absolute -top-10 -left-10 w-32 h-32 bg-blue-50 rounded-full blur-3xl opacity-60"></div>
            <div className="relative z-10">
              <div className="flex items-center gap-2 text-blue-600 font-black text-xs uppercase tracking-widest mb-4">
                <AlertCircle size={16} />
                The Adjuster's Manual
              </div>
              <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">
                Why Adjusters <span className="text-blue-600">Underpay</span> Claims.
              </h2>
              
              <div className="space-y-8">
                <div className="flex gap-6">
                  <div className="shrink-0 w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                    <Search size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">"Repair" vs "Replace" Bias</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      Adjusters prioritize functional over structural damage. They ignore fractures that compromise shingle integrity over 5 years.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="shrink-0 w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                    <FileWarning size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">The Photo Trap</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      Photo dumps without EXIF data or collateral indicators are flagged as "Inconclusive." Our packets force a "Replace" code.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-6">
                  <div className="shrink-0 w-12 h-12 bg-slate-900 text-white rounded-xl flex items-center justify-center">
                    <Eye size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-2">Ignoring "Collateral" Evidence</h4>
                    <p className="text-slate-500 text-sm leading-relaxed">
                      We document soft-metal impacts (AC fins, siding) to prove hail velocity, making shingle denial statistically impossible.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative shadow-2xl">
              <Quote className="absolute top-8 right-8 text-blue-500/20 w-16 h-16" />
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 rounded-full bg-slate-700 border-2 border-blue-500 overflow-hidden">
                  <img src="https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=200" alt="Former Adjuster" className="grayscale" />
                </div>
                <div>
                  <p className="font-bold">M. Thompson</p>
                  <p className="text-xs text-slate-500 font-bold uppercase tracking-widest">Former Senior Adjuster</p>
                </div>
              </div>
              <p className="text-xl italic leading-relaxed text-slate-300">
                "If a homeowner handed me a forensic packet with mapped collateral impacts, I didn't fight it. It was easier to approve the replacement than to argue with a data-backed record."
              </p>
              
              <div className="mt-12 pt-8 border-t border-slate-800 flex items-center gap-3">
                <ShieldCheck className="text-blue-500" />
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-500">Evidence Protocol 4.2 Compliant</span>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 bg-blue-600 text-white p-6 rounded-3xl shadow-2xl hidden md:block">
              <p className="text-3xl font-black mb-1">84%</p>
              <p className="text-[10px] font-bold uppercase tracking-tighter leading-none">Reduction in<br/>Dispute Time</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InsiderInsights;
