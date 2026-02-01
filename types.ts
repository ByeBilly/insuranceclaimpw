
export type ClaimCategory = 
  | 'Domestic Motor'
  | 'Household'
  | 'Commercial Motor'
  | 'Travel'
  | 'Fire & ISR'
  | 'Consumer Credit'
  | 'Employers Liability'
  | 'Public/Product Liability'
  | 'Marine'
  | 'Professional Indemnity'
  | 'CTP Motor'
  | 'Aviation'
  | 'General';

export type BlogCategory = 
  | 'Success Stories'
  | 'Claim Denial Lessons'
  | 'Strange but True'
  | 'Paperwork Deep Dives'
  | 'Authority Lessons';

export interface Review {
  id: string;
  author: string;
  rating: number;
  title: string;
  story: string;
  date: string;
  verified: boolean;
  carrier?: string;
}

export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  rating: number;
  reviewCount: number;
  category: 'Storm' | 'Fire/Water' | 'Theft' | 'Mold' | 'General';
  stage: 'Documentation' | 'Appeal' | 'Final Proof';
  description: string;
  features: string[];
  image: string;
  reviews: Review[];
  isFree?: boolean;
}

export interface BlogPost {
  id: string;
  title: string;
  category: BlogCategory;
  date: string;
  image: string;
  hook: string;
  content?: string;
  lesson?: string;
  metaDesc?: string;
  tags?: string[];
  checklistId?: string;
}

export enum View {
  Home = 'home',
  Library = 'library',
  Guides = 'guides',
  Templates = 'templates',
  Marketplace = 'marketplace',
  ProductDetail = 'product-detail',
  ReviewSubmission = 'review-submission',
  Blog = 'blog',
  BlogPost = 'blog-post',
  AIAssistant = 'ai-assistant',
  Diagnostic = 'diagnostic',
  PremiumPacket = 'premium-packet',
  About = 'about',
  Contact = 'contact',
  DisclosureChecklist = 'disclosure-checklist',
  PaperworkQuiz = 'paperwork-quiz',
  // Strategic Blueprint and Internal Deep Dive Views
  StrategicBlueprint = 'strategic-blueprint',
  DecisionTree = 'decision-tree',
  SprintLanding = 'sprint-landing',
  PacketArchitecture = 'packet-architecture',
  PremiumThresholds = 'premium-thresholds',
  QualityControl = 'quality-control',
  MarketPositioning = 'market-positioning',
  PacketDesignSystem = 'packet-design-system',
  MarketingMoat = 'marketing-moat',
  DamageNarratives = 'damage-narratives',
  ForensicProtocol = 'forensic-protocol',
  AnalysisPrompt = 'analysis-prompt',
  FulfillmentSOP = 'fulfillment-sop',
  PainPoints = 'pain-points',
  LegalDisclaimers = 'legal-disclaimers',
  PricingAnalysis = 'pricing-analysis',
  ObjectionsMasterlist = 'objections-masterlist',
  AdjusterPerspective = 'adjuster-perspective',
  PremiumTier = 'premium-tier'
}
