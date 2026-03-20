import type { BlockType } from '../../types/blocks';
import { useI18n } from '../../i18n';
import { getBlockLabel } from '../../utils/blockDefaults';

interface Props {
  onAddBlock: (type: BlockType) => void;
}

const blockTypes: BlockType[] = ['hero', 'features', 'pricing', 'testimonials', 'cta', 'text', 'image-text'];

export function Sidebar({ onAddBlock }: Props) {
  const { t, locale } = useI18n();

  return (
    <aside className="w-64 shrink-0 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 p-4 overflow-y-auto">
      <h2 className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-gray-400 mb-4">
        {t('sidebar.title')}
      </h2>
      <div className="space-y-2">
        {blockTypes.map((type) => (
          <button
            key={type}
            onClick={() => onAddBlock(type)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-indigo-50 dark:hover:bg-indigo-900/30 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors border border-transparent hover:border-indigo-200 dark:hover:border-indigo-800"
          >
            {getBlockLabel(type, locale)}
          </button>
        ))}
      </div>
      <div className="mt-6 p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
        <p className="text-xs text-gray-500 dark:text-gray-400">
          {t('sidebar.hint')}
        </p>
      </div>
    </aside>
  );
}
