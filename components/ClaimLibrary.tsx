
import React, { useState, useRef, useEffect } from 'react';
import { 
  Library, BookOpen, FileText, MessageCircle, CheckCircle2, 
  ArrowRight, CloudRain, Flame, ShieldAlert, Package, 
  History, Info, Search, ListChecks, Download, ExternalLink,
  ChevronRight, Sparkles, Mail, PenTool, Scale, Droplets,
  Wind, Construction, UserCheck, HelpCircle, ShieldCheck,
  ChevronDown, Bell, MessageSquare, MapPin
} from 'lucide-react';

type PerilID = 'storm' | 'water' | 'fire' | 'theft' | 'other' | null;

interface Resource {
  title: string;
  type: 'Guide' | 'Template' | 'Story';
  desc: string;
}

interface PerilPack {
  name: string;
  subheadline: string;
  description: string;
  tier: 1 | 2 | 3; // 1: Deep, 2: Good, 3: Roadmap
  resources: Resource[];
  icon: any;
  color: string;
  accent: string;
}

const PERIL_PACKS: Record<Exclude<PerilID, null>, PerilPack> = {
  storm: {
    name: "Storm & Weather Damage",
    subheadline: "Force a 'Replace' Decision with Data.",
    description: "Storm claims rely on 'Atmospheric Provenance.' Success is found when your specific damage is aligned perfectly with NOAA-verified weather events.",
    tier: 1,
    icon: CloudRain,
    color: "text-indigo-600",
    accent: "bg-indigo-50",
    resources: [
      { title: "Forensic Photo Protocol: Storm Edition", type: "Guide", desc: "How to document soft-metal collateral damage that adjusters often ignore." },
      { title: "NOAA Station Triangulation Spreadsheet", type: "Template", desc: "Match your Date of Loss to the nearest official weather station data." },
      { title: "Sarah's $42k Approval Story", type: "Story", desc: "How one metadata photo overturned a 'Wear & Tear' denial." }
    ]
  },
  water: {
    name: "Water Damage & Leaks",
    subheadline: "Proving Sudden Loss over Seepage.",
    description: "The 'Mitigation Mandate' is the key. You must prove you stopped the damage from spreading while documenting the sudden nature of the breach.",
    tier: 1,
    icon: Droplets,
    color: "text-cyan-600",
    accent: "bg-cyan-50",
    resources: [
      { title: "The Mitigation Mandate: Proving No Negligence", type: "Guide", desc: "The steps required by your policy to preserve the scene." },
      { title: "Water Extraction & Drying Logbook", type: "Template", desc: "Standardized log for professional or DIY drying efforts." },
      { title: "The Burst Pipe Settlement Blueprint", type: "Story", desc: "How a documented drying log forced a full kitchen replacement." }
    ]
  },
  fire: {
    name: "Fire & Smoke Damage",
    subheadline: "Rebuilding Value Room-by-Room.",
    description: "Fire claims are battles of inventory. We help you document the unseen (smoke/soot) and the lost (contents) with forensic accuracy.",
    tier: 2,
    icon: Flame,
    color: "text-orange-600",
    accent: "bg-orange-50",
    resources: [
      { title: "The Smoke & Soot Forensic Audit", type: "Guide", desc: "Identifying chemical residue and smoke paths in unaffected rooms." },
      { title: "Room-by-Room Contents Master Sheet", type: "Template", desc: "Rebuild your inventory with replacement cost logic." }
    ]
  },
  theft: {
    name: "Theft & Vandalism",
    subheadline: "Establishing Provenance of Assets.",
    description: "The primary burden in theft claims is proving the asset existed and its current value. We bridge the gap when receipts are missing.",
    tier: 2,
    icon: Package,
    color: "text-slate-600",
    accent: "bg-slate-50",
    resources: [
      { title: "Provenance Without Receipts: The Inventory Hack", type: "Guide", desc: "Using photos and metadata to prove ownership." },
      { title: "Police Report Integration Worksheet", type: "Template", desc: "Aligning your inventory with official criminal records." }
    ]
  },
  other: {
    name: "Specialized Claims",
    subheadline: "Mold, Liability, and Tree Falls.",
    description: "Every claim follows the same forensic principles: Documentation, Mitigation, and Provenance. Start with the universal tools while we build your deep pack.",
    tier: 3,
    icon: HelpCircle,
    color: "text-emerald-600",
    accent: "bg-emerald-50",
    resources: []
  }
};

const ClaimLibrary: React.FC<{ onNavigateToQuiz: () => void; onSelectGuide: (id: string) => void }> = ({ onNavigateToQuiz, onSelectGuide }) => {
  const [activePeril, setActivePeril] = useState<PerilID>(null);
  const [showOtherMenu, setShowOtherMenu] = useState(false);
  const resourceRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (activePeril && resourceRef.current) {
      resourceRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [activePeril]);

  const universalTools = [
    { title: "Insurance Claim Photo Log", desc: "The standard layout adjusters need for verification.", icon: Search },
    { title: "Adjuster Conversation Tracker", desc: "Log every word the carrier says to you.", icon: MessageSquare },
    { title: "Blank Proof of Loss Form", desc: "Instructions on filling the mandatory final form.", icon: FileText },
    { title: "Master Claim Timeline", desc: "Keep your story and their deadlines aligned.", icon: ListChecks }
  ];

  const otherPerils = ["Mold Damage", "Liability (Injury on Property)", "Tree Fall / Structural Collapse", "Vehicle Impact", "Sinkhole / Subsidence", "Other (Unlisted)"];

  return (
    <div className="bg-[#FDFCF8] min-h-screen pb-32">
      {/* Editorial Hero */}
      <section className="pt-32 pb-16 px-6 text-center">
        <div className="max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[#3A7CA5] text-[10px] font-black uppercase tracking-widest mb-10 shadow-sm">
            <Library size={14} />
            The Policyholder's Repository
          </div>
          <h1 className="text-5xl md:text-8xl font-serif font-black text-[#0F2C4D] mb-10 tracking-tighter leading-[0.9]">
            Find Your Claim <br/> Paperwork Path.
          </h1>
          <p className="text-xl md:text-2xl text-slate-500 font-serif italic mb-12 leading-relaxed max-w-2xl mx-auto">
            "Get the exact templates, guides, and real‑life stories for your situation—whether it's storm damage, water leaks, fire, theft, or something else."
          </p>
        </div>
      </section>

      {/* Universal Tools Shelf */}
      <section className="max-w-7xl mx-auto px-6 mb-32">
        <div className="bg-[#E8F2EE] rounded-[3rem] p-10 md:p-16 border border-[#D1E5DE]">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-8">
            <div className="max-w-xl">
              <span className="text-[10px] font-black text-emerald-700 uppercase tracking-[0.3em] mb-4 block">Section 01 // Mandatory</span>
              <h2 className="text-3xl md:text-4xl font-serif font-black text-[#0F2C4D]">Essential Tools for Any Claim</h2>
              <p className="text-slate-600 font-medium mt-4">These templates work for every claim type. Download and start documenting now.</p>
            </div>
          </div>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {universalTools.map((tool, i) => (
              <div key={i} className="bg-white p-8 rounded-[2.5rem] border border-slate-100 hover:shadow-xl transition-all group">
                <div className="w-12 h-12 bg-emerald-50 text-emerald-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <tool.icon size={24} />
                </div>
                <h3 className="text-lg font-bold text-[#0F2C4D] mb-4 leading-tight">{tool.title}</h3>
                <button className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-[#3A7CA5] hover:text-[#0F2C4D] transition-colors">
                  Download (Free) <Download size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Claim Type Gateway */}
      <section className="max-w-7xl mx-auto px-6 mb-24">
        <div className="text-center mb-16">
          <span className="text-[10px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 block">Section 02 // Tailored</span>
          <h2 className="text-4xl font-serif font-black text-[#0F2C4D]">Choose Your Claim Type</h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {(Object.keys(PERIL_PACKS) as PerilID[]).map((p) => {
            if (p === 'other') return null;
            const peril = PERIL_PACKS[p!];
            const Icon = peril.icon;
            const isActive = activePeril === p;
            
            return (
              <button
                key={p}
                onClick={() => setActivePeril(p)}
                className={`p-8 rounded-[2.5rem] border transition-all text-center flex flex-col items-center group relative ${
                  isActive 
                  ? 'bg-[#0F2C4D] border-[#0F2C4D] text-white shadow-2xl scale-[1.02]' 
                  : 'bg-white border-slate-100 hover:border-[#3A7CA5] hover:shadow-xl'
                }`}
              >
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                  isActive ? 'bg-white/10 text-white' : peril.accent + ' ' + peril.color
                }`}>
                  <Icon size={24} />
                </div>
                <h3 className="text-xs font-black uppercase tracking-widest leading-tight mb-2">
                  {peril.name.split(' & ')[0]}
                </h3>
                <span className={`text-[10px] font-bold ${isActive ? 'text-blue-300' : 'text-slate-400'}`}>
                  {peril.tier === 1 ? 'Most Resources' : 'Good Resources'}
                </span>
                {isActive && <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 w-6 h-6 bg-[#0F2C4D] rotate-45" />}
              </button>
            );
          })}
          
          <div className="relative">
            <button
              onClick={() => { setActivePeril('other'); setShowOtherMenu(!showOtherMenu); }}
              className={`w-full p-8 rounded-[2.5rem] border transition-all text-center flex flex-col items-center group ${
                activePeril === 'other' 
                ? 'bg-[#0F2C4D] border-[#0F2C4D] text-white shadow-2xl' 
                : 'bg-white border-slate-100 hover:border-[#3A7CA5] hover:shadow-xl'
              }`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 ${
                activePeril === 'other' ? 'bg-white/10 text-white' : 'bg-slate-50 text-slate-400'
              }`}>
                <HelpCircle size={24} />
              </div>
              <h3 className="text-xs font-black uppercase tracking-widest leading-tight mb-2">Other Peril</h3>
              <ChevronDown size={16} className={`transition-transform ${showOtherMenu ? 'rotate-180' : ''}`} />
            </button>
            
            {showOtherMenu && (
              <div className="absolute top-full left-0 right-0 mt-4 bg-white border border-slate-200 rounded-[2rem] shadow-2xl z-50 p-4 animate-in fade-in slide-in-from-top-2">
                {otherPerils.map((op, idx) => (
                  <button 
                    key={idx}
                    onClick={() => { setShowOtherMenu(false); setActivePeril('other'); }}
                    className="w-full text-left p-4 hover:bg-slate-50 rounded-xl text-sm font-bold text-slate-600 hover:text-[#3A7CA5] transition-colors flex justify-between items-center"
                  >
                    {op} <ArrowRight size={14} className="opacity-0 group-hover:opacity-100" />
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Dynamic Resource Panel */}
      {activePeril && (
        <section ref={resourceRef} className="max-w-6xl mx-auto px-6 pt-12 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="bg-white rounded-[4rem] border border-slate-100 shadow-2xl overflow-hidden">
            <div className="grid lg:grid-cols-12">
              {/* Left Column: Context */}
              <div className="lg:col-span-5 p-12 md:p-16 bg-slate-50 border-r border-slate-100">
                <div className={`w-20 h-20 rounded-[2rem] flex items-center justify-center mb-10 ${PERIL_PACKS[activePeril].accent} ${PERIL_PACKS[activePeril].color}`}>
                  {React.createElement(PERIL_PACKS[activePeril].icon, { size: 36 })}
                </div>
                <h2 className="text-4xl md:text-5xl font-serif font-black text-[#0F2C4D] leading-tight mb-6">
                  {PERIL_PACKS[activePeril].name}
                </h2>
                <p className="text-xl text-slate-500 font-serif italic mb-10 leading-relaxed">
                  {PERIL_PACKS[activePeril].subheadline}
                </p>
                <div className="p-8 bg-white rounded-3xl border border-slate-200 shadow-sm">
                  <p className="text-sm font-medium text-slate-600 leading-relaxed">
                    {PERIL_PACKS[activePeril].description}
                  </p>
                </div>

                <button 
                  onClick={onNavigateToQuiz}
                  className="mt-12 w-full py-6 bg-[#0F2C4D] text-white rounded-2xl font-black text-sm uppercase tracking-widest flex items-center justify-center gap-3 hover:bg-[#3A7CA5] transition-all"
                >
                  Start Claim Quiz <ArrowRight size={18} />
                </button>
              </div>

              {/* Right Column: Resources */}
              <div className="lg:col-span-7 p-12 md:p-16">
                {PERIL_PACKS[activePeril].tier === 3 ? (
                  /* Roadmap Module */
                  <div className="space-y-12">
                    <div>
                      <h3 className="text-xl font-black text-[#0F2C4D] uppercase tracking-widest mb-8 flex items-center gap-3">
                        <UserCheck className="text-emerald-500" /> Available for Everyone
                      </h3>
                      <div className="grid gap-4">
                        {universalTools.slice(0, 2).map((t, i) => (
                          <div key={i} className="flex items-center justify-between p-6 bg-slate-50 rounded-2xl border border-slate-100">
                            <span className="font-bold text-slate-700">{t.title}</span>
                            <button className="text-[10px] font-black text-[#3A7CA5] uppercase tracking-widest flex items-center gap-2">
                              Download <Download size={12} />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="bg-[#EBF5FF] rounded-[2.5rem] p-10 relative overflow-hidden">
                      <div className="absolute top-0 right-0 p-8 opacity-10">
                        <Construction size={120} className="text-[#3A7CA5]" />
                      </div>
                      <div className="relative z-10">
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-blue-100 text-[#3A7CA5] text-[10px] font-black uppercase tracking-widest mb-6">
                          <Bell size={12} /> Roadmap
                        </div>
                        <h3 className="text-2xl font-serif font-black text-[#0F2C4D] mb-4">Deep Resources Coming Soon</h3>
                        <p className="text-slate-600 font-medium mb-8">
                          We’re actively building detailed templates and guides for {PERIL_PACKS[activePeril].name}.
                        </p>
                        <div className="flex flex-wrap gap-4">
                          <button className="px-8 py-4 bg-[#0F2C4D] text-white rounded-xl font-black text-xs uppercase tracking-widest hover:bg-[#3A7CA5] transition-all">
                            Get Notified
                          </button>
                          <button className="px-8 py-4 bg-white text-[#3A7CA5] border border-blue-200 rounded-xl font-black text-xs uppercase tracking-widest hover:bg-blue-50 transition-all flex items-center gap-2">
                            Suggest a Resource <PenTool size={14} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Standard Resource Suite */
                  <div className="space-y-12">
                    <div className="grid gap-6">
                      <h3 className="text-xs font-black text-slate-400 uppercase tracking-[0.3em] border-b border-slate-100 pb-4">Guides & Stories</h3>
                      {PERIL_PACKS[activePeril].resources.map((res, i) => (
                        <div key={i} className="flex gap-6 items-start group cursor-pointer hover:translate-x-2 transition-transform">
                          <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center shrink-0 text-[#3A7CA5] border border-slate-100 group-hover:bg-white group-hover:shadow-lg transition-all">
                            {res.type === 'Guide' ? <BookOpen size={20} /> : res.type === 'Template' ? <Download size={20} /> : <MessageCircle size={20} />}
                          </div>
                          <div>
                            <div className="flex items-center gap-3 mb-1">
                              <span className="text-[9px] font-black uppercase tracking-widest text-[#3A7CA5]">{res.type}</span>
                              <span className="w-1 h-1 rounded-full bg-slate-200" />
                              <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">Free</span>
                            </div>
                            <h4 className="text-lg font-bold text-[#0F2C4D] group-hover:text-[#3A7CA5] transition-colors">{res.title}</h4>
                            <p className="text-sm text-slate-500 font-medium leading-relaxed">{res.desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <div className="p-10 bg-slate-900 rounded-[2.5rem] text-white relative overflow-hidden group">
                      <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                        <Sparkles size={100} className="text-white" />
                      </div>
                      <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em] mb-4 block">Recommended upgrade</span>
                      <h3 className="text-2xl font-serif font-black mb-4">The Premium Forensic Evidence Packet</h3>
                      <p className="text-slate-400 text-sm font-medium mb-8 leading-relaxed">
                        We pull your NOAA station data and audit your photo metadata for you. Delivered in 48 hours.
                      </p>
                      <button className="flex items-center gap-2 text-blue-400 font-black text-xs uppercase tracking-[0.2em] hover:text-white transition-colors">
                        View the $97 Evidence Pack <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Guidance for the Uncertain */}
      <section className="py-32 px-6">
        <div className="max-w-3xl mx-auto bg-white rounded-[3rem] border border-slate-200 p-12 text-center shadow-sm">
          <div className="w-16 h-16 bg-blue-50 text-[#3A7CA5] rounded-2xl flex items-center justify-center mx-auto mb-8">
            <HelpCircle size={32} />
          </div>
          <h3 className="text-3xl font-serif font-black text-[#0F2C4D] mb-6">Not sure where your claim fits?</h3>
          <p className="text-slate-500 font-medium mb-10 leading-relaxed">
            Every home is different. If you don't see your specific situation, we recommend starting with our diagnostic quiz to identify your primary risk factors.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <button onClick={onNavigateToQuiz} className="px-10 py-5 bg-[#0F2C4D] text-white rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-[#3A7CA5] transition-all">
              Take Readiness Quiz
            </button>
            <button className="px-10 py-5 bg-white text-slate-500 border border-slate-200 rounded-2xl font-black text-sm uppercase tracking-widest hover:border-[#0F2C4D] hover:text-[#0F2C4D] transition-all">
              Contact a Librarian
            </button>
          </div>
        </div>
      </section>

      {/* Trust Footer */}
      <section className="max-w-4xl mx-auto px-6 text-center pt-20 border-t border-slate-100">
        <p className="text-xs text-slate-400 font-black uppercase tracking-[0.3em] mb-4">Our Commitment</p>
        <p className="text-lg text-slate-500 font-serif italic leading-relaxed">
          "Our mission: To provide clear, trustworthy paperwork tools for every home insurance claim. We're building this library guided by real stories and real needs."
        </p>
      </section>
    </div>
  );
};

export default ClaimLibrary;
