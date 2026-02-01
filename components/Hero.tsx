
import React from 'react';
import { ArrowRight, BookOpen, CheckCircle2, ShieldCheck, Zap } from 'lucide-react';

interface HeroProps {
  onExploreGuides: () => void;
  onStartAudit: () => void;
}

const Hero: React.FC<HeroProps> = ({ onExploreGuides, onStartAudit }) => {
  return (
    <div className="relative pt-24 pb-48 overflow-hidden bg-white text-slate-900">
      <div className="max-w-7xl mx-auto px-6 text-center relative z-10">
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-blue-50 text-blue-700 text-[11px] font-black uppercase tracking-wider mb-8">
          <ShieldCheck className="w-3.5 h-3.5 fill-blue-600 text-white" />
          The Homeowner's Trusted Resource Hub
        </div>
        
        <h1 className="text-6xl md:text-8xl font-black leading-[0.9] mb-10 tracking-tighter text-slate-900 mx-auto max-w-5xl">
          Your Clear Path Through the <br/>
          <span className="text-blue-600">Claim Process.</span>
        </h1>
        
        <p className="text-xl md:text-2xl text-slate-500 mb-12 leading-relaxed max-w-3xl mx-auto font-medium">
          Insurance claims are designed to be complex. We're here to make them clear. Access free guides, trusted templates, and no-pressure help to regain control of your recovery.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-5 items-center justify-center">
          <button
            onClick={onExploreGuides}
            className="w-full sm:w-auto px-12 py-6 bg-blue-600 text-white rounded-3xl font-black text-xl hover:bg-slate-900 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 shadow-2xl shadow-blue-200 group"
          >
            Explore Free Guides
            <BookOpen className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          </button>
          <button
            onClick={onStartAudit}
            className="w-full sm:w-auto px-12 py-6 bg-white border-2 border-slate-200 text-slate-600 rounded-3xl font-black text-xl hover:border-blue-600 hover:text-blue-600 transition-all flex items-center justify-center gap-3"
          >
            Audit My Readiness
          </button>
        </div>
        
        <div className="mt-20 flex flex-wrap justify-center gap-x-12 gap-y-6">
          <div className="flex items-center gap-2 text-slate-400 font-bold text-[11px] uppercase tracking-widest">
            <CheckCircle2 size={16} className="text-blue-500" />
            100% Free Resources
          </div>
          <div className="flex items-center gap-2 text-slate-400 font-bold text-[11px] uppercase tracking-widest">
            <CheckCircle2 size={16} className="text-blue-500" />
            No Sales Pressure
          </div>
          <div className="flex items-center gap-2 text-slate-400 font-bold text-[11px] uppercase tracking-widest">
            <CheckCircle2 size={16} className="text-blue-500" />
            Expert Documentation
          </div>
        </div>
      </div>
      
      {/* Background Decor */}
      <div className="absolute inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-0 right-0 w-[1000px] h-[1000px] bg-blue-50/40 rounded-full blur-[120px] translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-slate-50/80 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2"></div>
      </div>
    </div>
  );
};

export default Hero;
