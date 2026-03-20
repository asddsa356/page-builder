import type { PricingContent } from '../../types/blocks';
import { EditableText } from './EditableText';

interface Props {
  content: PricingContent;
  onChange: (content: PricingContent) => void;
  readOnly?: boolean;
}

export function PricingBlock({ content, onChange, readOnly }: Props) {
  const updateTier = (index: number, partial: Partial<PricingContent['tiers'][0]>) => {
    const tiers = content.tiers.map((t, i) => (i === index ? { ...t, ...partial } : t));
    onChange({ ...content, tiers });
  };

  return (
    <div className="py-16 px-6 max-w-5xl mx-auto">
      {readOnly ? (
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">{content.heading}</h2>
      ) : (
        <EditableText value={content.heading} onChange={(v) => onChange({ ...content, heading: v })} tag="h2" className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white" />
      )}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {content.tiers.map((tier, i) => (
          <div
            key={i}
            className={`rounded-2xl p-8 text-center transition-transform ${
              tier.highlighted
                ? 'border-2 border-indigo-500 shadow-xl scale-105 bg-white dark:bg-gray-800'
                : 'border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
            }`}
          >
            {readOnly ? (
              <>
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">{tier.name}</h3>
                <div className="mb-6">
                  <span className="text-4xl font-extrabold text-gray-900 dark:text-white">{tier.price}</span>
                  <span className="text-gray-500">{tier.period}</span>
                </div>
              </>
            ) : (
              <>
                <EditableText value={tier.name} onChange={(v) => updateTier(i, { name: v })} tag="h3" className="text-xl font-semibold mb-2 text-gray-900 dark:text-white" />
                <div className="mb-6">
                  <EditableText value={tier.price} onChange={(v) => updateTier(i, { price: v })} tag="span" className="text-4xl font-extrabold text-gray-900 dark:text-white" />
                  <span className="text-gray-500">{tier.period}</span>
                </div>
              </>
            )}
            <ul className="space-y-3 mb-8">
              {tier.features.map((f, fi) => (
                <li key={fi} className="text-gray-600 dark:text-gray-400 border-b border-gray-100 dark:border-gray-700 pb-2">
                  ✓ {f}
                </li>
              ))}
            </ul>
            <span
              className={`inline-block px-6 py-3 rounded-lg font-semibold ${
                tier.highlighted
                  ? 'bg-indigo-600 text-white'
                  : 'bg-gray-100 dark:bg-gray-700 text-gray-800 dark:text-gray-200'
              }`}
            >
              {readOnly ? tier.buttonText : (
                <EditableText value={tier.buttonText} onChange={(v) => updateTier(i, { buttonText: v })} />
              )}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}
