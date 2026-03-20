export type BlockType =
  | 'hero'
  | 'features'
  | 'pricing'
  | 'testimonials'
  | 'cta'
  | 'text'
  | 'image-text';

export interface HeroContent {
  heading: string;
  subheading: string;
  buttonText: string;
  backgroundGradient: string;
}

export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export interface FeaturesContent {
  heading: string;
  features: Feature[];
}

export interface PricingTier {
  name: string;
  price: string;
  period: string;
  features: string[];
  buttonText: string;
  highlighted: boolean;
}

export interface PricingContent {
  heading: string;
  tiers: PricingTier[];
}

export interface Testimonial {
  quote: string;
  author: string;
  role: string;
  avatar: string;
}

export interface TestimonialsContent {
  heading: string;
  testimonials: Testimonial[];
}

export interface CTAContent {
  heading: string;
  description: string;
  buttonText: string;
  backgroundColor: string;
}

export interface TextContent {
  heading: string;
  body: string;
}

export interface ImageTextContent {
  heading: string;
  body: string;
  imageUrl: string;
  imageAlt: string;
  imagePosition: 'left' | 'right';
}

export type BlockContent =
  | HeroContent
  | FeaturesContent
  | PricingContent
  | TestimonialsContent
  | CTAContent
  | TextContent
  | ImageTextContent;

export interface Block {
  id: string;
  type: BlockType;
  content: BlockContent;
}
