import type { TextContent } from '../../types/blocks';
import { EditableText } from './EditableText';

interface Props {
  content: TextContent;
  onChange: (content: TextContent) => void;
  readOnly?: boolean;
}

export function TextBlock({ content, onChange, readOnly }: Props) {
  const update = (partial: Partial<TextContent>) => onChange({ ...content, ...partial });

  return (
    <div className="py-16 px-6 max-w-3xl mx-auto">
      {readOnly ? (
        <>
          <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">{content.heading}</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">{content.body}</p>
        </>
      ) : (
        <>
          <EditableText value={content.heading} onChange={(v) => update({ heading: v })} tag="h2" className="text-3xl font-bold mb-4 text-gray-900 dark:text-white" />
          <EditableText value={content.body} onChange={(v) => update({ body: v })} tag="p" className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg" />
        </>
      )}
    </div>
  );
}
