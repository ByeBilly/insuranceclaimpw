
import React, { useState } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import EmergencyActions from './components/EmergencyActions';
import GuideGrid from './components/GuideGrid';
import AIAssistant from './components/AIAssistant';
import ClaimDiagnostic from './components/ClaimDiagnostic';
import About from './components/About';
import BlogSection from './components/BlogSection';
import BlogPostDetail from './components/BlogPostDetail';
import DisclosureChecklist from './components/DisclosureChecklist';
import PaperworkQuiz from './components/PaperworkQuiz';
import TemplateLibrary from './components/TemplateLibrary';
import PremiumPacket from './components/PremiumPacket';
import CategoryShowcase from './components/CategoryShowcase';
import Marketplace from './components/Marketplace';
import ProductDetail from './components/ProductDetail';
import ReviewSubmission from './components/ReviewSubmission';
import ClaimLibrary from './components/ClaimLibrary';

// Import deep dive strategic components
import StrategicBlueprint from './components/StrategicBlueprint';
import DecisionTree from './components/DecisionTree';
import SprintLanding from './components/SprintLanding';
import PacketArchitecture from './components/PacketArchitecture';
import PremiumThresholds from './components/PremiumThresholds';
import QualityControl from './components/QualityControl';
import MarketPositioning from './components/MarketPositioning';
import PacketDesignSystem from './components/PacketDesignSystem';
import MarketingMoat from './components/MarketingMoat';
import DamageNarratives from './components/DamageNarratives';
import ForensicProtocol from './components/ForensicProtocol';
import AnalysisPrompt from './components/AnalysisPrompt';
import FulfillmentSOP from './components/FulfillmentSOP';
import PainPoints from './components/PainPoints';
import LegalDisclaimers from './components/LegalDisclaimers';
import PricingAnalysis from './components/PricingAnalysis';
import ObjectionsMasterlist from './components/ObjectionsMasterlist';
import AdjusterPerspective from './components/AdjusterPerspective';
import PremiumTier from './components/PremiumTier';

import { View, ClaimCategory, BlogPost, Product } from './types';
import { Shield, BookOpen, Download, Mail, Terminal, Activity, ShoppingBag, Library } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setCurrentView] = useState<View>(View.Home);
  const [selectedCategory, setSelectedCategory] = useState<ClaimCategory | 'All'>('All');
  const [activePost, setActivePost] = useState<BlogPost | null>(null);
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);

  const handleCategorySelect = (category: ClaimCategory) => {
    setSelectedCategory(category);
    setCurrentView(View.Guides);
  };

  const handlePostClick = (post: BlogPost) => {
    setActivePost(post);
    setCurrentView(View.BlogPost);
    window.scrollTo(0, 0);
  };

  const handleProductClick = (product: Product) => {
    setActiveProduct(product);
    setCurrentView(View.ProductDetail);
    window.scrollTo(0, 0);
  };

  const renderContent = () => {
    switch (currentView) {
      case View.Home:
        return (
          <>
            <Hero 
              onExploreGuides={() => setCurrentView(View.Library)} 
              onStartAudit={() => setCurrentView(View.PaperworkQuiz)} 
            />
            
            <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-8 -mt-20 relative z-20">
              <button onClick={() => setCurrentView(View.Library)} className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 text-left hover:border-blue-500 hover:shadow-2xl transition-all group">
                <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><Library className="text-blue-600" size={28} /></div>
                <h3 className="text-2xl font-black mb-3">Document Library</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">Find your scenario-driven path through templates, guides, and real-user success stories.</p>
              </button>
              <button onClick={() => setCurrentView(View.Marketplace)} className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 text-left hover:border-blue-500 hover:shadow-2xl transition-all group">
                <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><ShoppingBag className="text-blue-600" size={28} /></div>
                <h3 className="text-2xl font-black mb-3">Template Vault</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">Instant access to professional checklists, photo logs, and adjuster call scripts.</p>
              </button>
              <button onClick={() => setCurrentView(View.PaperworkQuiz)} className="bg-white p-10 rounded-[2.5rem] shadow-xl border border-slate-100 text-left hover:border-blue-500 hover:shadow-2xl transition-all group">
                <div className="bg-blue-50 w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"><Activity className="text-blue-600" size={28} /></div>
                <h3 className="text-2xl font-black mb-3">Claim Readiness Quiz</h3>
                <p className="text-slate-500 text-sm font-medium leading-relaxed">Get your "Paperwork Peace of Mind Score" in 2 minutes. Identify critical gaps in your evidence.</p>
              </button>
            </div>

            <EmergencyActions />
            <BlogSection featuredOnly onPostSelect={handlePostClick} onNavigate={() => setCurrentView(View.Blog)} />
            <CategoryShowcase onSelect={handleCategorySelect} />
            
            <div className="max-w-4xl mx-auto px-6 py-24">
              <div className="bg-slate-900 rounded-[3.5rem] p-12 md:p-20 text-white relative overflow-hidden text-center border border-slate-800 shadow-2xl">
                <h2 className="text-3xl md:text-5xl font-black mb-6">Documentation is Defense.</h2>
                <p className="text-slate-400 text-lg mb-10 max-w-2xl mx-auto">Access our Premium Evidence Packet for a technical audit of your photos and weather data cross-referencing.</p>
                <button onClick={() => setCurrentView(View.PremiumPacket)} className="px-10 py-5 bg-blue-600 text-white rounded-2xl font-black text-lg hover:bg-blue-500 transition-all shadow-xl shadow-blue-500/20">
                  View the $97 Evidence Pack
                </button>
              </div>
            </div>
          </>
        );
      case View.Library:
        return <ClaimLibrary onNavigateToQuiz={() => setCurrentView(View.PaperworkQuiz)} onSelectGuide={(id) => console.log('View Guide:', id)} />;
      case View.Marketplace:
        return <Marketplace onSelectProduct={handleProductClick} />;
      case View.ProductDetail:
        return activeProduct ? (
          <ProductDetail 
            product={activeProduct} 
            onBack={() => setCurrentView(View.Marketplace)} 
            onSubmitReview={() => setCurrentView(View.ReviewSubmission)}
          />
        ) : <Marketplace onSelectProduct={handleProductClick} />;
      case View.ReviewSubmission:
        return <ReviewSubmission onBack={() => setCurrentView(View.Marketplace)} />;
      case View.Guides:
        return <GuideGrid initialCategory={selectedCategory === 'All' ? undefined : selectedCategory} />;
      case View.Templates:
        return <TemplateLibrary />;
      case View.Blog:
        return <BlogSection onPostSelect={handlePostClick} />;
      case View.BlogPost:
        return activePost ? (
          <BlogPostDetail 
            post={activePost} 
            onBack={() => setCurrentView(View.Blog)} 
            onDownloadChecklist={(id) => setCurrentView(View.DisclosureChecklist)}
            onTakeQuiz={() => setCurrentView(View.PaperworkQuiz)}
          />
        ) : <BlogSection onPostSelect={handlePostClick} />;
      case View.DisclosureChecklist:
        return <DisclosureChecklist onBack={() => setCurrentView(View.Blog)} />;
      case View.PaperworkQuiz:
        return <PaperworkQuiz onComplete={() => setCurrentView(View.Home)} />;
      case View.AIAssistant:
        return <AIAssistant onNavigateToGuides={handleCategorySelect} />;
      case View.Diagnostic:
        return <ClaimDiagnostic onComplete={() => setCurrentView(View.Home)} />;
      case View.PremiumPacket:
        return <PremiumPacket />;
      case View.About:
        return <About />;
      // Strategic Blueprint and Deep Dive Views
      case View.StrategicBlueprint:
        return <StrategicBlueprint onSelectView={setCurrentView} />;
      case View.DecisionTree:
        return <DecisionTree />;
      case View.SprintLanding:
        return <SprintLanding />;
      case View.PacketArchitecture:
        return <PacketArchitecture />;
      case View.PremiumThresholds:
        return <PremiumThresholds />;
      case View.QualityControl:
        return <QualityControl />;
      case View.MarketPositioning:
        return <MarketPositioning />;
      case View.PacketDesignSystem:
        return <PacketDesignSystem />;
      case View.MarketingMoat:
        return <MarketingMoat />;
      case View.DamageNarratives:
        return <DamageNarratives />;
      case View.ForensicProtocol:
        return <ForensicProtocol />;
      case View.AnalysisPrompt:
        return <AnalysisPrompt />;
      case View.FulfillmentSOP:
        return <FulfillmentSOP />;
      case View.PainPoints:
        return <PainPoints />;
      case View.LegalDisclaimers:
        return <LegalDisclaimers />;
      case View.PricingAnalysis:
        return <PricingAnalysis />;
      case View.ObjectionsMasterlist:
        return <ObjectionsMasterlist />;
      case View.AdjusterPerspective:
        return <AdjusterPerspective />;
      case View.PremiumTier:
        return <PremiumTier />;
      default:
        return <Hero onExploreGuides={() => setCurrentView(View.Library)} onStartAudit={() => setCurrentView(View.Diagnostic)} />;
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col selection:bg-blue-100">
      <Header currentView={currentView} setView={setCurrentView} />
      <main className="flex-grow">
        {renderContent()}
      </main>
      <footer className="bg-slate-950 border-t border-slate-900 py-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-2">
              <div className="flex items-center gap-3 mb-8 text-white font-black text-2xl tracking-tighter cursor-pointer" onClick={() => setCurrentView(View.Home)}>
                <Shield className="w-10 h-10 text-blue-600" />
                INSURANCECLAIM<span className="text-blue-600">PAPERWORK.COM</span>
              </div>
              <p className="text-slate-500 font-medium leading-relaxed max-w-sm">
                Providing homeowners with the tools and data they need to navigate insurance claims with clarity and confidence.
              </p>
            </div>
            <div>
              <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">Vault</h4>
              <ul className="space-y-4 text-slate-500 text-sm font-bold">
                <li><button onClick={() => setCurrentView(View.Library)} className="hover:text-blue-500">Document Library</button></li>
                <li><button onClick={() => setCurrentView(View.Marketplace)} className="hover:text-blue-500">Marketplace</button></li>
                <li><button onClick={() => setCurrentView(View.Blog)} className="hover:text-blue-500">Blog & News</button></li>
                <li><button onClick={() => setCurrentView(View.PaperworkQuiz)} className="hover:text-blue-600">Readiness Quiz</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-black uppercase tracking-widest text-xs mb-8">About</h4>
              <ul className="space-y-4 text-slate-500 text-sm font-bold">
                <li><button onClick={() => setCurrentView(View.About)} className="hover:text-blue-500">Our Mission</button></li>
                <li><button onClick={() => setCurrentView(View.StrategicBlueprint)} className="hover:text-blue-500 flex items-center gap-2 italic">
                  <Terminal size={14} /> System Manual
                </button></li>
              </ul>
            </div>
          </div>
          <div className="pt-12 border-t border-slate-900 text-center">
            <p className="text-xs text-slate-600 font-medium">&copy; 2025 InsuranceClaimPaperwork.com. All rights reserved. Not legal advice.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
