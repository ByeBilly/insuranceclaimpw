
import React from 'react';
import { Share2, FileText, Search, Activity, Target, ShieldCheck, AlertTriangle, FileWarning, ArrowRight, Zap, BookOpen } from 'lucide-react';

const MarketingMoat: React.FC = () => {
  const articles = [
    {
      kw: "Denial Reversal Blueprint",
      intent: "Commercial / Informational",
      structure: "Intro > The Forensic Standard > Photo Provenance > Atmospheric Cross-Ref > Call to Action",
      points: ["Why standard iPhone photos cause denials", "Damage vs. Forensic Evidence", "Using EXIF metadata"],
      links: ["Forensic Protocol", "Evidence Sprint"]
    },
    {
      kw: "Xactimate Underpayment Trap",
      intent: "Frustration / Educational",
      structure: "Adjuster Playbook > Software Bias > Technical Counter-Proof > Indicator Mapping",
      points: ["Inside carrier calculation software", "Forcing 'Replace' codes", "Invisible indicators"],
      links: ["Adjuster Perspective", "Damage Narratives"]
    },
    {
      kw: "Hail Spatter vs Wear and Tear",
      intent: "Technical / Comparative",
      structure: "Defining Wear & Tear > Forensic Indicators > Soft Metal Audit > Velocity Mapping",
      points: ["Kinetic energy signatures", "NOAA station triangulation", "Granule loss truth"],
      links: ["Atmospheric Protocol", "Indicator Analysis"]
    },
    {
      kw: "State Farm Claim Denied 2024",
      intent: "High Intent / Localized",
      structure: "Current Trends > Specific Policy Clauses > Documentation Gap > The Solution",
      points: ["Carrier-specific software preferences", "Adjuster training tactics", "5 critical evidentiary gaps"],
      links: ["Risk Audit", "Packet Architecture"]
    },
    {
      kw: "Bad Faith Evidence Trail",
      intent: "Legal / Accountability",
      structure: "Statutory Timelines > Duty of Good Faith > Documenting Delay > Forensic Records",
      points: ["Building indisputable timelines", "Metadata in courtroom settings", "Duties After Loss"],
      links: ["Legal Disclaimers", "Compliance Hub"]
    },
    {
      kw: "Hurricane Wind vs Surge Proof",
      intent: "Disaster Recovery / High Intent",
      structure: "The Water/Wind Conflict > Forensic Split > Structural Indicators > Atmospheric Log",
      points: ["Mapping directional wind forces", "Tidal surge timestamps", "Engineering logic"],
      links: ["Forensic Protocol", "Strategic Blueprint"]
    },
    {
      kw: "Interior Leak Source Verification",
      intent: "Informational / Problem Solving",
      structure: "Visible Stains > Moisture Mapping > Exterior Correlation > Proof of Origin",
      points: ["Thermal imaging documentation", "Proving a storm-created opening", "Saturation logs"],
      links: ["Damage Narratives", "Diagnostic"]
    },
    {
      kw: "The Metadata Moat: EXIF Data Wins",
      intent: "Technical Authority",
      structure: "What is EXIF? > Why Adjusters Use It > Fraud vs. Provenance > Verification Steps",
      points: ["GPS triangulation", "Cryptographic timestamps", "Carrier fraud detection software"],
      links: ["Packet Architecture", "Packet Design System"]
    },
    {
      kw: "Soft Metal Hail Audit Guide",
      intent: "Technical / Educational",
      structure: "Collateral Indicators > HVAC Fin Audit > Downspout Dents > Adjuster Proof",
      points: ["Measuring indentation depth", "Spatter pattern directionality", "Correlating to shingles"],
      links: ["Indicator Analysis", "Adjuster's View"]
    },
    {
      kw: "Adjuster Rebuttal Scripts 2025",
      intent: "High Intent / Tactical",
      structure: "The Denial Call > Identifying Objections > Fact-Based Response > Closing Gaps",
      points: ["Handling 'Wear and Tear' objections", "Neutral tone mastery", "Demanding technical evidence"],
      links: ["Objection Master", "Pain Points"]
    },
    {
      kw: "Xactimate Line Item Discrepancies",
      intent: "Technical / B2B",
      structure: "Standardized Pricing > Under-scoping Tactics > Material Grade Proof > O&P Recovery",
      points: ["Proving high-grade materials", "Waste factor calculations", "Code upgrade requirements"],
      links: ["Premium Tier", "Pricing Analysis"]
    },
    {
      kw: "Post-Loss Mitigation Checklist",
      intent: "Duty Compliance / Informational",
      structure: "Duty to Protect > Emergency Repairs > Tarping Documentation > Invoice Integrity",
      points: ["Preventing secondary damage claims", "Documenting temp repairs", "MIT logs"],
      links: ["Fulfillment SOP", "Forensic Protocol"]
    },
    {
      kw: "Forensic Engineer Review: When?",
      intent: "High-Value / Decision Making",
      structure: "Engineer vs Adjuster > High-Stake Claims > Technical Reports > Overturning Denials",
      points: ["Structural integrity vs appearance", "Latent fracture detection", "Foundation issues"],
      links: ["Premium Tier", "Forensic Protocol"]
    },
    {
      kw: "Proving Sudden Loss vs Seepage",
      intent: "Technical / Insurance Logic",
      structure: "The Seepage Clause > Sudden Breach Evidence > Atmospheric Proof > Expert Logic",
      points: ["Documenting the storm breach", "Timeline of intrusion", "Secondary damage speed"],
      links: ["Damage Narratives", "Forensic Protocol"]
    },
    {
      kw: "Roof Age vs Storm Damage Facts",
      intent: "Myth Busting / Informational",
      structure: "Policy Limits > Actual Cash Value > Replacement Cost > Forensic Life Spans",
      points: ["Impact on old shingles", "The 'Brittle Test' reality", "Functional loss vs aesthetics"],
      links: ["Adjuster Perspective", "Objections Masterlist"]
    },
    {
      kw: "Secondary Loss: Beyond Structure",
      intent: "Contents / Commercial",
      structure: "Contents Inventory > Business Interruption > Proof of Loss > Depreciation Audits",
      points: ["Documenting loss of use", "Inventory provenance", "Asset age verification"],
      links: ["Packet Architecture", "Marketing Moat"]
    },
    {
      kw: "Commercial ISR Claim Complexities",
      intent: "High Value / B2B",
      structure: "Industrial Risks > Scale of Proof > Engineering Coordination > Settlement Strategy",
      points: ["Large loss documentation", "Co-insurance impacts", "Schedule of loss logic"],
      links: ["Premium Tier", "Strategic Blueprint"]
    },
    {
      kw: "Contents Inventory Proof Mastery",
      intent: "Practical / Informational",
      structure: "Room-by-Room Audit > Visual Evidence > Receipt Alternatives > Asset Profiling",
      points: ["Metadata for high-value items", "Provenance without receipts", "Condition logs"],
      links: ["Packet Architecture", "Damage Narratives"]
    },
    {
      kw: "The 48h Evidence Sprint Strategy",
      intent: "Product Specific / High Conversion",
      structure: "Why Speed Wins > Structural Logic > Adjuster Shock > Fast Resolution",
      points: ["Beating the adjuster to the file", "Path of least resistance", "Closing the file"],
      links: ["Fulfillment SOP", "Evidence Sprint"]
    },
    {
      kw: "Liability Incident Witness Hierarchy",
      intent: "Liability / Legal",
      structure: "Third Party Claims > Witness Statements > Fact-Checking > Evidentiary Weight",
      points: ["Documenting neutral observers", "Scene reconstruction data", "Liability avoidance"],
      links: ["Guides", "Marketing Moat"]
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest mb-6">
            <Share2 size={14} />
            Marketing & Moat v1.2
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Marketing <span className="text-emerald-600">Moat.</span></h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            Strategic content mapping and technical risk logic designed to establish category authority.
          </p>
        </div>

        {/* Risk Model Logic Section */}
        <div className="bg-white rounded-[3rem] p-12 border border-slate-200 shadow-sm mb-16">
          <h3 className="text-3xl font-black text-slate-900 mb-10 flex items-center gap-4">
            <Target className="text-emerald-600" />
            Risk Scoring Model Logic
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 bg-green-50 rounded-[2rem] border border-green-100">
              <span className="text-[10px] font-black text-green-600 uppercase tracking-widest mb-4 block">Low Risk (0-29%)</span>
              <h4 className="text-xl font-black text-slate-900 mb-3">Safe Harbor</h4>
              <p className="text-xs text-slate-500 font-medium mb-6">User has metadata and mitigation logs. Focus on "Adjuster Friction" messaging.</p>
              <div className="p-4 bg-white rounded-xl text-[10px] font-bold">
                <span className="text-slate-400 uppercase">CTA:</span> "Get the Pro Layout"
              </div>
            </div>
            <div className="p-8 bg-amber-50 rounded-[2rem] border border-amber-100">
              <span className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-4 block">Moderate Risk (30-59%)</span>
              <h4 className="text-xl font-black text-slate-900 mb-3">Claim Vulnerable</h4>
              <p className="text-xs text-slate-500 font-medium mb-6">Missing weather cross-ref or collateral spatter indicators. High denial probability.</p>
              <div className="p-4 bg-white rounded-xl text-[10px] font-bold">
                <span className="text-slate-400 uppercase">CTA:</span> "Repair Your Evidence"
              </div>
            </div>
            <div className="p-8 bg-red-50 rounded-[2rem] border border-red-100">
              <span className="text-[10px] font-black text-red-600 uppercase tracking-widest mb-4 block">High Risk (60-100%)</span>
              <h4 className="text-xl font-black text-slate-900 mb-3">Defenseless Record</h4>
              <p className="text-xs text-slate-500 font-medium mb-6">No metadata, no DOL verification, verbal only trail. Carrier default denial likely.</p>
              <div className="p-4 bg-white rounded-xl text-[10px] font-bold">
                <span className="text-slate-400 uppercase">CTA:</span> "Emergency Forensic Audit"
              </div>
            </div>
          </div>
        </div>

        {/* Article Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="col-span-full mb-4">
            <h2 className="text-2xl font-black text-slate-900">20 High-Authority Content Outlines</h2>
          </div>
          {articles.map((art, idx) => (
            <div key={idx} className="bg-white p-8 rounded-3xl border border-slate-200 hover:border-emerald-500 transition-all group flex flex-col justify-between">
              <div>
                <div className="flex justify-between items-start mb-4">
                  <span className="text-[9px] font-black bg-slate-900 text-white px-2 py-1 rounded-lg uppercase tracking-widest">Outline {idx + 1}</span>
                  <span className="text-[9px] font-black text-emerald-600 uppercase tracking-widest bg-emerald-50 px-2 py-1 rounded">Intent: {art.intent}</span>
                </div>
                <h4 className="text-lg font-black text-slate-900 mb-2 leading-tight">KW: {art.kw}</h4>
                <div className="mb-4">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest mb-1">Article Structure</p>
                  <p className="text-[11px] font-medium text-slate-600 leading-relaxed italic">{art.structure}</p>
                </div>
                <div className="space-y-2 mb-6">
                  <p className="text-[9px] font-black text-slate-400 uppercase tracking-widest">Key Authority Points</p>
                  {art.points.map((p, i) => (
                    <div key={i} className="flex gap-2 items-start text-[11px] text-slate-500 font-medium">
                      <div className="w-1 h-1 bg-emerald-500 rounded-full mt-1.5 shrink-0" /> {p}
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex flex-wrap gap-2 pt-4 border-t border-slate-100">
                {art.links.map((l, i) => (
                  <span key={i} className="text-[8px] font-black text-slate-400 bg-slate-50 px-2 py-1 rounded border border-slate-100 uppercase tracking-wider">{l}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MarketingMoat;
