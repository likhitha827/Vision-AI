export type ScreenId = 'home' | 'studio' | 'features' | 'pricing' | 'docs' | 'about';

export interface BoundingBox {
  ymin: number;
  xmin: number;
  ymax: number;
  xmax: number;
}

export interface DetectedObject {
  label: string;
  confidence: number;
  attributes?: string;
  boundingBox?: BoundingBox;
}

export interface ColorPaletteItem {
  hex: string;
  name: string;
  percentage: number;
}

export interface VisionAnalysis {
  deepCaption: string;
  basicCaption: string;
  comparison: {
    basicDetail: string;
    multimodalPerception: string;
  };
  objects: DetectedObject[];
  colorPalette: ColorPaletteItem[];
  accessibilityAltText: string;
  emotionalTone: string;
  technicalTags: string[];
  confidenceScore: number;
  processingTimeMs?: number;
}

export interface SampleImage {
  id: string;
  title: string;
  category: string;
  url: string;
  thumbnail: string;
  defaultAnalysis: VisionAnalysis;
}

export interface PricingPlan {
  id: string;
  name: string;
  badge?: string;
  description: string;
  monthlyPrice: number;
  annualPrice: number;
  features: string[];
  highlight?: boolean;
  ctaText: string;
  quota: string;
  concurrency: string;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  tagline: string;
  image: string;
  bio: string;
  expertise: string[];
}

export interface ScreenMetadata {
  id: ScreenId;
  title: string;
  shortName: string;
  description: string;
  badge: string;
  iconName: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
  imageAttached?: string;
}
