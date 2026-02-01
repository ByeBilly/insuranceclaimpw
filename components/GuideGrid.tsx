
import React, { useState, useEffect, useRef } from 'react';
import { Download, Search, SearchIcon, X } from 'lucide-react';
import { AVAILABLE_GUIDES } from '../constants/guides';
import { ClaimCategory } from '../types';

interface GuideGridProps {
  initialCategory?: ClaimCategory;
  highlightedGuideId?: string;
}

const GuideGrid: React.FC<GuideGridProps> = ({ initialCategory, highlightedGuideId }) => {
  const [filter, setFilter] = useState<ClaimCategory | 'All'>(initialCategory || 'All');
  const [search, setSearch] = useState('');
  const highlightedRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (initialCategory) setFilter(initialCategory);
  }, [initialCategory]);

  useEffect(() => {
    if (highlightedGuideId && highlightedRef.current) {
      highlightedRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [highlightedGuideId]);

  const categories: (ClaimCategory | 'All')[] = [
    'All',
    'Domestic Motor',
    'Household',
    'Commercial Motor',
    'Travel',
    'Fire & ISR',
    'Consumer Credit',
    'Employers Liability',
    'Public/Product Liability',
    'Marine',
    'Professional Indemnity',
    'CTP Motor',
    'Aviation'
  ];

  const filteredGuides = AVAILABLE_GUIDES.filter(g => {
    const matchesFilter = filter === 'All' || g.category === filter;
    const matchesSearch = g.title.toLowerCase().includes(search.toLowerCase()) || 
                          g.desc.toLowerCase().includes(search.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
        <div>
          <h1 className="text-4xl font-extrabold text-slate-900 mb-2">Resource Library</h1>
          <p className="text-slate-600">Free, comprehensive guides for every claim sector.</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
          <div className="relative group flex-grow sm:flex-grow-0">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600 transition-colors" />
            <input 
              type="text" 
              placeholder="Search guides..." 
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-12 pr-6 py-3 bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500 w-full sm:w-64 shadow-sm"
            />
          </div>
        </div>
      </div>

      <div className="flex overflow-x-auto pb-6 mb-8 gap-2 no-scrollbar">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => { setFilter(cat); }}
            className={`whitespace-nowrap px-6 py-2 rounded-full text-sm font-bold transition-all border ${
              filter === cat 
              ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-100' 
              : 'bg-white border-slate-200 text-slate-600 hover:border-blue-400'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filteredGuides.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredGuides.map((guide) => {
            const isHighlighted = guide.id === highlightedGuideId;
            return (
              <div 
                key={guide.id} 
                ref={isHighlighted ? highlightedRef : null}
                className={`bg-white p-8 rounded-3xl border transition-all flex flex-col group animate-in fade-in zoom-in-95 duration-300 ${
                  isHighlighted 
                  ? 'border-blue-500 ring-4 ring-blue-50 shadow-2xl scale-[1.02]' 
                  : 'border-slate-200 hover:border-blue-500'
                }`}
              >
                <div className="flex justify-between items-start mb-4">
                  <div className="inline-block px-3 py-1 bg-slate-100 text-slate-600 text-[10px] font-bold rounded-full uppercase tracking-wider">
                    {guide.category}
                  </div>
                  {isHighlighted && (
                    <span className="text-[10px] font-bold text-blue-600 uppercase tracking-widest bg-blue-50 px-2 py-1 rounded">Recommended for you</span>
                  )}
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">{guide.title}</h3>
                <p className="text-slate-600 mb-8 flex-grow leading-relaxed text-sm">{guide.desc}</p>
                <button className={`flex items-center justify-center gap-2 w-full py-4 font-bold rounded-xl transition-all shadow-sm ${
                  isHighlighted 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-slate-50 text-slate-700 hover:bg-blue-600 hover:text-white'
                }`}>
                  <Download size={18} />
                  Download PDF
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="text-center py-20 bg-slate-50 rounded-[3rem] border-2 border-dashed border-slate-200">
          <p className="text-slate-500 font-medium">No guides found matching your current filter.</p>
          <button onClick={() => {setFilter('All'); setSearch('');}} className="mt-4 text-blue-600 font-bold hover:underline">Clear all filters</button>
        </div>
      )}
    </div>
  );
};

export default GuideGrid;
