
import React from 'react';
import { UserCheck, ShieldCheck, Clock, Layers, Search, Eye, Info, CheckCircle } from 'lucide-react';

const AdjusterPerspective: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-50 border border-cyan-100 text-cyan-700 text-[10px] font-black uppercase tracking-widest mb-6">
            <UserCheck size={14} />
            Reviewer Cognitive Model v1.0
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">The Adjuster's <span className="text-cyan-600">View.</span></h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            Understanding the psychological and operational constraints of the person reviewing your evidence packet.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm">
            <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <Clock className="text-cyan-600" size={28} />
              The Friction Filter
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
              A standard field adjuster handles 15–25 claims per week. A desk adjuster handles even more. Their primary goal is <strong>Resolution via Path of Least Resistance.</strong>
            </p>
            <div className="space-y-4">
              <div className="p-4 bg-cyan-50 rounded-2xl border border-cyan-100">
                <h4 className="text-xs font-black text-cyan-800 uppercase tracking-widest mb-1">Low Friction = High Acceptance</h4>
                <p className="text-[11px] text-slate-600">If your evidence is structured, PDF-merged, and cross-referenced with weather data, it takes the adjuster 5 minutes to approve. Disorganized photos take 45 minutes to audit.</p>
              </div>
              <div className="p-4 bg-rose-50 rounded-2xl border border-rose-100">
                <h4 className="text-xs font-black text-rose-800 uppercase tracking-widest mb-1">High Friction = Default Denial</h4>
                <p className="text-[11px] text-slate-600">If the evidence is a mess of 100 emails and dark photos, the adjuster will 'Default Deny' or 'Request More Info' just to move the file off their active desk.</p>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm">
            <h3 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <Layers className="text-cyan-600" size={28} />
              Software Alignment
            </h3>
            <p className="text-slate-500 text-sm leading-relaxed mb-6 font-medium">
              Adjusters don't just 'look' at photos; they input them into software like Xactimate or Symbility. We structure your packet to match these software modules.
            </p>
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Adjuster Goal</span>
                <span className="text-xs font-bold text-slate-700 leading-tight">Fast Code-Matching</span>
              </div>
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-center">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-2">Our Support</span>
                <span className="text-xs font-bold text-slate-700 leading-tight">Pre-Tagged Indicators</span>
              </div>
            </div>
            <div className="mt-6 p-6 bg-slate-900 text-white rounded-2xl">
              <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Credibility Trigger</p>
              <p className="text-xs italic leading-relaxed">"The most credible homeowner is the one who presents technical facts with zero emotional adjectives."</p>
            </div>
          </div>
        </div>

        <div className="bg-cyan-900 rounded-[3rem] p-12 text-white">
          <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
            <CheckCircle className="text-cyan-400" />
            Top 3 Professional Polish Tips
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <h4 className="text-cyan-400 font-bold mb-2">Use Scale</h4>
              <p className="text-xs text-slate-300 leading-relaxed">Always use a pitch gauge or shingle gauge in your indicator photos. It proves you know the technical standard.</p>
            </div>
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <h4 className="text-cyan-400 font-bold mb-2">Metadata First</h4>
              <p className="text-xs text-slate-300 leading-relaxed">Adjusters check EXIF data before they check the damage. If GPS/Timestamp isn't there, the photo is worthless.</p>
            </div>
            <div className="p-6 bg-white/5 rounded-2xl border border-white/10">
              <h4 className="text-cyan-400 font-bold mb-2">Neutral Tones</h4>
              <p className="text-xs text-slate-300 leading-relaxed">Say 'observed fractures consistent with wind' rather than 'look at this huge rip.' Facts win disputes.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdjusterPerspective;
