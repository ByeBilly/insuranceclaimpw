
import React from 'react';
import { 
  ArrowLeft, Calendar, Share2, ShieldCheck, AlertCircle, Bookmark, 
  Download, BookOpen, ExternalLink, Info, CheckCircle2, Activity, 
  ArrowRight, ListChecks, Search, Clock, ShieldAlert, Quote, 
  ChevronRight, FileText, Target, MapPin, Sparkles, Zap, PenTool,
  Scale
} from 'lucide-react';
import { BlogPost } from '../types';

interface BlogPostDetailProps {
  post: BlogPost;
  onBack: () => void;
  onDownloadChecklist: (id: string) => void;
  onTakeQuiz?: () => void;
}

const BlogPostDetail: React.FC<BlogPostDetailProps> = ({ post, onBack, onDownloadChecklist, onTakeQuiz }) => {
  const isMagazineStyle = post.id === "the-forgotten-detail" || post.id === "paperwork-peace-of-mind-score";

  return (
    <div className="bg-white min-h-screen selection:bg-blue-100">
      {/* Editorial Hero Header */}
      <div className="relative w-full h-[85vh] min-h-[600px] overflow-hidden">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-full object-cover scale-105 filter brightness-75"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0F2C4D] via-[#0F2C4D]/40 to-transparent" />
        
        <div className="absolute inset-0 flex flex-col justify-end">
          <div className="max-w-5xl mx-auto px-6 pb-24 w-full">
            <button 
              onClick={onBack}
              className="flex items-center gap-2 text-white/70 hover:text-white font-bold text-xs uppercase tracking-[0.3em] mb-12 transition-colors group"
            >
              <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
              Authority Lessons Hub
            </button>

            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
              <div className="flex items-center gap-4">
                <span className="px-3 py-1 bg-[#D9534F] text-white rounded-md text-[10px] font-black uppercase tracking-widest">
                  {post.category}
                </span>
                <span className="text-[10px] font-black text-white/60 uppercase tracking-[0.2em] flex items-center gap-2">
                  <Clock size={12} /> 12 MIN READ
                </span>
              </div>
              <h1 className="text-5xl md:text-8xl font-serif font-black text-white leading-[0.95] tracking-tighter max-w-4xl">
                {post.title}
              </h1>
              <p className="text-xl md:text-3xl text-white/80 font-medium leading-relaxed max-w-3xl font-serif italic border-l-4 border-[#5B7B9D] pl-8">
                {post.hook}
              </p>
              
              <div className="flex items-center gap-8 pt-10 border-t border-white/10">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-[#5B7B9D] flex items-center justify-center font-serif text-white font-black italic border border-white/20 shadow-xl">
                    L
                  </div>
                  <div>
                    <p className="text-xs font-black text-white uppercase tracking-widest">Lighthouse Editorial Team</p>
                    <p className="text-[10px] text-white/50 font-medium tracking-wide">Verification: Forensic v2.1 // 2025</p>
                  </div>
                </div>
                <div className="flex gap-4 ml-auto">
                  <button className="p-4 bg-white/5 rounded-full text-white hover:bg-white/10 transition-all border border-white/10"><Share2 size={20} /></button>
                  <button className="p-4 bg-white/5 rounded-full text-white hover:bg-white/10 transition-all border border-white/10"><Bookmark size={20} /></button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Column Grid */}
      <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-12 gap-20 py-32">
        {/* Main Editorial Content */}
        <div className="lg:col-span-8">
          <article className="prose prose-slate lg:prose-xl max-w-none">
            <div className="magazine-dropcap text-lg text-slate-700 leading-[1.9] font-medium space-y-16 mb-24 font-sans">
              {post.id === "the-forgotten-detail" ? (
                <>
                  <section className="space-y-8">
                    <p>
                      ark and Sarah watched the hail pound their suburban roof for eleven minutes. When it was over, they sighed with relief—the house stood, the cars were garaged, and they felt safe. They filed their insurance claim the next day, certain they’d done everything right.
                    </p>
                    <p>
                      Eight weeks later, they sat across from their adjuster, hearing the words no homeowner expects after a disaster: <span className="text-[#D9534F] font-black underline underline-offset-4 decoration-2">“I’m sorry, but your claim has been denied.”</span>
                    </p>
                    <p>
                      The reason? Not the storm. Not the damage. Not the policy. It was a single unchecked box on a form Sarah had filled out in a rush four years prior—a forgotten mention of a minor roof leak that had been repaired and long forgotten. 
                    </p>
                    <p className="text-xl text-[#0F2C4D] font-bold italic">A small omission. A total denial.</p>
                  </section>

                  {/* Section Break with Icons */}
                  <div className="flex items-center gap-6 py-12 justify-center opacity-40">
                    <div className="h-px bg-slate-200 flex-grow" />
                    <div className="flex gap-4">
                      <FileText size={20} className="text-[#5B7B9D]" />
                      <PenTool size={20} className="text-[#5B7B9D]" />
                      <ShieldAlert size={20} className="text-[#5B7B9D]" />
                    </div>
                    <div className="h-px bg-slate-200 flex-grow" />
                  </div>

                  <section className="space-y-10">
                    <h2 className="text-4xl font-serif font-black text-[#0F2C4D] tracking-tight">Paperwork Isn’t Bureaucracy—It’s the Battlefield</h2>
                    <p>
                      Most of us think of insurance claims in moments of drama: the wind, the water, the fire. We document the event. But insurers adjudicate the paperwork. The reality is this: Your claim isn’t settled by the damage you sustained. It’s settled by the evidence you submit.
                    </p>
                    <p>
                      In that space between what happened and what you can prove lies a minefield of tiny, costly details.
                    </p>
                  </section>

                  {/* LARGE PULL QUOTE */}
                  <div className="py-24 border-y-2 border-slate-100 my-24 text-center px-12 relative">
                     <Quote size={80} className="text-[#5B7B9D]/10 absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
                     <blockquote className="text-4xl md:text-6xl font-serif font-bold text-[#0F2C4D] italic leading-[1.1] mb-10 relative z-10">
                       "Insurance is a contract of utmost good faith. But in practice, it’s a game of documentation. The better your paperwork, the fairer your fight."
                     </blockquote>
                     <cite className="text-xs font-black uppercase tracking-[0.4em] text-[#5B7B9D] font-sans">— FORMER SENIOR ADJUSTER (14 YRS)</cite>
                  </div>

                  {/* KEY INSIGHT BOX */}
                  <div className="bg-[#F2F1E8] rounded-[3rem] p-12 md:p-16 border border-slate-200 my-20 shadow-sm relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:scale-110 transition-transform">
                      <Zap size={120} className="text-[#0F2C4D]" />
                    </div>
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 text-[#5B7B9D] font-black text-[10px] uppercase tracking-widest mb-8">
                        <Zap size={18} fill="currentColor" />
                        Forensic Protip
                      </div>
                      <h3 className="text-3xl font-serif font-black text-[#0F2C4D] mb-6">The "Adjective" Trap</h3>
                      <p className="text-slate-600 leading-relaxed mb-8 text-lg font-medium">
                        Using emotional language like "devastating" or "terrible" tells an adjuster how you feel, but it gives carrier software zero data points. Instead, use technical indicators: <span className="bg-[#D9534F]/10 text-[#D9534F] px-1 font-black">"Kinetic impact"</span>, <span className="bg-[#D9534F]/10 text-[#D9534F] px-1 font-black">"Lateral displacement"</span>, or <span className="bg-[#D9534F]/10 text-[#D9534F] px-1 font-black">"Mechanical fracture"</span>.
                      </p>
                      <div className="flex items-center gap-2 text-[11px] font-black uppercase text-[#D9534F] tracking-[0.2em]">
                        <AlertCircle size={14} /> Alignment with Xactimate Codes is Critical
                      </div>
                    </div>
                  </div>

                  <section className="space-y-10">
                    <h2 className="text-4xl font-serif font-black text-[#0F2C4D] tracking-tight">The Three Silent Killers</h2>
                    <p>Through our forensic audits, we’ve seen three categories of “small” mistakes that disproportionately sink settlements.</p>
                    
                    <div className="grid gap-12 my-16">
                      <div className="flex gap-8 group">
                         <div className="w-16 h-16 bg-[#0F2C4D] text-white rounded-2xl flex items-center justify-center shrink-0 font-serif font-black text-2xl shadow-xl group-hover:scale-110 transition-transform">1</div>
                         <div>
                            <h4 className="text-2xl font-black text-[#0F2C4D] mb-4">The Timeline Tangle</h4>
                            <p className="text-lg text-slate-500 leading-relaxed">Inconsistent dates across forms, receipts, and logs. A family lost $8,300 because their “date of displacement” varied by two days between their form and their hotel receipts.</p>
                         </div>
                      </div>
                      <div className="flex gap-8 group">
                         <div className="w-16 h-16 bg-[#0F2C4D] text-white rounded-2xl flex items-center justify-center shrink-0 font-serif font-black text-2xl shadow-xl group-hover:scale-110 transition-transform">2</div>
                         <div>
                            <h4 className="text-2xl font-black text-[#0F2C4D] mb-4">The Description Disconnect</h4>
                            <p className="text-lg text-slate-500 leading-relaxed">Writing “roof damaged” instead of “23 asphalt shingles on northwest plane exhibit granule loss consistent with 2″ hail.” Specificity forces a "Replace" code.</p>
                         </div>
                      </div>
                    </div>
                  </section>

                  {/* PLACEHOLDER IMAGE FOR DOCUMENT CLOSEUP */}
                  <div className="my-24 rounded-[2.5rem] overflow-hidden shadow-2xl bg-[#0F2C4D]/5 p-2">
                    <div className="aspect-video relative bg-slate-200 rounded-[2.2rem] overflow-hidden">
                       <img src="https://images.unsplash.com/photo-1586282391129-59a998bd3c7c?auto=format&fit=crop&q=80&w=1200" className="w-full h-full object-cover grayscale opacity-50" />
                       <div className="absolute inset-0 flex items-center justify-center flex-col text-center p-12">
                          <Search size={48} className="text-[#0F2C4D] mb-4 opacity-40" />
                          <p className="text-xs font-black uppercase tracking-widest text-[#0F2C4D]/60 max-w-xs">[Placeholder: Close-up of technical metadata on a claim document]</p>
                       </div>
                    </div>
                  </div>

                  <section className="space-y-10">
                    <h2 className="text-4xl font-serif font-black text-[#0F2C4D] tracking-tight">Conclusion: Facts Over Friction</h2>
                    <p>
                      At the end of the day, your adjuster is a professional with a heavy workload. They approve what they can justify to their software and their supervisors. When you provide an “Adjuster-Ready” record, you aren't just documenting damage—you are providing a path of least resistance for your own payout.
                    </p>
                    <p>
                      Don't let your recovery be defined by a forgotten detail.
                    </p>
                  </section>
                </>
              ) : (
                <div dangerouslySetInnerHTML={{ __html: post.content || post.lesson || post.hook }} />
              )}
            </div>
          </article>
        </div>

        {/* Editorial Sidebar */}
        <div className="lg:col-span-4 space-y-12">
          {/* THE BREAKOUT BOX - Paperwork Musts */}
          <div className="bg-[#0F2C4D] rounded-[2.5rem] p-12 text-white shadow-2xl sticky top-32">
             <div className="flex items-center gap-3 text-[#5B7B9D] font-black text-[11px] uppercase tracking-[0.2em] mb-8">
                <ListChecks size={18} />
                THE CORE PROTOCOL
             </div>
             <h3 className="text-3xl font-serif font-black mb-10 italic leading-[1.2]">3 Paperwork Musts to Prevent a Denial</h3>
             <div className="space-y-10 mb-12">
                {[
                  { t: "The DOL Lock", d: "Verify your Date of Loss against the nearest NOAA station *before* filing the claim." },
                  { t: "Metadata Seals", d: "Ensure every photo has EXIF data (GPS/Timestamp) embedded and active in your camera settings." },
                  { t: "Objective Labels", d: "Label photos by directional plane (e.g., 'North Elevation') to match Xactimate mapping." }
                ].map((item, i) => (
                  <div key={i} className="group cursor-default">
                     <h4 className="text-sm font-black text-[#5B7B9D] uppercase tracking-widest mb-2 group-hover:text-white transition-colors">{item.t}</h4>
                     <p className="text-[13px] text-white/60 leading-relaxed font-medium">{item.d}</p>
                  </div>
                ))}
             </div>
             <button 
                onClick={onTakeQuiz}
                className="w-full py-6 bg-[#D9534F] text-white rounded-2xl font-black text-sm hover:scale-[1.03] active:scale-[0.98] transition-all shadow-xl shadow-[#D9534F]/20 flex items-center justify-center gap-3"
             >
                Calculate My Score <ArrowRight size={18} />
             </button>
          </div>

          {/* Related Authority Box */}
          <div className="p-10 bg-[#F2F1E8] rounded-[2.5rem] border border-slate-200">
             <h4 className="text-xs font-black text-[#0F2C4D] uppercase tracking-[0.25em] mb-8 flex items-center gap-2">
                <Target size={14} className="text-[#5B7B9D]" />
                AUTHORITY SERIES
             </h4>
             <div className="space-y-10">
                <div className="group cursor-pointer">
                   <p className="text-[10px] font-black text-[#5B7B9D] uppercase tracking-widest mb-2">Lesson 1.4</p>
                   <h5 className="text-base font-bold text-[#0F2C4D] group-hover:text-[#D9534F] transition-colors leading-snug">The "Sudden and Accidental" Threshold: Why Wording Wins</h5>
                </div>
                <div className="group cursor-pointer pt-10 border-t border-slate-200">
                   <p className="text-[10px] font-black text-[#5B7B9D] uppercase tracking-widest mb-2">Forensic 3.0</p>
                   <h5 className="text-base font-bold text-[#0F2C4D] group-hover:text-[#D9534F] transition-colors leading-snug">GPS Triangulation: Proving Your Presence at the Date of Loss</h5>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Editorial Footer CTA Box */}
      <div className="bg-[#F2F1E8] border-t border-slate-200 py-32 mt-20">
        <div className="max-w-4xl mx-auto px-6 text-center">
           <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-slate-200 text-[#5B7B9D] text-[11px] font-black uppercase tracking-[0.3em] mb-12 shadow-sm">
              <Sparkles size={16} fill="currentColor" />
              THE LIGHTHOUSE ENGINE
           </div>
           <h2 className="text-5xl md:text-8xl font-serif font-black text-[#0F2C4D] mb-10 tracking-tighter leading-[0.9]">Measure your readiness.</h2>
           <p className="text-2xl text-slate-500 font-medium leading-relaxed mb-16 max-w-2xl mx-auto font-serif italic">
             Don't wait for a $400 check to realize your paperwork has gaps. Take the 2-minute diagnostic and secure your forensic moat.
           </p>
           <div className="flex flex-col sm:flex-row gap-8 justify-center">
             <button 
                onClick={onTakeQuiz}
                className="px-16 py-8 bg-[#0F2C4D] text-white rounded-3xl font-black text-xl hover:bg-slate-900 transition-all shadow-3xl shadow-slate-200 flex items-center justify-center gap-4"
              >
                Start the Paperwork Quiz
                <ArrowRight size={24} />
             </button>
             <button 
                onClick={() => onDownloadChecklist('vault')}
                className="px-16 py-8 bg-white border-2 border-[#5B7B9D] text-[#5B7B9D] rounded-3xl font-black text-xl hover:border-[#0F2C4D] hover:text-[#0F2C4D] transition-all"
              >
                Template Bundle
             </button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default BlogPostDetail;
