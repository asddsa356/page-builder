import type { FeaturesContent } from '../../types/blocks';
import { EditableText } from './EditableText';

interface Props {
  content: FeaturesContent;
  onChange: (content: FeaturesContent) => void;
  readOnly?: boolean;
}

export function FeaturesBlock({ content, onChange, readOnly }: Props) {
  const updateFeature = (index: number, partial: Partial<FeaturesContent['features'][0]>) => {
    const features = content.features.map((f, i) => (i === index ? { ...f, ...partial } : f));
    onChange({ ...content, features });
  };

  return (
    <div className="py-16 px-6 max-w-5xl mx-auto">
      {readOnly ? (
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">{content.heading}</h2>
      ) : (
        <EditableText value={content.heading} onChange={(v) => onChange({ ...content, heading: v })} tag="h2" className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white" />
      )}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {content.features.map((feature, i) => (
          <div key={i} className="text-center p-6 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
            <div className="text-4xl mb-3">{feature.icon}</div>
            {readOnly ? (
              <>
                <h3 className="text-xl font-semibold mb-2 text-gray-900 dark:text-white">{feature.title}</h3>
                <p className="text-gray-600 dark:text-gray-400">{feature.description}</p>
              </>
            ) : (
              <>
                <EditableText value={feature.title} onChange={(v) => updateFeature(i, { title: v })} tag="h3" className="text-xl font-semibold mb-2 text-gray-900 dark:text-white" />
                <EditableText value={feature.description} onChange={(v) => updateFeature(i, { description: v })} tag="p" className="text-gray-600 dark:text-gray-400" />
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
