
import React from 'react';
import { ShieldAlert, Gavel, HelpCircle, Scale, ShieldCheck, AlertCircle } from 'lucide-react';

const LegalDisclaimers: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-50 border border-emerald-100 text-emerald-700 text-[10px] font-black uppercase tracking-widest mb-6">
            <ShieldCheck size={14} />
            Compliance Architecture
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Risk & <span className="text-emerald-600">Compliance.</span></h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            Strict scope boundaries designed to preserve technical authority while maintaining absolute legal distance from restricted activities.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <Gavel className="text-emerald-600" size={24} />
              Terms of Service Language
            </h3>
            <div className="p-6 bg-slate-50 rounded-2xl border border-slate-200 font-mono text-[10px] text-slate-500 leading-relaxed max-h-64 overflow-y-auto">
              <strong>Section 4.1: Technical Documentation Scope.</strong> InsuranceClaimPaperwork.com ("the Company") provides digital organization and technical documentation tools. The Company is NOT a law firm and does not provide legal advice or legal representation. The Company is NOT a public adjusting service and does not negotiate, mediate, or advocate for settlements with insurance carriers. <br/><br/>
              <strong>Section 4.2: No Outcome Guarantee.</strong> Documentation produced by the Company is for informational use by the policyholder. Use of the Company's tools does not guarantee any specific claim outcome, settlement amount, or reversal of a carrier's decision. The Company provides a technical standard for data organization; the policyholder remains solely responsible for the content and submission of their claim evidence.
            </div>
          </div>

          <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-6 flex items-center gap-3">
              <HelpCircle className="text-emerald-600" size={24} />
              FAQ: Technical Boundaries
            </h3>
            <div className="space-y-4">
              {[
                { q: "Are you a Public Adjuster?", a: "No. Public Adjusters represent you and take a percentage of your claim. We provide a flat-fee documentation utility so YOU can represent your own facts." },
                { q: "Do you talk to the insurance company?", a: "No. We never speak to adjusters or carriers. We provide YOU with the technical packet and scripts so your evidence is organized and professional." },
                { q: "Can you tell me how much my claim is worth?", a: "No. We document the damage indicators. Valuation is the responsibility of licensed adjusters and contractors." }
              ].map((faq, i) => (
                <div key={i} className="p-4 bg-emerald-50/30 rounded-2xl border border-emerald-100">
                  <h4 className="text-xs font-black text-emerald-800 mb-1">{faq.q}</h4>
                  <p className="text-[11px] text-slate-600 font-medium">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-slate-900 rounded-[3rem] p-12 text-white">
          <div className="flex items-center gap-3 mb-8">
            <AlertCircle className="text-emerald-500" size={24} />
            <h3 className="text-2xl font-black">Mandatory Footer Disclaimer</h3>
          </div>
          <div className="p-8 bg-slate-800 rounded-2xl border border-slate-700 italic text-slate-400 text-sm leading-relaxed">
            "InsuranceClaimPaperwork.com is a technical documentation service. We are not attorneys, public adjusters, or licensed contractors. We do not provide legal advice, negotiate settlements, or represent policyholders. Our Evidence Packets are data-organization tools designed for informational use. No specific claim outcome is guaranteed."
          </div>
          <div className="mt-8 flex gap-4 flex-wrap">
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-emerald-500/20">Non-Adversarial</span>
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-emerald-500/20">Technical Utility Only</span>
            <span className="px-3 py-1 bg-emerald-500/10 text-emerald-400 text-[10px] font-black uppercase tracking-widest rounded-full border border-emerald-500/20">Data Provenance Standard</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LegalDisclaimers;
