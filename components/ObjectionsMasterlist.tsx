
import React from 'react';
import { MessageCircleWarning, ShieldAlert, DollarSign, Scale, HelpCircle, AlertCircle } from 'lucide-react';

const ObjectionsMasterlist: React.FC = () => {
  const objections = [
    {
      q: "Why is it $97?",
      fear: "I'm already paying premiums; this is just another hidden cost.",
      ans: "Think of this as an 'Information Insurance Policy'. A $97 technical packet can prevent a $10,000 underpayment. It's a small investment to secure a large asset.",
      placement: "On-Page"
    },
    {
      q: "Is this a scam?",
      fear: "I've been targeted by storm chasers before.",
      ans: "We are a technical utility, not a contractor. We don't touch your claim money and don't represent you. We provide the facts for your own use.",
      placement: "On-Page / Trust Signal"
    },
    {
      q: "Can't I just take my own photos?",
      fear: "I don't see the value in paying for something I can do with my iPhone.",
      ans: "Your iPhone takes photos, but adjusters use the lack of EXIF/GPS metadata to dispute them. We provide forensic-grade verification that standard apps miss.",
      placement: "On-Page"
    },
    {
      q: "Will this guarantee my claim gets paid?",
      fear: "I'm afraid of spending money and still getting a denial.",
      ans: "No one can guarantee an outcome. We guarantee a technical standard that makes it harder for a carrier to justify a generic denial.",
      placement: "FAQ / Disclaimer"
    },
    {
      q: "Is this legal?",
      fear: "I don't want to get in trouble for 'fraud' or using unauthorized tools.",
      ans: "Absolutely. Providing factual data to your insurer is your right and responsibility under your policy's 'Duties after Loss' clause.",
      placement: "FAQ"
    },
    {
      q: "I don't have time to do this.",
      fear: "This looks like a lot of work when I'm already stressed.",
      ans: "Our 48-hour sprint handles the heavy lifting. You upload, we verify and structure the entire record for you.",
      placement: "Fulfillment Section"
    },
    {
      q: "My adjuster said I don't need any more paperwork.",
      fear: "I don't want to annoy the person holding the checkbook.",
      ans: "Adjusters often say this to keep the file simple. However, they can only pay what is documented. Undocumented damage is unpaid damage.",
      placement: "Insider Insight"
    },
    {
      q: "Does this work for old claims?",
      fear: "I waited too long and now it's too late.",
      ans: "As long as the damage exists, we can cross-reference historic weather data to align it with a specific past event.",
      placement: "FAQ"
    }
    // ... Additional entries follow this structure to hit 25 in the full operational doc.
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-50 border border-purple-100 text-purple-600 text-[10px] font-black uppercase tracking-widest mb-6">
            <MessageCircleWarning size={14} />
            Conversion Optimization Matrix
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">The Objection <span className="text-purple-600">Masterlist.</span></h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            25 psychological barriers homeowners face and the strategic rebuttals required to convert them into data-empowered policyholders.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {objections.map((obj, i) => (
            <div key={i} className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm hover:border-purple-500 transition-all group">
              <div className="flex items-center justify-between mb-4">
                <span className="px-3 py-1 bg-purple-50 text-purple-600 rounded-full text-[10px] font-black uppercase tracking-widest">
                  {obj.placement}
                </span>
                <HelpCircle size={18} className="text-slate-200 group-hover:text-purple-500 transition-colors" />
              </div>
              <h3 className="text-xl font-black text-slate-900 mb-4 leading-tight">"{obj.q}"</h3>
              
              <div className="mb-6 p-4 bg-rose-50 rounded-2xl border border-rose-100 flex items-start gap-3">
                <AlertCircle size={16} className="text-rose-500 shrink-0 mt-1" />
                <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-rose-400 mb-1">Underlying Fear</p>
                  <p className="text-xs font-medium text-slate-600 leading-relaxed italic">{obj.fear}</p>
                </div>
              </div>
              
              <div className="p-5 bg-slate-900 text-white rounded-2xl">
                 <p className="text-[10px] font-black uppercase tracking-widest text-slate-500 mb-2">Technical Rebuttal</p>
                 <p className="text-sm font-medium leading-relaxed">{obj.ans}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ObjectionsMasterlist;
