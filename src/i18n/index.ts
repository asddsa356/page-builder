import { createContext, useContext } from 'react';

export type Locale = 'ru' | 'en';

export interface I18nContextValue {
  locale: Locale;
  setLocale: (locale: Locale) => void;
  t: (key: string) => string;
}

export const I18nContext = createContext<I18nContextValue>({
  locale: 'ru',
  setLocale: () => {},
  t: (key: string) => key,
});

export function useI18n() {
  return useContext(I18nContext);
}

const translations: Record<Locale, Record<string, string>> = {
  ru: {
    // Sidebar
    'sidebar.title': 'Блоки',
    'sidebar.hint': 'Нажмите на блок, чтобы добавить его на страницу. Перетаскивайте блоки для изменения порядка.',

    // Block labels
    'block.hero': '🦸 Главный экран',
    'block.features': '✨ Преимущества',
    'block.pricing': '💰 Тарифы',
    'block.testimonials': '💬 Отзывы',
    'block.cta': '📢 Призыв к действию',
    'block.text': '📝 Текст',
    'block.image-text': '🖼️ Картинка + Текст',

    // Toolbar
    'toolbar.edit': '✏️ Редактор',
    'toolbar.preview': '👁️ Превью',
    'toolbar.copyHtml': '📋 Скопировать HTML',
    'toolbar.export': '⬇️ Экспорт',

    // Canvas
    'canvas.empty.title': 'Страница пуста',
    'canvas.empty.subtitle': 'Нажмите на блоки в боковой панели, чтобы начать сборку',
    'canvas.drag': 'Перетащить',
    'canvas.duplicate': 'Дублировать',
    'canvas.remove': 'Удалить',

    // ImageText
    'imagetext.flip': '↔ Поменять местами',

    // EditableText
    'editable.placeholder': 'Нажмите для редактирования...',
    'editable.title': 'Нажмите для редактирования',

    // Toast
    'toast.copied': '✓ HTML скопирован в буфер обмена!',
  },
  en: {
    // Sidebar
    'sidebar.title': 'Blocks',
    'sidebar.hint': 'Click a block to add it to your page. Drag blocks in the canvas to reorder.',

    // Block labels
    'block.hero': '🦸 Hero',
    'block.features': '✨ Features',
    'block.pricing': '💰 Pricing',
    'block.testimonials': '💬 Testimonials',
    'block.cta': '📢 Call to Action',
    'block.text': '📝 Text',
    'block.image-text': '🖼️ Image + Text',

    // Toolbar
    'toolbar.edit': '✏️ Edit',
    'toolbar.preview': '👁️ Preview',
    'toolbar.copyHtml': '📋 Copy HTML',
    'toolbar.export': '⬇️ Export',

    // Canvas
    'canvas.empty.title': 'Your page is empty',
    'canvas.empty.subtitle': 'Click blocks in the sidebar to start building',
    'canvas.drag': 'Drag to reorder',
    'canvas.duplicate': 'Duplicate',
    'canvas.remove': 'Remove',

    // ImageText
    'imagetext.flip': '↔ Flip layout',

    // EditableText
    'editable.placeholder': 'Click to edit...',
    'editable.title': 'Click to edit',

    // Toast
    'toast.copied': '✓ HTML copied to clipboard!',
  },
};

export function getTranslation(locale: Locale, key: string): string {
  return translations[locale][key] ?? key;
}

export { translations };
