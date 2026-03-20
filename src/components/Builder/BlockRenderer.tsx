import type { Block, BlockContent } from '../../types/blocks';
import { HeroBlock } from '../Blocks/HeroBlock';
import { FeaturesBlock } from '../Blocks/FeaturesBlock';
import { PricingBlock } from '../Blocks/PricingBlock';
import { TestimonialsBlock } from '../Blocks/TestimonialsBlock';
import { CTABlock } from '../Blocks/CTABlock';
import { TextBlock } from '../Blocks/TextBlock';
import { ImageTextBlock } from '../Blocks/ImageTextBlock';
import type { HeroContent, FeaturesContent, PricingContent, TestimonialsContent, CTAContent, TextContent, ImageTextContent } from '../../types/blocks';

interface Props {
  block: Block;
  onChange: (content: BlockContent) => void;
  readOnly?: boolean;
}

export function BlockRenderer({ block, onChange, readOnly }: Props) {
  switch (block.type) {
    case 'hero':
      return <HeroBlock content={block.content as HeroContent} onChange={onChange} readOnly={readOnly} />;
    case 'features':
      return <FeaturesBlock content={block.content as FeaturesContent} onChange={onChange} readOnly={readOnly} />;
    case 'pricing':
      return <PricingBlock content={block.content as PricingContent} onChange={onChange} readOnly={readOnly} />;
    case 'testimonials':
      return <TestimonialsBlock content={block.content as TestimonialsContent} onChange={onChange} readOnly={readOnly} />;
    case 'cta':
      return <CTABlock content={block.content as CTAContent} onChange={onChange} readOnly={readOnly} />;
    case 'text':
      return <TextBlock content={block.content as TextContent} onChange={onChange} readOnly={readOnly} />;
    case 'image-text':
      return <ImageTextBlock content={block.content as ImageTextContent} onChange={onChange} readOnly={readOnly} />;
  }
}
