import type { TestimonialsContent } from '../../types/blocks';
import { EditableText } from './EditableText';

interface Props {
  content: TestimonialsContent;
  onChange: (content: TestimonialsContent) => void;
  readOnly?: boolean;
}

export function TestimonialsBlock({ content, onChange, readOnly }: Props) {
  const updateTestimonial = (index: number, partial: Partial<TestimonialsContent['testimonials'][0]>) => {
    const testimonials = content.testimonials.map((t, i) => (i === index ? { ...t, ...partial } : t));
    onChange({ ...content, testimonials });
  };

  return (
    <div className="py-16 px-6 max-w-5xl mx-auto">
      {readOnly ? (
        <h2 className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white">{content.heading}</h2>
      ) : (
        <EditableText value={content.heading} onChange={(v) => onChange({ ...content, heading: v })} tag="h2" className="text-3xl font-bold text-center mb-12 text-gray-900 dark:text-white" />
      )}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {content.testimonials.map((t, i) => (
          <div key={i} className="bg-gray-50 dark:bg-gray-800/50 rounded-2xl p-8">
            {readOnly ? (
              <p className="italic text-gray-700 dark:text-gray-300 mb-6">"{t.quote}"</p>
            ) : (
              <EditableText value={t.quote} onChange={(v) => updateTestimonial(i, { quote: v })} tag="p" className="italic text-gray-700 dark:text-gray-300 mb-6" />
            )}
            <div className="flex items-center gap-3">
              <span className="text-3xl">{t.avatar}</span>
              <div>
                {readOnly ? (
                  <>
                    <div className="font-semibold text-gray-900 dark:text-white">{t.author}</div>
                    <div className="text-sm text-gray-500">{t.role}</div>
                  </>
                ) : (
                  <>
                    <EditableText value={t.author} onChange={(v) => updateTestimonial(i, { author: v })} tag="div" className="font-semibold text-gray-900 dark:text-white" />
                    <EditableText value={t.role} onChange={(v) => updateTestimonial(i, { role: v })} tag="div" className="text-sm text-gray-500" />
                  </>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
