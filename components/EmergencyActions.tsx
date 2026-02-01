
import React from 'react';
import { CloudRain, Search, FileText, MessageCircle, ShieldCheck } from 'lucide-react';

const EmergencyActions: React.FC = () => {
  const steps = [
    {
      icon: CloudRain,
      title: "Weather Check",
      desc: "We look up the exact weather data (hail, wind, rain) for your address on the day of the damage.",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: Search,
      title: "Damage Review",
      desc: "We help you spot the small details adjusters often miss, like tiny fractures and hidden impact marks.",
      color: "bg-indigo-50 text-indigo-600"
    },
    {
      icon: FileText,
      title: "Professional Packet",
      desc: "Get a clear, professional PDF formatted to the exact standards insurance adjusters expect to see.",
      color: "bg-slate-50 text-slate-900"
    },
    {
      icon: MessageCircle,
      title: "What to Say",
      desc: "Get simple scripts to use when talking to your adjuster, so you stay calm and stay in control.",
      color: "bg-emerald-50 text-emerald-600"
    }
  ];

  return (
    <section className="py-32 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-3 gap-20 mb-20 items-center">
          <div className="lg:col-span-1">
            <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-8 leading-tight">Professional <span className="text-blue-600">Help.</span></h2>
            <p className="text-slate-500 text-xl leading-relaxed mb-10 font-medium">
              Insurance companies use software to decide what to pay you. To get a fair check, you need to provide data that their software understands.
            </p>
            <div className="flex items-center gap-4 p-6 bg-blue-50 rounded-3xl border border-blue-100">
              <ShieldCheck className="text-blue-600 w-8 h-8 shrink-0" />
              <p className="text-sm text-blue-800 font-bold leading-relaxed">
                Our professional packets helped overturn 84% of denied claims this year.
              </p>
            </div>
          </div>
          
          <div className="lg:col-span-2 grid md:grid-cols-2 gap-8">
            {steps.map((step, idx) => (
              <div key={idx} className="p-10 rounded-[3rem] border border-slate-100 bg-slate-50/30 hover:shadow-xl hover:border-blue-200 transition-all group">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-8 ${step.color} group-hover:scale-110 transition-transform`}>
                  <step.icon size={32} />
                </div>
                <h3 className="text-2xl font-black text-slate-900 mb-4">{step.title}</h3>
                <p className="text-slate-500 text-base leading-relaxed font-medium">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default EmergencyActions;
