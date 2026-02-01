
import React from 'react';
import { 
  Car, Home, Briefcase, Plane, Flame, CreditCard, 
  Users, Package, Ship, Scale, HeartPulse, Wind, 
  BarChart3, AlertCircle 
} from 'lucide-react';
import { ClaimCategory } from '../types';

interface CategoryShowcaseProps {
  onSelect: (category: ClaimCategory) => void;
}

const CategoryShowcase: React.FC<CategoryShowcaseProps> = ({ onSelect }) => {
  const categories = [
    { name: 'Household' as ClaimCategory, icon: Home, color: 'text-blue-600', bg: 'bg-blue-50', rate: '82%', label: 'Top Priority' },
    { name: 'Fire & ISR' as ClaimCategory, icon: Flame, color: 'text-orange-600', bg: 'bg-orange-50', rate: '91%', label: 'Total Loss' },
    { name: 'Domestic Motor' as ClaimCategory, icon: Car, color: 'text-indigo-600', bg: 'bg-indigo-50', rate: '76%', label: 'Fast Track' },
    { name: 'Professional Indemnity' as ClaimCategory, icon: Scale, color: 'text-gray-700', bg: 'bg-gray-50', rate: '88%', label: 'Defense' },
    { name: 'Commercial Motor' as ClaimCategory, icon: Briefcase, color: 'text-slate-600', bg: 'bg-slate-50', rate: '74%', label: 'Business' },
    { name: 'Travel' as ClaimCategory, icon: Plane, color: 'text-sky-600', bg: 'bg-sky-50', rate: '65%', label: 'Medical' },
    { name: 'Public/Product Liability' as ClaimCategory, icon: Package, color: 'text-pink-600', bg: 'bg-pink-50', rate: '89%', label: 'Liability' },
    { name: 'Marine' as ClaimCategory, icon: Ship, color: 'text-cyan-600', bg: 'bg-cyan-50', rate: '84%', label: 'Freight' },
  ];

  return (
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <div>
            <div className="flex items-center gap-2 text-blue-600 font-black text-xs uppercase tracking-widest mb-4">
              <BarChart3 size={16} />
              Sector Performance Data
            </div>
            <h2 className="text-4xl font-black text-slate-900 mb-4">Sectors of Forensic Expertise</h2>
            <p className="text-slate-500 max-w-2xl text-lg font-medium leading-relaxed">
              Every claim type is governed by specific "Adjuster Playbooks." Our system adapts to the unique evidentiary requirements of each sector.
            </p>
          </div>
          <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 bg-red-100 text-red-600 rounded-full flex items-center justify-center">
              <AlertCircle size={24} />
            </div>
            <div>
              <p className="text-xs font-black text-slate-400 uppercase tracking-widest">Active Claim Alert</p>
              <p className="text-sm font-bold text-slate-900 leading-tight">Increased denial rates reported for Storm Damage in CA/FL.</p>
            </div>
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {categories.map((cat) => {
            // Fix: Component names must start with an uppercase letter in JSX.
            const Icon = cat.icon;
            return (
              <button
                key={cat.name}
                onClick={() => onSelect(cat.name)}
                className="flex flex-col items-start p-8 rounded-[2rem] border border-slate-200 bg-white hover:bg-slate-900 hover:text-white hover:border-slate-900 hover:shadow-2xl hover:scale-[1.03] transition-all text-left group overflow-hidden relative"
              >
                <div className={`p-4 rounded-2xl mb-6 ${cat.bg} ${cat.color} group-hover:scale-110 transition-transform`}>
                  <Icon size={28} />
                </div>
                
                <div className="relative z-10">
                  <span className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-1 block group-hover:text-blue-400">
                    {cat.label}
                  </span>
                  <h3 className="text-xl font-black text-slate-900 group-hover:text-white mb-2 leading-tight">
                    {cat.name}
                  </h3>
                  <div className="flex items-center gap-2 mt-4">
                    <span className="text-2xl font-black text-blue-600 group-hover:text-blue-400">{cat.rate}</span>
                    <span className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter leading-none block">
                      Success<br/>Recovery
                    </span>
                  </div>
                </div>
                
                {/* Background Decor */}
                <div className="absolute -right-4 -bottom-4 text-slate-50 group-hover:text-white/5 opacity-50 transition-colors pointer-events-none">
                  <Icon size={120} />
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategoryShowcase;
