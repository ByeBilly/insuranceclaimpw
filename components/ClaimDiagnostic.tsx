
import React, { useState } from 'react';
import { ShieldAlert, ChevronRight, CheckCircle2, AlertTriangle, ShieldCheck, ArrowLeft, Landmark, FileWarning, Search } from 'lucide-react';

interface Question {
  id: number;
  text: string;
  subtext: string;
  options: { label: string; risk: number }[];
}

const QUESTIONS: Question[] = [
  {
    id: 1,
    text: "Documentation Timestamp",
    subtext: "Was your initial damage documentation recorded within 48 hours of the loss event?",
    options: [
      { label: "Yes, verified within 48h", risk: 0 },
      { label: "No, recorded later", risk: 20 }
    ]
  },
  {
    id: 2,
    text: "Photo Provenance",
    subtext: "Does your photo evidence contain verified EXIF metadata (GPS + Timestamp)?",
    options: [
      { label: "Yes, metadata is embedded", risk: 0 },
      { label: "No, standard phone photos", risk: 15 }
    ]
  },
  {
    id: 3,
    text: "Atmospheric Alignment",
    subtext: "Have you cross-referenced your Date of Loss with official NOAA station data?",
    options: [
      { label: "Yes, data is aligned", risk: 0 },
      { label: "No verification performed", risk: 25 }
    ]
  },
  {
    id: 4,
    text: "Forensic Indicators",
    subtext: "Have you identified collateral impact on soft metals (gutters, AC fins, siding)?",
    options: [
      { label: "Yes, collateral is mapped", risk: 0 },
      { label: "No, shingles only", risk: 20 }
    ]
  },
  {
    id: 5,
    text: "Contractual Mitigation",
    subtext: "Do you have a dated 'Mitigation Log' proving you prevented secondary damage?",
    options: [
      { label: "Yes, log is prepared", risk: 0 },
      { label: "No log exists", risk: 15 }
    ]
  },
  {
    id: 6,
    text: "Communication Record",
    subtext: "Is every conversation with your adjuster documented in a written audit trail?",
    options: [
      { label: "Yes, written log active", risk: 0 },
      { label: "No, verbal only", risk: 15 }
    ]
  }
];

const ClaimDiagnostic: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [totalRisk, setTotalRisk] = useState(0);
  const [isComplete, setIsComplete] = useState(false);

  const handleOptionSelect = (risk: number) => {
    const newRisk = totalRisk + risk;
    if (step < QUESTIONS.length - 1) {
      setTotalRisk(newRisk);
      setStep(step + 1);
    } else {
      setTotalRisk(newRisk);
      setIsComplete(true);
    }
  };

  const getRiskLevel = () => {
    const maxRisk = QUESTIONS.reduce((acc, q) => acc + Math.max(...q.options.map(o => o.risk)), 0);
    const score = (totalRisk / maxRisk) * 100;
    if (score < 30) return { level: 'Low', color: 'text-green-600', bg: 'bg-green-50', icon: ShieldCheck, msg: "Your documentation is stronger than average, but gaps remain.", cta: "Download Final Packet" };
    if (score < 60) return { level: 'Moderate', color: 'text-amber-600', bg: 'bg-amber-50', icon: AlertTriangle, msg: "Your claim is currently vulnerable to a partial denial or underpayment.", cta: "Repair Evidence Now" };
    return { level: 'High', color: 'text-red-600', bg: 'bg-red-50', icon: FileWarning, msg: "Critical Failure Alert. Your current evidence is insufficient for a full recovery.", cta: "Start Emergency Audit" };
  };

  if (isComplete) {
    const risk = getRiskLevel();
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 animate-in zoom-in-95 duration-500">
        <div className="bg-white rounded-[3rem] border-2 border-slate-100 shadow-2xl overflow-hidden">
          <div className={`p-10 ${risk.bg} flex items-center justify-between border-b`}>
            <div>
              <p className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">Forensic Audit Result</p>
              <h2 className={`text-4xl font-black ${risk.color}`}>{risk.level} Documentation Risk</h2>
            </div>
            <risk.icon size={64} className={risk.color} />
          </div>
          <div className="p-10">
            <p className="text-xl text-slate-600 mb-8 leading-relaxed font-medium">
              {risk.msg} Carriers exploit these specific gaps to justify underpayments. <span className="text-slate-900 font-bold">A forensic evidence packet closes these gaps immediately.</span>
            </p>
            
            <div className="space-y-4 mb-10">
              <div className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100">
                <Search className="text-blue-600 shrink-0" />
                <p className="text-sm font-bold text-slate-700">Audit Gap: Missing verified metadata indicators.</p>
              </div>
              <div className="flex gap-4 p-5 bg-slate-50 rounded-2xl border border-slate-100">
                <Search className="text-blue-600 shrink-0" />
                <p className="text-sm font-bold text-slate-700">Audit Gap: Incomplete atmospheric station cross-ref.</p>
              </div>
            </div>

            <div className="flex flex-col gap-4">
              <button 
                onClick={onComplete}
                className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-xl hover:bg-blue-700 transition-all shadow-xl shadow-blue-100 flex items-center justify-center gap-3"
              >
                {risk.cta}
                <ChevronRight size={24} />
              </button>
              <p className="text-center text-[11px] text-slate-400 font-bold uppercase tracking-widest">
                Trusted by policyholders to overturn denials nationwide.
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const q = QUESTIONS[step];
  const progress = ((step + 1) / QUESTIONS.length) * 100;

  return (
    <div className="max-w-2xl mx-auto px-4 py-20">
      <div className="mb-12 text-center">
        <h1 className="text-2xl font-black text-slate-900 mb-2">Risk Audit Protocol</h1>
        <p className="text-slate-500 text-sm font-medium">Identify the structural gaps in your current claim evidence.</p>
      </div>

      <div className="mb-12">
        <div className="flex justify-between items-center mb-4">
          <button 
            onClick={() => step > 0 && setStep(step - 1)}
            className={`flex items-center gap-1 text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-blue-600 transition-colors ${step === 0 ? 'invisible' : ''}`}
          >
            <ArrowLeft size={14} /> Back
          </button>
          <span className="text-xs font-black text-blue-600 uppercase tracking-widest">Question {step + 1} of 6</span>
        </div>
        <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
          <div className="h-full bg-blue-600 transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-xl animate-in slide-in-from-bottom-4">
        <h2 className="text-2xl font-black text-slate-900 mb-3 leading-tight">{q.text}</h2>
        <p className="text-slate-500 mb-10 leading-relaxed font-medium text-sm">{q.subtext}</p>
        
        <div className="space-y-4">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleOptionSelect(opt.risk)}
              className="w-full p-6 text-left border-2 border-slate-100 rounded-2xl hover:border-blue-500 hover:bg-blue-50/30 transition-all font-bold text-slate-700 flex items-center justify-between group"
            >
              {opt.label}
              <ChevronRight className="text-slate-200 group-hover:text-blue-500 group-hover:translate-x-1 transition-all" />
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ClaimDiagnostic;
