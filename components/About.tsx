
import React from 'react';
import { ShieldCheck, Heart, Zap, Lock, Info, Users, BarChart3 } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="bg-white min-h-screen">
      <div className="max-w-4xl mx-auto px-6 py-32">
        <div className="text-center mb-24">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-[10px] font-black uppercase tracking-widest mb-6">
            <Info size={14} />
            Our Core Mission
          </div>
          <h1 className="text-5xl md:text-7xl font-black text-slate-900 mb-8 tracking-tighter">Leveling the <br/><span className="text-blue-600">Playing Field.</span></h1>
          <p className="text-xl text-slate-500 leading-relaxed font-medium">
            We exist to demystify the property claim process. In an industry defined by complexity, we provide the clarity homeowners need to recover fairly.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 mb-32">
          <div className="space-y-6">
            <h3 className="text-3xl font-black text-slate-900 leading-tight">Why we <br/>started.</h3>
            <p className="text-slate-500 font-medium leading-relaxed">
              Insurance companies use sophisticated software and forensic engineers to manage their risk. Most homeowners have a phone and a ladder.
            </p>
            <p className="text-slate-500 font-medium leading-relaxed">
              InsuranceClaimPaperwork.com was built to close this gap. We believe that when you have the right data, organized the right way, the process becomes about facts, not friction.
            </p>
          </div>
          <div className="bg-slate-50 rounded-[3rem] p-10 border border-slate-100">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-blue-600 text-white rounded-2xl flex items-center justify-center shadow-lg shadow-blue-100">
                <BarChart3 size={28} />
              </div>
              <h4 className="text-xl font-black">Data-Driven Help</h4>
            </div>
            <p className="text-sm text-slate-500 leading-relaxed mb-6 font-medium">
              We aren't lawyers. We aren't adjusters. We are a technical utility. We provide the forensic standards adjusters recognize so your evidence is taken seriously from day one.
            </p>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-600">
              <ShieldCheck size={14} />
              Forensic Standards 2024
            </div>
          </div>
        </div>

        <div className="space-y-16">
          <div className="text-center max-w-2xl mx-auto">
            <h2 className="text-3xl font-black mb-6">The Lighthouse Promise</h2>
            <p className="text-slate-500 font-medium leading-relaxed italic">"I bought this domain because I saw my neighbors struggle after a bad storm. The insurance company made them feel like they were doing something wrong just for asking for what they were owed. This site exists to ensure that never happens to you."</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
              <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-6 text-blue-600">
                <Heart size={24} />
              </div>
              <h5 className="font-bold mb-2">Empathy First</h5>
              <p className="text-xs text-slate-500 font-medium">Built by people who have been through the storm.</p>
            </div>
            <div className="text-center p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
              <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-6 text-blue-600">
                <Users size={24} />
              </div>
              <h5 className="font-bold mb-2">Policyholder First</h5>
              <p className="text-xs text-slate-500 font-medium">We never represent carriers. Our tools are for you.</p>
            </div>
            <div className="text-center p-8 bg-white border border-slate-100 rounded-3xl shadow-sm">
              <div className="bg-blue-50 w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-6 text-blue-600">
                <Lock size={24} />
              </div>
              <h5 className="font-bold mb-2">100% Secure</h5>
              <p className="text-xs text-slate-500 font-medium">Your data and photos remain private at all times.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
