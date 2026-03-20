import type { ImageTextContent } from '../../types/blocks';
import { EditableText } from './EditableText';
import { useI18n } from '../../i18n';

interface Props {
  content: ImageTextContent;
  onChange: (content: ImageTextContent) => void;
  readOnly?: boolean;
}

export function ImageTextBlock({ content, onChange, readOnly }: Props) {
  const { t } = useI18n();
  const update = (partial: Partial<ImageTextContent>) => onChange({ ...content, ...partial });

  const imageEl = (
    <div className="rounded-xl overflow-hidden bg-gray-100 dark:bg-gray-800 aspect-video">
      <img
        src={content.imageUrl}
        alt={content.imageAlt}
        className="w-full h-full object-cover"
        onError={(e) => {
          (e.target as HTMLImageElement).src = 'data:image/svg+xml,' + encodeURIComponent(
            '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400" fill="%23e5e7eb"><rect width="600" height="400"/><text x="300" y="200" text-anchor="middle" fill="%239ca3af" font-size="20">Image</text></svg>'
          );
        }}
      />
    </div>
  );

  const textEl = (
    <div className="flex flex-col justify-center">
      {readOnly ? (
        <>
          <h2 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">{content.heading}</h2>
          <p className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg">{content.body}</p>
        </>
      ) : (
        <>
          <EditableText value={content.heading} onChange={(v) => update({ heading: v })} tag="h2" className="text-3xl font-bold mb-4 text-gray-900 dark:text-white" />
          <EditableText value={content.body} onChange={(v) => update({ body: v })} tag="p" className="text-gray-600 dark:text-gray-400 leading-relaxed text-lg" />
          <button
            onClick={() => update({ imagePosition: content.imagePosition === 'left' ? 'right' : 'left' })}
            className="mt-4 text-xs text-indigo-500 hover:text-indigo-700 self-start"
          >
            {t('imagetext.flip')}
          </button>
        </>
      )}
    </div>
  );

  return (
    <div className="py-16 px-6 max-w-5xl mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        {content.imagePosition === 'left' ? (
          <>{imageEl}{textEl}</>
        ) : (
          <>{textEl}{imageEl}</>
        )}
      </div>
    </div>
  );
}
