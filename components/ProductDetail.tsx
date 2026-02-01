
import React, { useState } from 'react';
import { 
  ArrowLeft, Star, ShieldCheck, CheckCircle2, ShoppingBag, 
  ArrowRight, Clock, FileText, Lock, MessageSquare, Info, 
  HelpCircle, ChevronDown, ChevronUp, Quote, Sparkles, CheckCircle
} from 'lucide-react';
import { Product, Review } from '../types';

interface ProductDetailProps {
  product: Product;
  onBack: () => void;
  onSubmitReview?: () => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onBack, onSubmitReview }) => {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const faqs = [
    {
      q: "Is this attorney-reviewed?",
      a: "Yes. All templates in the Vault are drafted by insurance professionals and reviewed for statutory compliance to ensure they meet carrier requirements."
    },
    {
      q: "What format are the files?",
      a: "You will receive high-resolution, editable Word/Excel documents and fillable PDF versions of all tools included in the pack."
    },
    {
      q: "What if the adjuster rejects this?",
      a: "Our templates use the exact forensic language required by carrier software like Xactimate. If an adjuster rejects the format, our team will provide guidance on why."
    },
    {
      q: "Is there a refund policy?",
      a: "We offer a 30-Day Satisfaction Guarantee. If these tools don't improve the clarity of your claim file, we'll issue a full refund."
    }
  ];

  return (
    <div className="bg-[#F8F5F0] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <button 
          onClick={onBack}
          className="flex items-center gap-2 text-[#6C757D] hover:text-[#0F2C4D] font-black text-xs uppercase tracking-[0.3em] mb-12 transition-colors group"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          The Paperwork Vault
        </button>

        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Main Info */}
          <div className="lg:col-span-8 space-y-12">
            <div className="bg-white rounded-[3rem] p-12 shadow-sm border border-slate-200">
               <div className="aspect-video rounded-[2rem] overflow-hidden mb-12 bg-slate-100 border border-slate-100">
                  <img src={product.image} className="w-full h-full object-cover" alt={product.name} />
               </div>
               
               <h1 className="text-4xl md:text-6xl font-serif font-black text-[#0F2C4D] mb-6 leading-tight">
                  {product.name}
               </h1>
               <p className="text-2xl text-slate-500 font-serif italic mb-12">
                  {product.subtitle}
               </p>

               <div className="prose prose-slate max-w-none mb-16">
                  <h3 className="text-xl font-black uppercase tracking-widest text-[#0F2C4D] mb-6">Why you need this</h3>
                  <p className="text-lg text-slate-600 leading-relaxed font-medium">
                    {product.description}
                  </p>
               </div>

               <div className="grid md:grid-cols-2 gap-6">
                  {product.features.map((f, i) => (
                    <div key={i} className="flex gap-4 p-6 bg-[#F8F5F0] rounded-2xl border border-slate-200">
                       <CheckCircle2 size={20} className="text-[#3A7CA5] shrink-0" />
                       <span className="text-sm font-bold text-[#0F2C4D]">{f}</span>
                    </div>
                  ))}
               </div>
            </div>

            {/* Reviews Section */}
            <div className="bg-white rounded-[3rem] p-12 shadow-sm border border-slate-200" id="reviews">
               <div className="flex justify-between items-end mb-16">
                  <div>
                     <h3 className="text-3xl font-serif font-black text-[#0F2C4D] mb-2">Success Stories</h3>
                     <p className="text-slate-500 font-medium">Verified outcomes from fellow homeowners.</p>
                  </div>
                  <div className="text-right">
                     <div className="flex items-center justify-end gap-1 text-amber-500 mb-2">
                        {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
                     </div>
                     <p className="text-sm font-black text-[#0F2C4D] uppercase tracking-widest">4.9 Average Rating</p>
                  </div>
               </div>

               <div className="space-y-10">
                  {product.reviews.map(review => (
                    <div key={review.id} className="p-10 bg-[#F8F5F0] rounded-[2rem] border border-slate-200">
                       <div className="flex justify-between items-start mb-6">
                          <div className="flex gap-1 text-amber-500">
                             {[...Array(5)].map((_, i) => <Star key={i} size={14} fill={i < review.rating ? "currentColor" : "none"} />)}
                          </div>
                          <span className="text-[10px] font-black text-emerald-600 uppercase tracking-widest flex items-center gap-1">
                             <ShieldCheck size={12} /> Verified Recovery
                          </span>
                       </div>
                       <h4 className="text-xl font-bold text-[#0F2C4D] mb-4">"{review.title}"</h4>
                       <p className="text-slate-500 leading-relaxed italic mb-8">
                          {review.story}
                       </p>
                       <div className="flex justify-between items-center pt-6 border-t border-slate-200 text-[10px] font-black uppercase tracking-widest text-[#3A7CA5]">
                          <span>{review.author}</span>
                          <span>Outcome: {review.carrier} Settlement Reversal</span>
                       </div>
                    </div>
                  ))}
               </div>

               <button 
                  onClick={onSubmitReview}
                  className="w-full mt-12 py-8 bg-white border-2 border-dashed border-slate-300 rounded-[2rem] text-slate-400 font-black text-sm uppercase tracking-widest hover:border-[#3A7CA5] hover:text-[#3A7CA5] transition-all"
               >
                  Share Your Success Story
               </button>
            </div>
          </div>

          {/* Checkout / Sidebar */}
          <div className="lg:col-span-4 space-y-8 sticky top-32">
             <div className="bg-[#0F2C4D] rounded-[3rem] p-12 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-10 opacity-5">
                   <ShoppingBag size={180} />
                </div>
                
                <div className="relative z-10">
                   <span className="text-[10px] font-black text-[#3A7CA5] uppercase tracking-[0.2em] mb-6 block">Digital toolkit</span>
                   <h2 className="text-3xl font-serif font-black mb-8 leading-tight">Secure your recovery now.</h2>
                   
                   <div className="flex items-baseline gap-2 mb-12">
                      <span className="text-6xl font-serif font-black">
                         {product.isFree ? 'FREE' : `$${product.price}`}
                      </span>
                      {!product.isFree && <span className="text-white/40 text-xs font-black uppercase tracking-widest">One-time payment</span>}
                   </div>

                   <button className="w-full py-6 bg-[#D9534F] text-white rounded-2xl font-black text-xl hover:scale-[1.03] active:scale-[0.98] transition-all shadow-xl shadow-[#D9534F]/20 flex items-center justify-center gap-4">
                      {product.isFree ? 'Download Free' : 'Unlock the Vault'}
                      <ArrowRight size={24} />
                   </button>

                   <div className="mt-12 space-y-4 pt-10 border-t border-white/10">
                      <div className="flex items-center gap-3 text-[11px] font-bold text-slate-400">
                         <Lock size={16} className="text-[#3A7CA5]" /> Secure 256-bit Download
                      </div>
                      <div className="flex items-center gap-3 text-[11px] font-bold text-slate-400">
                         <Clock size={16} className="text-[#3A7CA5]" /> Lifetime Access & Updates
                      </div>
                      <div className="flex items-center gap-3 text-[11px] font-bold text-slate-400">
                         <MessageSquare size={16} className="text-[#3A7CA5]" /> Email Support Included
                      </div>
                   </div>
                </div>
             </div>

             {/* Guarantee */}
             <div className="p-10 bg-white rounded-[2.5rem] border border-slate-200">
                <div className="flex items-center gap-2 text-[#D9534F] font-black text-[10px] uppercase tracking-widest mb-6">
                   <Sparkles size={16} fill="currentColor" />
                   THE LIGHTHOUSE GUARANTEE
                </div>
                <p className="text-sm font-bold text-[#0F2C4D] leading-relaxed italic mb-8">
                  "If these tools don't immediately clear the static in your claim conversation within 30 days, we'll issue a full refund—no questions asked."
                </p>
                <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-slate-400">
                   <CheckCircle size={14} className="text-emerald-500" /> 100% Risk-Free Download
                </div>
             </div>

             {/* FAQ Small */}
             <div className="space-y-4">
                <h4 className="text-xs font-black text-[#0F2C4D] uppercase tracking-[0.2em] mb-4">Common Questions</h4>
                {faqs.map((faq, i) => (
                  <div key={i} className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
                    <button 
                      onClick={() => setActiveFaq(activeFaq === i ? null : i)}
                      className="w-full p-6 text-left flex justify-between items-center group"
                    >
                      <span className="text-[13px] font-bold text-[#0F2C4D] group-hover:text-[#3A7CA5] transition-colors">{faq.q}</span>
                      {activeFaq === i ? <ChevronUp size={16} className="text-[#3A7CA5]" /> : <ChevronDown size={16} className="text-slate-300" />}
                    </button>
                    {activeFaq === i && (
                      <div className="px-6 pb-6 animate-in fade-in slide-in-from-top-1">
                        <p className="text-xs text-slate-500 leading-relaxed font-medium">
                          {faq.a}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
