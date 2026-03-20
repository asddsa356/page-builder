import type { Block, HeroContent, FeaturesContent, PricingContent, TestimonialsContent, CTAContent, TextContent, ImageTextContent } from '../types/blocks';

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderHero(content: HeroContent): string {
  return `
  <section style="background: linear-gradient(135deg, #4f46e5, #7c3aed); color: white; padding: 80px 20px; text-align: center;">
    <h1 style="font-size: 3rem; font-weight: 800; margin-bottom: 16px;">${escapeHtml(content.heading)}</h1>
    <p style="font-size: 1.25rem; opacity: 0.9; margin-bottom: 32px; max-width: 600px; margin-left: auto; margin-right: auto;">${escapeHtml(content.subheading)}</p>
    <a href="#" style="display: inline-block; background: white; color: #4f46e5; padding: 14px 32px; border-radius: 8px; font-weight: 600; text-decoration: none; font-size: 1.1rem;">${escapeHtml(content.buttonText)}</a>
  </section>`;
}

function renderFeatures(content: FeaturesContent): string {
  const items = content.features
    .map(
      (f) => `
      <div style="text-align: center; padding: 24px;">
        <div style="font-size: 2.5rem; margin-bottom: 12px;">${escapeHtml(f.icon)}</div>
        <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 8px;">${escapeHtml(f.title)}</h3>
        <p style="color: #6b7280;">${escapeHtml(f.description)}</p>
      </div>`
    )
    .join('');

  return `
  <section style="padding: 64px 20px; max-width: 1100px; margin: 0 auto;">
    <h2 style="font-size: 2rem; font-weight: 700; text-align: center; margin-bottom: 48px;">${escapeHtml(content.heading)}</h2>
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px;">
      ${items}
    </div>
  </section>`;
}

function renderPricing(content: PricingContent): string {
  const tiers = content.tiers
    .map(
      (t) => `
      <div style="border: ${t.highlighted ? '2px solid #4f46e5' : '1px solid #e5e7eb'}; border-radius: 12px; padding: 32px; text-align: center; ${t.highlighted ? 'transform: scale(1.05); box-shadow: 0 10px 40px rgba(79,70,229,0.15);' : ''}">
        <h3 style="font-size: 1.25rem; font-weight: 600; margin-bottom: 8px;">${escapeHtml(t.name)}</h3>
        <div style="margin-bottom: 24px;">
          <span style="font-size: 2.5rem; font-weight: 800;">${escapeHtml(t.price)}</span>
          <span style="color: #6b7280;">${escapeHtml(t.period)}</span>
        </div>
        <ul style="list-style: none; padding: 0; margin-bottom: 24px;">
          ${t.features.map((f) => `<li style="padding: 8px 0; border-bottom: 1px solid #f3f4f6;">✓ ${escapeHtml(f)}</li>`).join('')}
        </ul>
        <a href="#" style="display: inline-block; background: ${t.highlighted ? '#4f46e5' : '#f3f4f6'}; color: ${t.highlighted ? 'white' : '#1f2937'}; padding: 12px 28px; border-radius: 8px; font-weight: 600; text-decoration: none;">${escapeHtml(t.buttonText)}</a>
      </div>`
    )
    .join('');

  return `
  <section style="padding: 64px 20px; max-width: 1100px; margin: 0 auto;">
    <h2 style="font-size: 2rem; font-weight: 700; text-align: center; margin-bottom: 48px;">${escapeHtml(content.heading)}</h2>
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px; align-items: center;">
      ${tiers}
    </div>
  </section>`;
}

function renderTestimonials(content: TestimonialsContent): string {
  const cards = content.testimonials
    .map(
      (t) => `
      <div style="background: #f9fafb; border-radius: 12px; padding: 32px;">
        <p style="font-style: italic; margin-bottom: 16px; color: #374151;">"${escapeHtml(t.quote)}"</p>
        <div style="display: flex; align-items: center; gap: 12px;">
          <span style="font-size: 2rem;">${escapeHtml(t.avatar)}</span>
          <div>
            <div style="font-weight: 600;">${escapeHtml(t.author)}</div>
            <div style="color: #6b7280; font-size: 0.875rem;">${escapeHtml(t.role)}</div>
          </div>
        </div>
      </div>`
    )
    .join('');

  return `
  <section style="padding: 64px 20px; max-width: 1100px; margin: 0 auto;">
    <h2 style="font-size: 2rem; font-weight: 700; text-align: center; margin-bottom: 48px;">${escapeHtml(content.heading)}</h2>
    <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 32px;">
      ${cards}
    </div>
  </section>`;
}

function renderCTA(content: CTAContent): string {
  return `
  <section style="background: #4f46e5; color: white; padding: 64px 20px; text-align: center;">
    <h2 style="font-size: 2rem; font-weight: 700; margin-bottom: 16px;">${escapeHtml(content.heading)}</h2>
    <p style="font-size: 1.125rem; opacity: 0.9; margin-bottom: 32px; max-width: 500px; margin-left: auto; margin-right: auto;">${escapeHtml(content.description)}</p>
    <a href="#" style="display: inline-block; background: white; color: #4f46e5; padding: 14px 32px; border-radius: 8px; font-weight: 600; text-decoration: none;">${escapeHtml(content.buttonText)}</a>
  </section>`;
}

function renderText(content: TextContent): string {
  return `
  <section style="padding: 64px 20px; max-width: 800px; margin: 0 auto;">
    <h2 style="font-size: 2rem; font-weight: 700; margin-bottom: 16px;">${escapeHtml(content.heading)}</h2>
    <p style="color: #374151; line-height: 1.75; font-size: 1.1rem;">${escapeHtml(content.body)}</p>
  </section>`;
}

function renderImageText(content: ImageTextContent): string {
  const imgFirst = content.imagePosition === 'left';
  const imgHtml = `<img src="${escapeHtml(content.imageUrl)}" alt="${escapeHtml(content.imageAlt)}" style="width: 100%; border-radius: 12px; object-fit: cover;" />`;
  const textHtml = `
    <div>
      <h2 style="font-size: 2rem; font-weight: 700; margin-bottom: 16px;">${escapeHtml(content.heading)}</h2>
      <p style="color: #374151; line-height: 1.75; font-size: 1.1rem;">${escapeHtml(content.body)}</p>
    </div>`;

  return `
  <section style="padding: 64px 20px; max-width: 1100px; margin: 0 auto;">
    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 48px; align-items: center;">
      ${imgFirst ? imgHtml + textHtml : textHtml + imgHtml}
    </div>
  </section>`;
}

function renderBlock(block: Block): string {
  switch (block.type) {
    case 'hero':
      return renderHero(block.content as HeroContent);
    case 'features':
      return renderFeatures(block.content as FeaturesContent);
    case 'pricing':
      return renderPricing(block.content as PricingContent);
    case 'testimonials':
      return renderTestimonials(block.content as TestimonialsContent);
    case 'cta':
      return renderCTA(block.content as CTAContent);
    case 'text':
      return renderText(block.content as TextContent);
    case 'image-text':
      return renderImageText(block.content as ImageTextContent);
  }
}

export function exportToHTML(blocks: Block[]): string {
  const sections = blocks.map(renderBlock).join('\n');

  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Landing Page</title>
  <style>
    * { margin: 0; padding: 0; box-sizing: border-box; }
    body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; color: #1f2937; }
    img { max-width: 100%; height: auto; }
    @media (max-width: 768px) {
      [style*="grid-template-columns: repeat(3"] { grid-template-columns: 1fr !important; }
      [style*="grid-template-columns: 1fr 1fr"] { grid-template-columns: 1fr !important; }
    }
  </style>
</head>
<body>
${sections}
</body>
</html>`;
}
