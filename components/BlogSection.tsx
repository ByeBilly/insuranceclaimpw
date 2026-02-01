
import React, { useState } from 'react';
import { Newspaper, Calendar, ArrowRight, TrendingUp, ShieldCheck, CloudRain, BookOpen, Scale, History, AlertCircle, FileText, Sparkles, Target, Zap } from 'lucide-react';
import { BlogCategory, BlogPost } from '../types';

interface BlogSectionProps {
  featuredOnly?: boolean;
  onNavigate?: () => void;
  onPostSelect: (post: BlogPost) => void;
}

const ALL_POSTS: BlogPost[] = [
  {
    id: "the-forgotten-detail",
    title: "The Forgotten Detail: How Small Paperwork Mistakes Cost Homeowners Thousands",
    category: "Authority Lessons",
    date: "February 22, 2025",
    image: "https://images.unsplash.com/photo-1554469384-e58fac16e23a?auto=format&fit=crop&q=80&w=1200",
    hook: "Sarah's claim was $28,000. Her check was $400. The reason? One word on page 4 of her damage report.",
    metaDesc: "Learn how minor paperwork errors lead to massive claim denials. A forensic look at common documentation mistakes and how to fix them.",
    tags: ["Strategy", "Common Errors", "Success Stories"],
    lesson: "In the eyes of the insurer, if it isn't documented with technical precision, it didn't happen. One 'adjective' choice can trigger a decade of legal precedent that works against you."
  },
  {
    id: "paperwork-peace-of-mind-score",
    title: "What Your ‘Paperwork Peace of Mind’ Score Really Means",
    category: "Authority Lessons",
    date: "February 20, 2025",
    image: "https://images.unsplash.com/photo-1454165833767-027ffea9e78b?auto=format&fit=crop&q=80&w=1200",
    hook: "The difference between a $5,000 'patch' and a $45,000 replacement isn't just the damage—it's the data.",
    metaDesc: "How prepared is your insurance claim checklist? Discover what your Paperwork Peace of Mind score means.",
    tags: ["Checklist", "Strategy", "Documentation"],
    lesson: "A claim file is a narrative built by indicators. If your paperwork lacks forensic markers, the carrier's software will default to the lowest possible payout."
  },
  {
    id: "week-2-storm",
    title: "Documenting Storm Damage Like a Professional Adjuster",
    category: "Paperwork Deep Dives",
    date: "February 10, 2025",
    image: "https://images.unsplash.com/photo-1516156008625-3a9d6067fab5?auto=format&fit=crop&q=80&w=800",
    hook: "Standard photos lead to generic denials. We break down the exact technical indicators that adjusters need to see.",
    metaDesc: "Stop taking random photos. Learn the forensic protocol for documenting wind and hail damage.",
    tags: ["Storm Damage", "Documentation", "Photos"],
    lesson: "Your claim is only as strong as its metadata. Use timestamped, GPS-verified imagery to align your loss."
  }
];

const BlogSection: React.FC<BlogSectionProps> = ({ featuredOnly, onNavigate, onPostSelect }) => {
  const [activeCategory, setActiveCategory] = useState<BlogCategory | 'All'>('All');

  const categories: { name: BlogCategory; icon: any; color: string }[] = [
    { name: "Success Stories", icon: ShieldCheck, color: "text-emerald-600" },
    { name: "Claim Denial Lessons", icon: AlertCircle, color: "text-rose-600" },
    { name: "Strange but True", icon: Sparkles, color: "text-indigo-600" },
    { name: "Paperwork Deep Dives", icon: FileText, color: "text-blue-600" },
    { name: "Authority Lessons", icon: Target, color: "text-slate-900" }
  ];

  const filteredPosts = ALL_POSTS.filter(p => activeCategory === 'All' || p.category === activeCategory);
  const displayedPosts = featuredOnly ? ALL_POSTS.slice(0, 3) : filteredPosts;

  return (
    <section className={`py-32 ${featuredOnly ? 'bg-slate-50/50' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-blue-600 font-black text-xs uppercase tracking-widest mb-4">
              <TrendingUp size={16} />
              The Lighthouse Authority Hub
            </div>
            <h2 className="text-4xl md:text-6xl font-black text-slate-900 mb-6">Expert <span className="text-blue-600">Insights.</span></h2>
            <p className="text-xl text-slate-500 font-medium leading-relaxed">Empowering homeowners with the technical data and policy knowledge required for a fair recovery.</p>
          </div>
          {featuredOnly && (
            <button onClick={onNavigate} className="px-8 py-4 bg-white border border-slate-200 rounded-2xl font-black text-sm hover:border-blue-600 hover:text-blue-600 transition-all shadow-sm flex items-center gap-2">
              Explore All Lessons <ArrowRight size={16} />
            </button>
          )}
        </div>

        {!featuredOnly && (
          <div className="flex overflow-x-auto gap-4 mb-16 pb-4 no-scrollbar">
            <button 
              onClick={() => setActiveCategory('All')}
              className={`px-8 py-4 rounded-2xl font-bold text-sm whitespace-nowrap transition-all border ${activeCategory === 'All' ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-white text-slate-500 border-slate-100 hover:border-blue-500'}`}
            >
              All Topics
            </button>
            {categories.map((cat, i) => (
              <button 
                key={i}
                onClick={() => setActiveCategory(cat.name)}
                className={`px-8 py-4 rounded-2xl font-bold text-sm whitespace-nowrap transition-all flex items-center gap-3 border ${activeCategory === cat.name ? 'bg-slate-900 text-white border-slate-900 shadow-xl' : 'bg-slate-50 text-slate-500 border-slate-50 hover:border-blue-500'}`}
              >
                <cat.icon size={18} className={activeCategory === cat.name ? 'text-blue-400' : cat.color} />
                {cat.name}
              </button>
            ))}
          </div>
        )}

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedPosts.map((post, i) => (
            <div 
              key={i} 
              onClick={() => onPostSelect(post)}
              className="bg-white rounded-[2.5rem] overflow-hidden border border-slate-100 shadow-sm hover:shadow-2xl hover:border-blue-300 transition-all group flex flex-col cursor-pointer"
            >
              <div className="aspect-[16/10] relative overflow-hidden">
                <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute top-6 left-6 bg-white/95 px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest text-slate-900 shadow-sm border border-slate-100">
                  {post.category}
                </div>
              </div>
              <div className="p-8 flex-grow flex flex-col">
                <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold uppercase tracking-widest mb-4">
                  <Calendar size={12} />
                  {post.date}
                </div>
                <h3 className="text-xl font-black text-slate-900 leading-tight mb-4 group-hover:text-blue-600 transition-colors">
                  {post.title}
                </h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-8 flex-grow">
                  {post.hook}
                </p>
                <div className="pt-6 border-t border-slate-50 mt-auto flex justify-between items-center">
                  <span className="text-blue-600 font-black text-[11px] uppercase tracking-widest flex items-center gap-2 group-hover:gap-3 transition-all">
                    Read Lesson <ArrowRight size={14} />
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
