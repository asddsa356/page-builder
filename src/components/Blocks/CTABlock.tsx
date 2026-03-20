import type { CTAContent } from '../../types/blocks';
import { EditableText } from './EditableText';

interface Props {
  content: CTAContent;
  onChange: (content: CTAContent) => void;
  readOnly?: boolean;
}

export function CTABlock({ content, onChange, readOnly }: Props) {
  const update = (partial: Partial<CTAContent>) => onChange({ ...content, ...partial });

  return (
    <div className={`${content.backgroundColor} text-white py-16 px-6 text-center`}>
      {readOnly ? (
        <>
          <h2 className="text-3xl font-bold mb-4">{content.heading}</h2>
          <p className="text-lg opacity-90 mb-8 max-w-md mx-auto">{content.description}</p>
          <span className="inline-block bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold">{content.buttonText}</span>
        </>
      ) : (
        <>
          <EditableText value={content.heading} onChange={(v) => update({ heading: v })} tag="h2" className="text-3xl font-bold mb-4" />
          <EditableText value={content.description} onChange={(v) => update({ description: v })} tag="p" className="text-lg opacity-90 mb-8 max-w-md mx-auto" />
          <EditableText value={content.buttonText} onChange={(v) => update({ buttonText: v })} tag="span" className="inline-block bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold" />
        </>
      )}
    </div>
  );
}
