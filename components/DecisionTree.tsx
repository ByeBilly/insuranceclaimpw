
import React from 'react';
import { GitBranch, AlertCircle, ShieldAlert, CheckCircle, XCircle, MessageSquare, ArrowRight, CornerDownRight, Scale, Info } from 'lucide-react';

interface Node {
  scenario: string;
  action: string;
  language: string;
  status: 'Proceed' | 'Refuse' | 'Conditional';
  statusColor: string;
}

const DecisionTree: React.FC = () => {
  const nodes: Node[] = [
    {
      scenario: "Blurry / Poor Quality Photos",
      action: "Request Immediate Resubmission.",
      language: "Photo quality insufficient for forensic indicator mapping. Adjuster software will flag these as inconclusive. Please provide higher resolution captures following the P-842 Protocol.",
      status: "Conditional",
      statusColor: "bg-amber-50 text-amber-600 border-amber-200"
    },
    {
      scenario: "Missing Date-of-Loss (DOL)",
      action: "Perform Atmospheric Correlation Audit.",
      language: "DOL field left blank. Performing 72-hour window audit for nearest NOAA station. Evidence Packet will reference 'Most Probable Atmospheric Event' based on property indicators.",
      status: "Proceed",
      statusColor: "bg-emerald-50 text-emerald-600 border-emerald-200"
    },
    {
      scenario: "Mixed Damage (Storm + Wear/Tear)",
      action: "Isolate & Tag Storm Indicators Only.",
      language: "Packet will exclusively document indicators technically consistent with atmospheric events. Pre-existing wear and tear will be excluded from the technical report to maintain file integrity.",
      status: "Proceed",
      statusColor: "bg-emerald-50 text-emerald-600 border-emerald-200"
    },
    {
      scenario: "No Weather Event Match",
      action: "Issue 'Documentation Only' Alert.",
      language: "Station triangulation indicates no peak events within policy window. Packet can document physical condition only; no atmospheric correlation will be included. Proceed with caution.",
      status: "Conditional",
      statusColor: "bg-amber-50 text-amber-600 border-amber-200"
    },
    {
      scenario: "Client Asking for Legal Advice",
      action: "Immediate Hard Pivot / Compliance Refusal.",
      language: "We are a technical utility. We provide data organization tools. For legal interpretation of your policy, please consult a licensed attorney or public adjuster.",
      status: "Proceed",
      statusColor: "bg-blue-50 text-blue-600 border-blue-200"
    },
    {
      scenario: "Client Demanding Outcome Guarantee",
      action: "Mandatory Refund / Refuse Service.",
      language: "Our service provides a technical standard for data provenance. We do not guarantee settlement outcomes or carrier decisions. If you require a guaranteed payout, we are not the correct partner.",
      status: "Refuse",
      statusColor: "bg-rose-50 text-rose-600 border-rose-200"
    },
    {
      scenario: "Suspicion of Deliberate Fraud",
      action: "Immediate Termination of Evidence Sprint.",
      language: "System integrity check indicates anomalies in metadata provenance. We are unable to authenticate this record and must terminate the Evidence Sprint immediately for compliance reasons.",
      status: "Refuse",
      statusColor: "bg-rose-50 text-rose-600 border-rose-200"
    }
  ];

  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest mb-6">
            <GitBranch size={14} />
            Operational Logic v1.2
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Decision <span className="text-rose-600">Tree.</span></h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            Internal logic flows for handling edge cases, compliance risks, and technical discrepancies during the Evidence Sprint.
          </p>
        </div>

        <div className="space-y-6">
          {nodes.map((node, idx) => (
            <div key={idx} className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden group hover:border-slate-400 transition-all">
              <div className="p-8 md:p-10">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center shrink-0">
                      <ShieldAlert size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-black text-slate-900">{node.scenario}</h3>
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Scenario Logic Node</span>
                    </div>
                  </div>
                  <div className={`px-5 py-2 rounded-full border text-[10px] font-black uppercase tracking-widest self-start md:self-center ${node.statusColor}`}>
                    Status: {node.status}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                  <div className="space-y-6">
                    <div>
                      <div className="flex items-center gap-2 mb-3">
                        <ArrowRight size={14} className="text-slate-400" />
                        <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Mandatory Action Step</span>
                      </div>
                      <p className="text-sm font-bold text-slate-800 bg-slate-50 p-4 rounded-xl border border-slate-100">
                        {node.action}
                      </p>
                    </div>
                    
                    <div className="flex items-center gap-4 text-xs font-bold text-slate-400 italic">
                      <Info size={16} className="text-blue-500" />
                      Compliance Audit: Log all interactions under this node.
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-3">
                      <MessageSquare size={14} className="text-slate-400" />
                      <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Operational Script (Copy/Paste)</span>
                    </div>
                    <div className="p-6 bg-slate-900 rounded-2xl relative">
                      <pre className="text-emerald-400 font-mono text-xs leading-relaxed whitespace-pre-wrap">
                        "{node.language}"
                      </pre>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 p-12 bg-slate-900 rounded-[3.5rem] text-white relative overflow-hidden">
           <div className="relative z-10 flex flex-col md:flex-row items-center gap-12">
              <div className="flex-grow">
                 <h4 className="text-3xl font-black mb-4">Risk Mitigation Standard</h4>
                 <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium">
                   Any case that results in a "Refuse" or "Conditional" status must be flagged for manual review by the Forensic Audit Lead. We never compromise on data integrity to secure a sale.
                 </p>
                 <div className="flex items-center gap-2 text-rose-400 text-[10px] font-black uppercase tracking-widest">
                   <Scale size={14} />
                   UPL Compliance Check: Mandatory for all legal queries.
                 </div>
              </div>
              <div className="w-40 h-40 bg-rose-600/10 rounded-full border-8 border-rose-600/20 flex items-center justify-center">
                 <XCircle size={80} className="text-rose-500 opacity-50" />
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default DecisionTree;
