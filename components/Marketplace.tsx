
import React, { useState } from 'react';
import { ShoppingBag, Star, Filter, ArrowRight, ShieldCheck, Download, Zap, Tag, CheckCircle2, Search, CheckCircle, Package, FileText } from 'lucide-react';
import { Product, Review } from '../types';

interface MarketplaceProps {
  onSelectProduct: (product: Product) => void;
}

const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    author: "James T.",
    rating: 5,
    title: "Denied for 4 months, then reversed.",
    story: "I sent the 'Complete Storm Packet' PDF to my adjuster after they denied my roof for wear and tear. Once they saw the NOAA cross-ref and the metadata photos, they reopened the file and approved a full replacement in 48 hours.",
    date: "Feb 12, 2025",
    verified: true,
    carrier: "State Farm"
  },
  {
    id: 'r2',
    author: "Sarah M.",
    rating: 5,
    title: "Exactly what I needed.",
    story: "The inventory spreadsheet saved me weeks of manual work. The categories are exactly what the insurance portal asked for.",
    date: "Jan 28, 2025",
    verified: true,
    carrier: "Allstate"
  }
];

const PRODUCTS: Product[] = [
  {
    id: 'storm-packet',
    name: "Complete Storm Claim Packet",
    subtitle: "The definitive forensic toolkit for wind and hail events.",
    price: 97,
    rating: 4.9,
    reviewCount: 124,
    category: "Storm",
    stage: "Documentation",
    description: "A comprehensive bundle designed to force carrier software into a 'Replace' decision. Includes photo logs, metadata tools, and weather station report templates.",
    features: ["NOAA Station Triangulation Template", "EXIF-Compliant Photo Log", "Adjuster Call Scripts", "Xactimate Code Reference"],
    image: "https://images.unsplash.com/photo-1527030280862-64139fba04ca?auto=format&fit=crop&q=80&w=800",
    reviews: MOCK_REVIEWS
  },
  {
    id: 'appeal-kit',
    name: "Denial Appeal Letter Bundle",
    subtitle: "Professionally drafted rebuttals for common denial codes.",
    price: 47,
    rating: 4.8,
    reviewCount: 89,
    category: "General",
    stage: "Appeal",
    description: "Stop writing angry emails. Use technical rebuttals that target 'Wear & Tear' and 'Pre-existing Condition' denial logic.",
    features: ["5 Technical Rebuttal Templates", "Evidence Gaps Checklist", "Statutory Timeline Guide", "Public Adjuster Interview Script"],
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800",
    reviews: MOCK_REVIEWS
  },
  {
    id: 'inventory-master',
    name: "Home Inventory Master Spreadsheet",
    subtitle: "Automate your contents claim for maximum recovery.",
    price: 37,
    rating: 4.7,
    reviewCount: 56,
    category: "Fire/Water",
    stage: "Final Proof",
    description: "A forensic-grade spreadsheet designed to document personal property age, value, and replacement cost like a professional contents adjuster.",
    features: ["Auto-Calculating Depreciation", "Replacement Cost vs ACV Logic", "Room-by-Room Organization", "Receipt Alternative Guide"],
    image: "https://images.unsplash.com/photo-1586282391129-59a998bd3c7c?auto=format&fit=crop&q=80&w=800",
    reviews: MOCK_REVIEWS
  },
  {
    id: 'pa-checklist',
    name: "Public Adjuster Agreement Checklist",
    subtitle: "Don't sign a contract until you ask these questions.",
    price: 0,
    isFree: true,
    rating: 5.0,
    reviewCount: 210,
    category: "General",
    stage: "Documentation",
    description: "A critical checklist for homeowners considering professional help. Ensure your representative is licensed, ethical, and aligned with your goals.",
    features: ["12 Vetting Questions", "Commission Cap Guide", "Contract Red Flag Alert", "Performance History Review"],
    image: "https://images.unsplash.com/photo-1554224155-1696413575b8?auto=format&fit=crop&q=80&w=800",
    reviews: MOCK_REVIEWS
  },
  {
    id: 'proof-of-loss',
    name: "Proof of Loss Form + Instructions",
    subtitle: "The mandatory document, simplified for homeowners.",
    price: 0,
    isFree: true,
    rating: 4.9,
    reviewCount: 156,
    category: "General",
    stage: "Final Proof",
    description: "Step-by-step guidance on filling out the most important form in your claim file without triggering a denial.",
    features: ["Standardized Form Template", "Notary Preparation Guide", "Common Pitfalls Alert", "Filing Deadline Tracker"],
    image: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=800",
    reviews: MOCK_REVIEWS
  }
];

const Marketplace: React.FC<MarketplaceProps> = ({ onSelectProduct }) => {
  const [activeTab, setActiveTab] = useState<'Claim Type' | 'Stage'>('Claim Type');
  const [filter, setFilter] = useState('All');

  const claimTypes = ['All', 'Storm', 'Fire/Water', 'Theft', 'Mold'];
  const stages = ['All', 'Documentation', 'Appeal', 'Final Proof'];

  const filteredProducts = PRODUCTS.filter(p => {
    if (filter === 'All') return true;
    if (activeTab === 'Claim Type') return p.category === filter;
    return p.stage === filter;
  });

  return (
    <div className="bg-[#F8F5F0] min-h-screen">
      {/* Marketplace Hero */}
      <section className="pt-24 pb-16 px-6 border-b border-slate-200">
        <div className="max-w-5xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-slate-200 text-[#3A7CA5] text-[10px] font-black uppercase tracking-widest mb-8 shadow-sm">
            <ShoppingBag size={14} />
            The Lighthouse Vault
          </div>
          <h1 className="text-5xl md:text-7xl font-serif font-black text-[#0F2C4D] mb-8 tracking-tighter leading-[0.9]">
            Find the Right Paperwork <br/>for Your Claim.
          </h1>
          <p className="text-xl text-slate-500 font-medium max-w-2xl mx-auto font-serif italic mb-12 leading-relaxed">
            Download editable, insurer-ready templates—each tested and rated by homeowners who fought back and won.
          </p>
        </div>
      </section>

      {/* Trust Ribbon */}
      <section className="bg-white border-b border-slate-200 py-8">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-12 text-slate-400">
           <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
              <ShieldCheck size={18} className="text-[#3A7CA5]" />
              Verified Purchaser Reviews
           </div>
           <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
              <FileText size={18} className="text-[#3A7CA5]" />
              Attorney-Reviewed Templates
           </div>
           <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
              <Download size={18} className="text-[#3A7CA5]" />
              Instant Digital Download
           </div>
           <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest">
              <CheckCircle size={18} className="text-[#3A7CA5]" />
              30-Day Satisfaction Guarantee
           </div>
        </div>
      </section>

      {/* Filter System */}
      <section className="max-w-7xl mx-auto px-6 pt-16">
        <div className="flex flex-col md:flex-row gap-8 items-center justify-between border-b border-slate-200 pb-8">
           <div className="flex p-1 bg-slate-200 rounded-xl">
              {(['Claim Type', 'Stage'] as const).map(tab => (
                <button
                  key={tab}
                  onClick={() => { setActiveTab(tab); setFilter('All'); }}
                  className={`px-6 py-2 rounded-lg font-black text-xs uppercase tracking-widest transition-all ${
                    activeTab === tab ? 'bg-white text-[#0F2C4D] shadow-sm' : 'text-slate-500 hover:text-[#0F2C4D]'
                  }`}
                >
                  {tab}
                </button>
              ))}
           </div>
           
           <div className="flex flex-wrap justify-center gap-3">
              {(activeTab === 'Claim Type' ? claimTypes : stages).map(f => (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  className={`px-5 py-2 rounded-full font-bold text-xs border transition-all ${
                    filter === f 
                    ? 'bg-[#0F2C4D] border-[#0F2C4D] text-white' 
                    : 'bg-white border-slate-200 text-slate-500 hover:border-[#3A7CA5]'
                  }`}
                >
                  {f}
                </button>
              ))}
           </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProducts.map((product) => (
            <div 
              key={product.id}
              onClick={() => onSelectProduct(product)}
              className="bg-white rounded-[2rem] border border-slate-200 overflow-hidden hover:border-[#3A7CA5] hover:shadow-2xl transition-all duration-500 flex flex-col group cursor-pointer"
            >
              <div className="aspect-[16/10] relative overflow-hidden bg-slate-100">
                <img src={product.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt={product.name} />
                <div className="absolute top-6 left-6 flex flex-col gap-2">
                   <span className="bg-white/95 px-3 py-1 rounded text-[10px] font-black uppercase tracking-widest text-[#0F2C4D] shadow-sm">
                     {product.category}
                   </span>
                </div>
                {product.isFree && (
                  <div className="absolute bottom-6 right-6 px-3 py-1 bg-emerald-500 text-white text-[10px] font-black uppercase tracking-widest rounded shadow-lg">
                    Free Download
                  </div>
                )}
              </div>

              <div className="p-10 flex-grow flex flex-col">
                <div className="flex items-center gap-1 text-amber-500 mb-4">
                   {[...Array(5)].map((_, i) => (
                     <Star key={i} size={14} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                   ))}
                   <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-2">
                     {product.reviewCount} Reviews
                   </span>
                </div>

                <h3 className="text-2xl font-serif font-black text-[#0F2C4D] mb-4 group-hover:text-[#3A7CA5] transition-colors leading-tight">
                  {product.name}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-10 font-medium">
                  {product.subtitle}
                </p>

                <div className="mt-auto pt-8 border-t border-slate-50 flex justify-between items-center">
                   <div className="flex flex-col">
                      <span className="text-2xl font-serif font-black text-[#0F2C4D]">
                        {product.isFree ? 'FREE' : `$${product.price}`}
                      </span>
                   </div>
                   <button className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[#3A7CA5] group-hover:gap-3 transition-all">
                      View details <ArrowRight size={16} />
                   </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Free Tool Focus Section */}
      <section className="py-32 bg-[#0F2C4D] text-white">
         <div className="max-w-4xl mx-auto px-6 text-center">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-[#3A7CA5] text-[10px] font-black uppercase tracking-widest mb-8">
               <Zap size={14} className="fill-current" />
               Get started today
            </div>
            <h2 className="text-4xl md:text-6xl font-serif font-black mb-10 tracking-tight leading-[1.1]">Not ready for a packet? <br/>Start with a Free Utility.</h2>
            <div className="grid md:grid-cols-2 gap-8 text-left mt-16">
               <div className="p-10 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all group">
                  <Package className="text-[#3A7CA5] mb-6" size={32} />
                  <h4 className="text-xl font-bold mb-3">Storm Damage Photo Log</h4>
                  <p className="text-slate-400 text-sm mb-8 leading-relaxed">The exact technical layout adjusters need to see for hail and wind damage.</p>
                  <button className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[#3A7CA5]">
                    Free Download <ArrowRight size={16} />
                  </button>
               </div>
               <div className="p-10 bg-white/5 border border-white/10 rounded-3xl hover:bg-white/10 transition-all group">
                  <FileText className="text-[#3A7CA5] mb-6" size={32} />
                  <h4 className="text-xl font-bold mb-3">Claim Readiness Checklist</h4>
                  <p className="text-slate-400 text-sm mb-8 leading-relaxed">Audit your own file for the 10 most common forensic gaps before filing.</p>
                  <button className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-[#3A7CA5]">
                    Free Download <ArrowRight size={16} />
                  </button>
               </div>
            </div>
         </div>
      </section>

      {/* Community / Footer CTA */}
      <section className="py-32 text-center bg-[#F8F5F0]">
         <div className="max-w-2xl mx-auto px-6">
            <h3 className="text-4xl font-serif font-black text-[#0F2C4D] mb-8">Not sure what you need?</h3>
            <p className="text-xl text-slate-500 mb-12 font-serif italic">Take the 2-minute diagnostic to identify the exact documentation gaps in your claim file.</p>
            <button className="px-12 py-6 bg-[#0F2C4D] text-white rounded-2xl font-black text-lg hover:scale-[1.03] transition-all shadow-2xl flex items-center justify-center gap-4 mx-auto">
               Take the Paperwork Quiz
               <ArrowRight size={24} />
            </button>
         </div>
      </section>
    </div>
  );
};

export default Marketplace;
