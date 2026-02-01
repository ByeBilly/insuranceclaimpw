
import React from 'react';
import { Type, Layout, MousePointer2, ShieldCheck, CheckCircle, Info, Hash, Clock, MapPin, Table as TableIcon, List, Eye } from 'lucide-react';

const PacketDesignSystem: React.FC = () => {
  return (
    <div className="bg-slate-50 min-h-screen py-24 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900 text-white text-[10px] font-black uppercase tracking-widest mb-6">
            <Layout size={14} />
            Visual Standards v1.1
          </div>
          <h1 className="text-4xl md:text-6xl font-black text-slate-900 mb-6 tracking-tight">Design <span className="text-blue-600">Hierarchy.</span></h1>
          <p className="text-lg text-slate-500 max-w-2xl mx-auto leading-relaxed font-medium">
            The visual logic used to establish immediate credibility with insurance desk adjusters through structural authority.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* Typography Section */}
          <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
              <Type className="text-blue-600" size={24} />
              Typography & Hierarchy
            </h3>
            <div className="space-y-8">
              <div className="space-y-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">H1: Section Header</span>
                <p className="text-3xl font-black text-slate-900 uppercase border-b-2 border-slate-900 pb-2">III. Visual Provenance</p>
                <p className="text-[10px] text-slate-500 italic">Inter Black / 24pt / Heavy Underline</p>
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">H2: Item Identifier</span>
                <p className="text-xl font-bold text-slate-800">Photo ID: P-842-NORTH-SLOPE</p>
                <p className="text-[10px] text-slate-500 italic">Inter Bold / 16pt / Monospaced Codes</p>
              </div>
              <div className="space-y-2">
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Body: Technical Record</span>
                <p className="text-sm text-slate-600 leading-relaxed">Observations: Visible fractures in shingle mat consistent with high-velocity wind events. Collateral spatter identified on lead pipe flashing.</p>
                <p className="text-[10px] text-slate-500 italic">Inter Medium / 11pt / 1.6 Line Height</p>
              </div>
            </div>
          </div>

          {/* Table & Data Section */}
          <div className="bg-white p-10 rounded-[3rem] border border-slate-200 shadow-sm">
            <h3 className="text-xl font-black text-slate-900 mb-8 flex items-center gap-3">
              <TableIcon className="text-blue-600" size={24} />
              Table Formatting & Data
            </h3>
            <div className="space-y-6">
              <p className="text-[11px] text-slate-500 font-medium leading-relaxed mb-4">
                Tables must be high-contrast and monospaced to align with carrier software exports (Xactimate/Symbility).
              </p>
              <div className="overflow-hidden border border-slate-200 rounded-xl">
                <table className="w-full text-left font-mono text-[9px]">
                  <thead className="bg-slate-900 text-white">
                    <tr>
                      <th className="px-3 py-2 border-r border-slate-800 uppercase tracking-widest font-black">Code</th>
                      <th className="px-3 py-2 border-r border-slate-800 uppercase tracking-widest font-black">Description</th>
                      <th className="px-3 py-2 uppercase tracking-widest font-black">Status</th>
                    </tr>
                  </thead>
                  <tbody className="bg-slate-50 text-slate-600">
                    <tr className="border-b border-slate-200">
                      <td className="px-3 py-2 border-r border-slate-200 font-bold">RFG 240</td>
                      <td className="px-3 py-2 border-r border-slate-200">Asphalt Shingle replacement</td>
                      <td className="px-3 py-2 text-blue-600 font-black">VERIFIED</td>
                    </tr>
                    <tr>
                      <td className="px-3 py-2 border-r border-slate-200 font-bold">GTR 5"</td>
                      <td className="px-3 py-2 border-r border-slate-200">Alum gutter - impact dmg</td>
                      <td className="px-3 py-2 text-blue-600 font-black">VERIFIED</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-xl border border-blue-100">
                <Eye className="text-blue-600" size={14} />
                <span className="text-[9px] font-bold text-blue-800 uppercase tracking-widest">Cognitive Load Reduction Protocol</span>
              </div>
            </div>
          </div>
        </div>

        {/* Global Design Principles */}
        <div className="bg-slate-900 rounded-[3rem] p-12 text-white">
          <h3 className="text-2xl font-black mb-10 flex items-center gap-3">
            <ShieldCheck className="text-blue-500" />
            Evidentiary Design Principles
          </h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="space-y-3 p-6 bg-white/5 rounded-2xl border border-white/10">
              <h4 className="text-blue-400 font-bold text-sm uppercase">Authority Margin</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Mandatory 1.5" left-side gutter for physical binding and adjuster handwritten annotations.</p>
            </div>
            <div className="space-y-3 p-6 bg-white/5 rounded-2xl border border-white/10">
              <h4 className="text-blue-400 font-bold text-sm uppercase">Verification Seals</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Placement of Geolocation and Time Seals in the bottom-right of every photo frame to establish provenance.</p>
            </div>
            <div className="space-y-3 p-6 bg-white/5 rounded-2xl border border-white/10">
              <h4 className="text-blue-400 font-bold text-sm uppercase">Technical Palettes</h4>
              <p className="text-xs text-slate-400 leading-relaxed">Strict use of Black, White, and Carrier Blue (#2563EB) to signal professional alignment.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PacketDesignSystem;
