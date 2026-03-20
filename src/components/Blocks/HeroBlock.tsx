import type { HeroContent } from '../../types/blocks';
import { EditableText } from './EditableText';

interface Props {
  content: HeroContent;
  onChange: (content: HeroContent) => void;
  readOnly?: boolean;
}

export function HeroBlock({ content, onChange, readOnly }: Props) {
  const update = (partial: Partial<HeroContent>) => onChange({ ...content, ...partial });

  return (
    <div className={`bg-gradient-to-br ${content.backgroundGradient} text-white py-20 px-6 text-center`}>
      {readOnly ? (
        <>
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{content.heading}</h1>
          <p className="text-lg opacity-90 mb-8 max-w-xl mx-auto">{content.subheading}</p>
          <span className="inline-block bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold text-lg">{content.buttonText}</span>
        </>
      ) : (
        <>
          <EditableText value={content.heading} onChange={(v) => update({ heading: v })} tag="h1" className="text-4xl md:text-5xl font-extrabold mb-4" />
          <EditableText value={content.subheading} onChange={(v) => update({ subheading: v })} tag="p" className="text-lg opacity-90 mb-8 max-w-xl mx-auto" />
          <EditableText value={content.buttonText} onChange={(v) => update({ buttonText: v })} tag="span" className="inline-block bg-white text-indigo-600 px-8 py-3 rounded-lg font-semibold text-lg" />
        </>
      )}
    </div>
  );
}
