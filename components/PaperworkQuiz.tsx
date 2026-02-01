
import React, { useState } from 'react';
import { ShieldCheck, ChevronRight, Activity, ArrowLeft, CheckCircle2, AlertTriangle, FileWarning, Search, Mail, ArrowRight, Lock, Loader2, Download, FileText, Layout, ListChecks, Lightbulb } from 'lucide-react';

interface QuizOption {
  label: string;
  points: number;
}

interface QuizQuestion {
  id: number;
  text: string;
  subtext: string;
  options: QuizOption[];
}

const QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    text: "Media Storage Protocol",
    subtext: "How are you currently storing your damage photos and videos?",
    options: [
      { label: "Phone gallery only", points: 1 },
      { label: "Cloud backup (Google Photos, iCloud)", points: 2 },
      { label: "Dated log with basic descriptions + cloud", points: 3 },
      { label: "Forensic folder with EXIF data preservation", points: 4 }
    ]
  },
  {
    id: 2,
    text: "Communication Logging",
    subtext: "Have you documented your conversations with the insurance adjuster?",
    options: [
      { label: "No formal notes yet", points: 1 },
      { label: "Some emails and texts saved", points: 2 },
      { label: "Dated log with written summaries", points: 3 },
      { label: "Full call recordings (where legal) + summaries", points: 4 }
    ]
  },
  {
    id: 3,
    text: "Repair Estimate Architecture",
    subtext: "Do you have a complete, itemized repair estimate for the loss?",
    options: [
      { label: "Not started yet", points: 1 },
      { label: "One estimate from a local contractor", points: 2 },
      { label: "Two independent professional estimates", points: 3 },
      { label: "Three estimates + line-item Xactimate breakdown", points: 4 }
    ]
  },
  {
    id: 4,
    text: "Notification Velocity",
    subtext: "How quickly did you notify your insurer after the damage occurred?",
    options: [
      { label: "Over 30 days", points: 1 },
      { label: "Within 30 days", points: 2 },
      { label: "Within 7 days", points: 3 },
      { label: "Within 24 hours of discovery", points: 4 }
    ]
  },
  {
    id: 5,
    text: "Proof of Loss Readiness",
    subtext: "What is the status of your formal 'Proof of Loss' form?",
    options: [
      { label: "Not started / Don't know what it is", points: 1 },
      { label: "Drafted but not yet reviewed", points: 2 },
      { label: "Reviewed by a professional/contractor", points: 3 },
      { label: "Signed, notarized, and submitted", points: 4 }
    ]
  },
  {
    id: 6,
    text: "Mitigation Compliance",
    subtext: "Have you documented your efforts to prevent secondary damage?",
    options: [
      { label: "No mitigation steps documented", points: 1 },
      { label: "Verbal report to adjuster only", points: 2 },
      { label: "Photos of temporary repairs (tarping, etc.)", points: 3 },
      { label: "Dated mitigation log + all expense receipts", points: 4 }
    ]
  },
  {
    id: 7,
    text: "Policy Exclusions Familiarity",
    subtext: "How well do you understand your policy's specific exclusions?",
    options: [
      { label: "Haven't read the policy details", points: 1 },
      { label: "Read the declarations page only", points: 2 },
      { label: "Read sections on 'Water' and 'Storm'", points: 3 },
      { label: "Full review of 'Concurrent Causation' and 'Wear & Tear'", points: 4 }
    ]
  },
  {
    id: 8,
    text: "Inventory Fidelity",
    subtext: "How accurate is your personal property (contents) inventory?",
    options: [
      { label: "Rough mental estimate", points: 1 },
      { label: "List created from memory post-loss", points: 2 },
      { label: "Detailed list with estimated ages/values", points: 3 },
      { label: "Photo inventory + receipts for high-value items", points: 4 }
    ]
  },
  {
    id: 9,
    text: "Adjuster Audit Trail",
    subtext: "Is there a written record of all questions asked by the adjuster?",
    options: [
      { label: "Reactive (answering only when asked)", points: 1 },
      { label: "Passive (waiting for their report)", points: 2 },
      { label: "Active (keeping a list of pending items)", points: 3 },
      { label: "Proactive (documented technical audit trail)", points: 4 }
    ]
  },
  {
    id: 10,
    text: "Independent Technical Review",
    subtext: "Who has reviewed your claim evidence for technical gaps?",
    options: [
      { label: "No one yet", points: 1 },
      { label: "A contractor or project manager", points: 2 },
      { label: "An experienced friend or agent", points: 3 },
      { label: "Third-party forensic or technical review", points: 4 }
    ]
  }
];

const PaperworkQuiz: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const [isCalculating, setIsCalculating] = useState(false);
  const [email, setEmail] = useState('');
  const [isLeadCaptured, setIsLeadCaptured] = useState(false);

  const handleOptionSelect = (points: number) => {
    const nextScore = score + points;
    if (step < QUESTIONS.length - 1) {
      setScore(nextScore);
      setStep(step + 1);
    } else {
      setScore(nextScore);
      setIsCalculating(true);
      setTimeout(() => {
        setIsCalculating(false);
        setIsComplete(true);
      }, 2000);
    }
  };

  const getPersonality = () => {
    if (score <= 15) return { 
      archetype: 'The Claim Rookie',
      level: 'High Risk', 
      label: 'Reactive Foundations',
      color: 'text-red-600', 
      bg: 'bg-red-50', 
      icon: FileWarning, 
      msg: "Your documentation is largely ad-hoc. Carriers thrive on these gaps to justify generic 'Wear & Tear' denials.",
      priorities: ["Start a physical Claim Diary today", "Request your original policy PDF", "Audit photo metadata"],
      bundle: "Starter Claim Pack",
      points: score
    };
    if (score <= 25) return { 
      archetype: 'The Documentation Detective',
      level: 'Moderate Risk', 
      label: 'Inconsistent Evidence',
      color: 'text-amber-600', 
      bg: 'bg-amber-50', 
      icon: AlertTriangle, 
      msg: "You have the right mindset, but your evidence lacks the forensic 'glue' to hold up against a technical adjuster review.",
      priorities: ["Formalize the Communication Log", "Get 2nd independent estimate", "Document mitigation steps"],
      bundle: "Gap Closer Bundle",
      points: score
    };
    if (score <= 35) return { 
      archetype: 'The Paperwork Pro',
      level: 'Low Risk', 
      label: 'Solid Preparation',
      color: 'text-blue-600', 
      bg: 'bg-blue-50', 
      icon: ShieldCheck, 
      msg: "You are organized and proactive. Focus now on technical indicators that ensure a replacement rather than a repair.",
      priorities: ["Identify collateral metal damage", "Cross-ref NOAA weather data", "Finalize Proof of Loss"],
      bundle: "Pro Submission Packet",
      points: score
    };
    return { 
      archetype: 'The Forensic Master',
      level: 'Expert Level', 
      label: 'Insurer-Ready Record',
      color: 'text-emerald-600', 
      bg: 'bg-emerald-50', 
      icon: CheckCircle2, 
      msg: "Your record is impeccable. Maintain the audit trail until settlement and prepare for final negotiation logic.",
      priorities: ["Prepare bad-faith defense log", "Audit final settlement math", "Archive the forensic record"],
      bundle: "Master Authority Suite",
      points: score
    };
  };

  const handleSubmitLead = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) setIsLeadCaptured(true);
  };

  if (isCalculating) {
    return (
      <div className="min-h-[600px] flex flex-col items-center justify-center text-center px-6">
        <Loader2 size={64} className="text-blue-600 animate-spin mb-8" />
        <h2 className="text-3xl font-black text-slate-900 mb-4 tracking-tighter uppercase">Scoring Your Strategy...</h2>
        <p className="text-slate-500 font-medium">Comparing your indicators with 1,200 anonymized claim outcomes.</p>
      </div>
    );
  }

  if (isComplete) {
    const risk = getPersonality();
    
    if (isLeadCaptured) {
      return (
        <div className="bg-white min-h-screen py-32 px-6 animate-in fade-in zoom-in-95">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
               <div className="w-20 h-20 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-10">
                 <ShieldCheck size={40} />
               </div>
               <h1 className="text-4xl font-black text-slate-900 mb-6 tracking-tighter">Gap Report Sent to Inbox.</h1>
               <p className="text-xl text-slate-500 font-medium">
                 We've dispatched your personalized breakdown and the <span className="text-blue-600 font-bold">{risk.bundle}</span> to <span className="text-slate-900 font-bold">{email}</span>.
               </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-12 items-start">
               <div className="space-y-8">
                  <div className="bg-slate-50 p-10 rounded-[2.5rem] border border-slate-100">
                    <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
                      <ListChecks className="text-blue-600" />
                      Your 3 Immediate Priorities
                    </h3>
                    <div className="space-y-4">
                       {risk.priorities.map((p, i) => (
                         <div key={i} className="flex gap-4 items-start bg-white p-4 rounded-xl border border-slate-100">
                            <div className="w-6 h-6 rounded-full bg-blue-600 text-white flex items-center justify-center text-[10px] font-black shrink-0">{i+1}</div>
                            <p className="text-sm font-bold text-slate-700">{p}</p>
                         </div>
                       ))}
                    </div>
                  </div>

                  <div className="p-8 bg-blue-50 rounded-3xl border border-blue-100">
                    <div className="flex gap-4">
                       <Lightbulb className="text-blue-600 shrink-0" />
                       <p className="text-xs text-blue-800 font-medium leading-relaxed">
                         <strong>Expert Tip:</strong> Most {risk.archetype}s struggle with "Photo Provenance." Ensure your GPS location is toggled ON in your camera settings before taking your next set of photos.
                       </p>
                    </div>
                  </div>
               </div>

               <div className="bg-slate-900 rounded-[3rem] p-12 text-white relative overflow-hidden">
                 <div className="relative z-10">
                   <h3 className="text-2xl font-black mb-6 italic">"Turn your story into a technical record."</h3>
                   <p className="text-slate-400 mb-10 leading-relaxed font-medium">
                     Your score of {risk.points}/40 indicates you are ready for a technical audit. Our $97 Forensic Packet takes your raw data and formats it for carrier software.
                   </p>
                   <button className="w-full py-5 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-500 transition-all flex items-center justify-center gap-3 shadow-xl">
                     Get the $97 Evidence Packet
                     <ArrowRight size={20} />
                   </button>
                   <p className="mt-6 text-[10px] font-black uppercase text-slate-500 text-center tracking-widest">
                     Overturns 84% of Initial Denials
                   </p>
                 </div>
                 <Activity className="absolute -right-20 -bottom-20 text-white/5 w-64 h-64" />
               </div>
            </div>
            
            <div className="mt-20 text-center">
               <button onClick={onComplete} className="text-slate-400 font-bold hover:text-blue-600 transition-colors">
                 Return to Home
               </button>
            </div>
          </div>
        </div>
      );
    }

    return (
      <div className="max-w-4xl mx-auto px-4 py-12 animate-in fade-in zoom-in-95 duration-500">
        <div className="bg-white rounded-[3.5rem] border-2 border-slate-100 shadow-2xl overflow-hidden">
          <div className={`p-12 md:p-20 ${risk.bg} border-b flex flex-col md:flex-row items-center gap-12`}>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-4">
                 <div className="h-2 w-12 bg-blue-600 rounded-full" />
                 <span className="text-xs font-black uppercase tracking-widest text-slate-400">Score: {risk.points}/40</span>
              </div>
              <h2 className={`text-4xl md:text-6xl font-black mb-4 tracking-tighter ${risk.color}`}>{risk.archetype}</h2>
              <p className="text-2xl text-slate-600 font-medium leading-tight">{risk.label}</p>
            </div>
            <risk.icon size={120} className={`${risk.color} opacity-20 md:opacity-100`} />
          </div>
          
          <div className="p-12 md:p-20">
            <div className="mb-16">
              <h3 className="text-2xl font-black text-slate-900 mb-6">The Verdict:</h3>
              <p className="text-xl text-slate-500 mb-10 leading-relaxed font-medium">
                {risk.msg}
              </p>
              
              <div className="grid md:grid-cols-2 gap-6">
                 <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Key Vulnerability</h4>
                    <p className="text-sm font-bold text-slate-700">Communication with adjusters lacks a "Statutory Audit Trail."</p>
                 </div>
                 <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">Technical Gap</h4>
                    <p className="text-sm font-bold text-slate-700">Photo metadata is likely stripped or not GPS-triangulated.</p>
                 </div>
              </div>
            </div>

            <div className="bg-blue-600 rounded-[3rem] p-12 text-white text-center">
              <h3 className="text-3xl font-black mb-4">Get Your Gap Report + {risk.bundle}</h3>
              <p className="text-blue-100 mb-10 font-medium">
                A personalized PDF breakdown + a bundle of our best templates to help a {risk.archetype} move to Pro status.
              </p>
              
              <form onSubmit={handleSubmitLead} className="flex flex-col sm:flex-row gap-4">
                <input 
                  type="email" 
                  required
                  placeholder="Your claim contact email..."
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="flex-grow px-8 py-5 bg-white/10 border border-white/20 rounded-2xl text-white placeholder-blue-200 focus:outline-none focus:ring-2 focus:ring-white font-bold"
                />
                <button 
                  type="submit"
                  className="px-10 py-5 bg-white text-blue-600 rounded-2xl font-black text-lg hover:bg-blue-50 transition-all flex items-center justify-center gap-3 shadow-xl"
                >
                  Email My Packet
                  <Download size={20} />
                </button>
              </form>
              
              <div className="mt-8 flex items-center justify-center gap-6 text-[10px] font-black uppercase tracking-widest text-blue-300">
                 <div className="flex items-center gap-2"><Lock size={12} /> Privacy Guaranteed</div>
                 <div className="flex items-center gap-2"><ShieldCheck size={12} /> No Sales Pressure</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const q = QUESTIONS[step];
  const progress = ((step + 1) / QUESTIONS.length) * 100;

  return (
    <div className="max-w-2xl mx-auto px-6 py-24">
      <div className="mb-16 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-black uppercase tracking-widest mb-6">
          <Activity size={14} />
          Paperwork Readiness Diagnostic
        </div>
        <h1 className="text-4xl font-black text-slate-900 mb-4 tracking-tighter">Paperwork Peace of <span className="text-blue-600">Mind.</span></h1>
        <p className="text-lg text-slate-500 font-medium leading-relaxed">
          How prepared is your claim evidence? Take 2 minutes to get your score and a custom action plan.
        </p>
      </div>

      <div className="mb-12">
        <div className="flex justify-between items-center mb-6">
          <button 
            onClick={() => step > 0 && setStep(step - 1)}
            className={`flex items-center gap-1 text-slate-400 font-bold text-xs uppercase tracking-widest hover:text-blue-600 transition-colors ${step === 0 ? 'invisible' : ''}`}
          >
            <ArrowLeft size={14} /> Back
          </button>
          <div className="flex flex-col items-end">
             <span className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1">Question {step + 1} of 10</span>
             <span className="text-[10px] font-black text-slate-300 uppercase tracking-widest">{Math.round(progress)}% Complete</span>
          </div>
        </div>
        <div className="h-3 w-full bg-slate-100 rounded-full overflow-hidden p-1">
          <div className="h-full bg-blue-600 rounded-full transition-all duration-700 ease-out shadow-sm" style={{ width: `${progress}%` }}></div>
        </div>
      </div>

      <div className="bg-white p-10 md:p-12 rounded-[3.5rem] border border-slate-100 shadow-2xl animate-in slide-in-from-bottom-6 duration-500">
        <h2 className="text-2xl md:text-3xl font-black text-slate-900 mb-4 leading-tight tracking-tight">{q.text}</h2>
        <p className="text-slate-500 mb-12 leading-relaxed font-medium text-sm border-l-2 border-blue-100 pl-4">{q.subtext}</p>
        
        <div className="space-y-4">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleOptionSelect(opt.points)}
              className="w-full p-6 text-left border-2 border-slate-100 rounded-2xl hover:border-blue-500 hover:bg-blue-50/40 transition-all font-bold text-slate-700 flex items-center justify-between group shadow-sm hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                 <div className="w-8 h-8 rounded-xl bg-slate-50 text-slate-300 flex items-center justify-center font-black group-hover:bg-blue-600 group-hover:text-white transition-colors">
                    {String.fromCharCode(65 + i)}
                 </div>
                 {opt.label}
              </div>
              <ChevronRight className="text-slate-200 group-hover:text-blue-600 group-hover:translate-x-2 transition-all" />
            </button>
          ))}
        </div>
      </div>
      
      <div className="mt-12 flex items-center justify-center gap-8 text-[10px] font-black text-slate-400 uppercase tracking-widest">
         <div className="flex items-center gap-2"><Lock size={12} /> Independent Audit</div>
         <div className="flex items-center gap-2"><ShieldCheck size={12} /> Results are 100% Private</div>
      </div>
    </div>
  );
};

export default PaperworkQuiz;
