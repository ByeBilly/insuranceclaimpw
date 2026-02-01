
import React from 'react';
import { Terminal, Database, ShieldCheck, FileText, Zap, Search, Layers, ClipboardCheck, ArrowRight, Activity, Target, ShieldAlert, Scale, Gavel, FileWarning, ExternalLink, Cpu, Briefcase, Heart, DollarSign, MessageCircleWarning, UserCheck, Star, Palette, BookOpen, Share2, ClipboardList, TrendingUp, Filter, Rocket, GitBranch } from 'lucide-react';
import { View } from '../types';

interface StrategicBlueprintProps {
  onSelectView: (view: View) => void;
}

const StrategicBlueprint: React.FC<StrategicBlueprintProps> = ({ onSelectView }) => {
  const sections = [
    {
      title: "Core Positioning",
      icon: Target,
      items: [
        "Positioning: Technical evidence provenance for policyholders.",
        "Transformation: From Confused Victim to Data-Empowered Owner.",
        "Narrative: Moving the 'Burden of Proof' through forensic accuracy."
      ]
    },
    {
      title: "The 48h Sprint",
      icon: Zap,
      items: [
        "Deliverable: forensic Evidence Packet (PDF).",
        "Boundaries: No negotiation, no legal advice, no representation.",
        "SLA: Guaranteed 48-hour technical turnaround."
      ]
    },
    {
      title: "Automation (Gemini)",
      icon: Database,
      items: [
        "Visual Reasoning: Auto-detection of Xactimate indicators.",
        "Metadata Logic: Automated EXIF/GPS cross-verification.",
        "Prompt Engine: Technical caption generation for photo logs."
      ]
    },
    {
      title: "Risk & Compliance",
      icon: ShieldAlert,
      items: [
        "Standard: Not a Law Firm, Not a Public Adjuster.",
        "Guardrails: Mandatory refusal of negotiation services.",
        "Scope: Document preparation and data organization only."
      ]
    }
  ];

  const deepDives = [
    {
      view: View.DecisionTree,
      title: "Decision Tree",
      desc: "Logic flows for difficult claim cases.",
      icon: GitBranch,
      color: "bg-rose-600"
    },
    {
      view: View.SprintLanding,
      title: "Conversion Page",
      desc: "High-converting $97 sprint landing design.",
      icon: Rocket,
      color: "bg-blue-600"
    },
    {
      view: View.PacketArchitecture,
      title: "Packet Architecture",
      desc: "Standardized carrier-friendly PDF blueprint.",
      icon: FileText,
      color: "bg-blue-600"
    },
    {
      view: View.PremiumThresholds,
      title: "Trigger Logic",
      desc: "When to offer Premium Forensic Review.",
      icon: Filter,
      color: "bg-yellow-700"
    },
    {
      view: View.QualityControl,
      title: "Quality Audit",
      desc: "Internal checklist for packet delivery.",
      icon: ClipboardList,
      color: "bg-emerald-600"
    },
    {
      view: View.MarketPositioning,
      title: "Market Strategy",
      desc: "Competitive positioning vs 'Help' sites.",
      icon: TrendingUp,
      color: "bg-slate-900"
    },
    {
      view: View.PacketDesignSystem,
      title: "Design System",
      desc: "Visual hierarchy and credibility cues.",
      icon: Palette,
      color: "bg-slate-800"
    },
    {
      view: View.MarketingMoat,
      title: "Marketing Moat",
      desc: "20 Article Outlines & Risk Logic.",
      icon: Share2,
      color: "bg-indigo-600"
    },
    {
      view: View.DamageNarratives,
      title: "Damage Narratives",
      desc: "10 carrier-friendly technical templates.",
      icon: BookOpen,
      color: "bg-indigo-700"
    },
    {
      view: View.ForensicProtocol,
      title: "Atmospheric Protocol",
      desc: "Step-by-step storm event verification.",
      icon: Activity,
      color: "bg-slate-900"
    },
    {
      view: View.AnalysisPrompt,
      title: "Gemini AI Logic",
      desc: "Technical visual reasoning prompts.",
      icon: Cpu,
      color: "bg-indigo-600"
    },
    {
      view: View.FulfillmentSOP,
      title: "Validation SOP",
      desc: "48-Hour Evidence Sprint workflow.",
      icon: Briefcase,
      color: "bg-slate-700"
    },
    {
      view: View.PainPoints,
      title: "Emotional Logic",
      desc: "20 categorized ethical pain statements.",
      icon: Heart,
      color: "bg-rose-600"
    },
    {
      view: View.LegalDisclaimers,
      title: "Compliance Hub",
      desc: "Terms, FAQ, and Scope definitions.",
      icon: Gavel,
      color: "bg-emerald-700"
    },
    {
      view: View.PricingAnalysis,
      title: "Price Strategy",
      desc: "$97 Validation vs. High-Anchor scaling.",
      icon: DollarSign,
      color: "bg-amber-600"
    },
    {
      view: View.ObjectionsMasterlist,
      title: "Objection Master",
      desc: "Top 25 objections & conversion rebuttals.",
      icon: MessageCircleWarning,
      color: "bg-purple-600"
    },
    {
      view: View.AdjusterPerspective,
      title: "Adjuster's View",
      desc: "Inside the reviewer's cognitive manual.",
      icon: UserCheck,
      color: "bg-cyan-700"
    },
    {
      view: View.PremiumTier,
      title: "Premium Tier",
      desc: "$297+ Post-validation scaling design.",
      icon: Star,
      color: "bg-yellow-600"
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center gap-4 mb-12">
          <div className="bg-slate-900 p-3 rounded-2xl">
            <Terminal className="text-white w-8 h-8" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-slate-900">System Architecture <span className="text-blue-600">v1.9</span></h1>
            <p className="text-slate-500 font-bold uppercase tracking-widest text-xs mt-1">Operational Manual & Strategic Moat</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {sections.map((section, idx) => (
            <div key={idx} className="bg-white p-8 rounded-[2.5rem] border border-slate-200 shadow-sm hover:border-blue-500 transition-all">
              <div className="flex items-center gap-3 mb-6">
                <div className="bg-blue-50 text-blue-600 p-2 rounded-xl">
                  <section.icon size={24} />
                </div>
                <h3 className="text-xl font-black text-slate-900">{section.title}</h3>
              </div>
              <ul className="space-y-4">
                {section.items.map((item, i) => (
                  <li key={i} className="flex gap-3 text-sm text-slate-600 font-medium">
                    <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="col-span-full mb-2">
            <h2 className="text-2xl font-black text-slate-900">Technical Deep Dives</h2>
          </div>
          {deepDives.map((dd, idx) => (
            <button 
              key={idx}
              onClick={() => onSelectView(dd.view)}
              className={`${dd.color} p-6 rounded-[2rem] text-white text-left group hover:scale-[1.03] transition-all shadow-xl shadow-slate-200/50 flex flex-col justify-between aspect-square`}
            >
              <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center mb-4">
                <dd.icon size={24} />
              </div>
              <div>
                <h3 className="text-xl font-black mb-1 leading-tight">{dd.title}</h3>
                <p className="text-white/70 text-[10px] font-medium leading-relaxed mb-4">{dd.desc}</p>
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  Review <ArrowRight size={14} />
                </div>
              </div>
            </button>
          ))}
        </div>

        <div className="bg-slate-900 rounded-[3rem] p-12 text-white overflow-hidden relative">
          <div className="relative z-10">
            <h2 className="text-3xl font-black mb-8">Long-Term Defensibility</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                <h4 className="text-blue-400 font-bold mb-2">Data Advantage</h4>
                <p className="text-xs text-slate-400 leading-relaxed">Aggregated proprietary data on carrier denial patterns vs. atmospheric station readings.</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                <h4 className="text-blue-400 font-bold mb-2">B2B Expansion</h4>
                <p className="text-xs text-slate-400 leading-relaxed">Scaling into roofer-specific field apps for high-provenance onsite documentation.</p>
              </div>
              <div className="bg-slate-800/50 p-6 rounded-2xl border border-slate-700">
                <h4 className="text-blue-400 font-bold mb-2">Forensic IP</h4>
                <p className="text-xs text-slate-400 leading-relaxed">Building the standard for "Evidentiary Provenance" in insurance settlement software.</p>
              </div>
            </div>
          </div>
          <div className="absolute -right-20 -bottom-20 opacity-10">
            <Activity size={500} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default StrategicBlueprint;
