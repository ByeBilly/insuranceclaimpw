
import React, { useState } from 'react';
import { ArrowLeft, Star, UploadCloud, ShieldCheck, Mail, ArrowRight, Lock, CheckCircle, Info } from 'lucide-react';

interface ReviewSubmissionProps {
  onBack: () => void;
}

const ReviewSubmission: React.FC<ReviewSubmissionProps> = ({ onBack }) => {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="bg-[#F8F5F0] min-h-screen py-32 px-6 flex items-center justify-center">
        <div className="max-w-xl text-center">
          <div className="w-24 h-24 bg-white text-emerald-500 rounded-full flex items-center justify-center mx-auto mb-10 shadow-xl border border-emerald-50">
             <CheckCircle size={48} />
          </div>
          <h1 className="text-4xl font-serif font-black text-[#0F2C4D] mb-6">Story Submitted.</h1>
          <p className="text-xl text-slate-500 font-serif italic mb-12">
            Thank you for helping the community. Our team will verify your purchase and anonymize any sensitive details before publishing your success.
          </p>
          <button 
            onClick={onBack}
            className="px-12 py-5 bg-[#0F2C4D] text-white rounded-2xl font-black text-lg hover:scale-[1.03] transition-all"
          >
            Return to Vault
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F5F0] min-h-screen py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[#6C757D] hover:text-[#0F2C4D] font-black text-xs uppercase tracking-[0.3em] mb-12 transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to templates
        </button>

        <div className="bg-white rounded-[3rem] p-12 md:p-20 shadow-xl border border-slate-200">
           <div className="text-center mb-16">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#F8F5F0] border border-slate-200 text-[#3A7CA5] text-[10px] font-black uppercase tracking-widest mb-6">
                 <ShieldCheck size={14} />
                 The Lighthouse Community
              </div>
              <h1 className="text-4xl md:text-5xl font-serif font-black text-[#0F2C4D] mb-6 tracking-tight">Share Your Success.</h1>
              <p className="text-lg text-slate-500 font-serif italic">
                Did our templates help you get a fair settlement? Your story could be the catalyst for another homeowner's recovery.
              </p>
           </div>

           <form onSubmit={handleSubmit} className="space-y-12">
              {/* Rating */}
              <div className="text-center">
                 <p className="text-xs font-black uppercase tracking-[0.2em] text-[#0F2C4D] mb-6">Overall Rating</p>
                 <div className="flex justify-center gap-3">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        className="transition-all hover:scale-110"
                        onMouseEnter={() => setHover(star)}
                        onMouseLeave={() => setHover(0)}
                        onClick={() => setRating(star)}
                      >
                        <Star 
                          size={48} 
                          className={`${(hover || rating) >= star ? 'text-amber-500' : 'text-slate-100'}`} 
                          fill="currentColor" 
                        />
                      </button>
                    ))}
                 </div>
              </div>

              {/* Text Fields */}
              <div className="space-y-8">
                 <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">Review Title</label>
                    <input 
                      required
                      placeholder="e.g. Reversed a $12k denial with the storm packet"
                      className="w-full px-8 py-5 bg-[#F8F5F0] border border-slate-200 rounded-2xl focus:ring-2 focus:ring-[#3A7CA5] focus:outline-none font-medium"
                    />
                 </div>
                 <div>
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 mb-3 block">The Success Story</label>
                    <textarea 
                      required
                      rows={6}
                      placeholder="Tell us what happened. Which carrier were you fighting? What detail made the difference?"
                      className="w-full px-8 py-5 bg-[#F8F5F0] border border-slate-200 rounded-2xl focus:ring-2 focus:ring-[#3A7CA5] focus:outline-none font-medium resize-none"
                    />
                 </div>
              </div>

              {/* Photo Upload */}
              <div className="p-10 border-2 border-dashed border-slate-200 rounded-[2rem] text-center hover:bg-[#F8F5F0] transition-all cursor-pointer group">
                 <UploadCloud size={40} className="text-slate-300 mx-auto mb-4 group-hover:text-[#3A7CA5] transition-colors" />
                 <h4 className="text-sm font-bold text-[#0F2C4D] mb-1">Optional: Upload Evidence Photo</h4>
                 <p className="text-[10px] text-slate-400 uppercase font-black tracking-widest">A photo of your organized claim file (We will anonymize this)</p>
              </div>

              {/* Compliance Note */}
              <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 flex gap-4">
                 {/* Added missing Info icon import from lucide-react */}
                 <Info size={20} className="text-[#3A7CA5] shrink-0" />
                 <p className="text-[11px] text-slate-500 leading-relaxed font-medium">
                   Moderation Note: We verify all purchases via email before publishing. We may anonymize names and specific addresses for privacy but keep carrier names for community insight.
                 </p>
              </div>

              <button 
                type="submit"
                className="w-full py-6 bg-[#0F2C4D] text-white rounded-2xl font-black text-xl hover:scale-[1.02] active:scale-[0.98] transition-all shadow-2xl flex items-center justify-center gap-4"
              >
                Submit Success Story
                <ArrowRight size={24} />
              </button>

              <div className="flex justify-center gap-8 text-[10px] font-black text-slate-400 uppercase tracking-widest pt-8 border-t border-slate-100">
                 <div className="flex items-center gap-2"><Lock size={14} className="text-emerald-500" /> Secure Submission</div>
                 <div className="flex items-center gap-2"><Mail size={14} className="text-blue-500" /> Human Moderation</div>
              </div>
           </form>
        </div>
      </div>
    </div>
  );
};

export default ReviewSubmission;
