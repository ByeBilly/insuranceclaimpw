
import React from 'react';
import { Heart, HelpCircle, Flame, Clock, Scale, Info } from 'lucide-react';

const PainPoints: React.FC = () => {
  const categories = [
    {
      title: "Confusion",
      icon: HelpCircle,
      items: [
        "The adjuster was incredibly friendly during the inspection, but the denial letter feels like it was written by a complete stranger.",
        "I'm looking right at a roof full of hail hits, but my claim summary says 'no functional damage found'.",
        "The insurance portal asks for 'proof of loss' but never explains what specific documents will actually satisfy their software.",
        "I have 500 photos on my phone, but I have no idea which one proves the exact date the damage occurred."
      ]
    },
    {
      title: "Frustration",
      icon: Flame,
      items: [
        "I’ve paid my premiums for 15 years without a single claim, and the first time I need help, I'm treated like a suspect.",
        "Every time I call for an update, I speak to a new person who tells me to wait another 10 business days.",
        "My contractor says I need a full replacement; the insurance company says I only need a $400 patch. I'm stuck in the middle.",
        "The 'Straight Talk' from the adjuster was just a list of reasons why my policy doesn't cover the very thing I bought it for."
      ]
    },
    {
      title: "Time Pressure",
      icon: Clock,
      items: [
        "My roof is leaking now, and the carrier is still 'reviewing' photos taken three weeks ago.",
        "I was told I had a one-year window to file, but now they're saying I waited too long to document the atmospheric event.",
        "Every day I wait for the check is another day the mold grows deeper into my walls.",
        "I’m forced to make decisions about $30,000 repairs in 48 hours, while the carrier takes 48 days to respond to an email."
      ]
    },
    {
      title: "Power Imbalance",
      icon: Scale,
      items: [
        "They have a team of forensic engineers and Xactimate experts; I have a ladder and a cell phone.",
        "The denial feels final, but I know it's based on an inspection that only took 15 minutes.",
        "I don't know the 'magic words' that trigger a coverage approval, and the carrier certainly isn't going to tell me.",
        "It feels like they are waiting for me to get tired and just accept a smaller check to make the problem go away."
      ]
    },
    {
      title: "Documentation Overwhelm",
      icon: Info,
      items: [
        "My kitchen table is covered in receipts, mitigation logs, and adjuster estimates that don't even use the same measurements.",
        "The carrier wants 'technical indicators' of damage that I can't even see with the naked eye.",
        "I’m trying to manage a full-time job while becoming an accidental expert in roofing science just to get my claim paid.",
        "I worry that one small mistake in my paperwork will give them the legal excuse they need to walk away."
      ]
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-rose-50 border border-rose-100 text-rose-600 text-[10px] font-black uppercase tracking-widest mb-6">
            <Heart size={14} className="fill-rose-600" />
            Ethical Resonance Engine
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Emotional <span className="text-rose-600">Logic.</span></h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            20 ethically grounded pain statements designed to acknowledge the policyholder's reality without resorting to exaggeration.
          </p>
        </div>

        <div className="space-y-12">
          {categories.map((cat, idx) => (
            <div key={idx} className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm">
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 bg-rose-50 text-rose-600 rounded-2xl flex items-center justify-center">
                  <cat.icon size={24} />
                </div>
                <h3 className="text-2xl font-black text-slate-900">{cat.title}</h3>
              </div>
              <div className="grid md:grid-cols-2 gap-6">
                {cat.items.map((item, i) => (
                  <div key={i} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-rose-200 transition-all flex gap-4 italic group">
                    <span className="text-rose-300 font-black text-2xl group-hover:text-rose-500">"</span>
                    <p className="text-sm text-slate-600 leading-relaxed font-medium">
                      {item}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PainPoints;
