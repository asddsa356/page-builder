import type { DeviceView, Theme } from '../../types/builder';
import type { Locale } from '../../i18n';
import { useI18n } from '../../i18n';
import { Button } from '../UI/Button';
import { ThemeToggle } from '../UI/ThemeToggle';

interface Props {
  deviceView: DeviceView;
  theme: Theme;
  locale: Locale;
  showPreview: boolean;
  canUndo: boolean;
  canRedo: boolean;
  onDeviceView: (view: DeviceView) => void;
  onTheme: (theme: Theme) => void;
  onLocale: (locale: Locale) => void;
  onTogglePreview: () => void;
  onUndo: () => void;
  onRedo: () => void;
  onExport: () => void;
  onDownload: () => void;
}

const deviceIcons: Record<DeviceView, string> = {
  desktop: '🖥️',
  tablet: '📱',
  mobile: '📲',
};

const devices: DeviceView[] = ['desktop', 'tablet', 'mobile'];

export function Toolbar({
  deviceView,
  theme,
  locale,
  showPreview,
  canUndo,
  canRedo,
  onDeviceView,
  onTheme,
  onLocale,
  onTogglePreview,
  onUndo,
  onRedo,
  onExport,
  onDownload,
}: Props) {
  const { t } = useI18n();

  return (
    <header className="h-14 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between px-4 shrink-0">
      <div className="flex items-center gap-2">
        <span className="text-lg font-bold text-indigo-600 dark:text-indigo-400 mr-4">⚡ PageBuilder</span>
        <Button variant="ghost" size="sm" onClick={onUndo} disabled={!canUndo} title="Undo">
          ↩️
        </Button>
        <Button variant="ghost" size="sm" onClick={onRedo} disabled={!canRedo} title="Redo">
          ↪️
        </Button>
      </div>

      <div className="flex items-center gap-1">
        {devices.map((d) => (
          <Button
            key={d}
            variant={deviceView === d ? 'primary' : 'ghost'}
            size="sm"
            onClick={() => onDeviceView(d)}
            title={d}
          >
            {deviceIcons[d]}
          </Button>
        ))}
      </div>

      <div className="flex items-center gap-2">
        {/* Language switcher */}
        <div className="flex items-center border border-gray-200 dark:border-gray-600 rounded-lg overflow-hidden">
          <button
            onClick={() => onLocale('ru')}
            className={`px-2 py-1 text-xs font-medium transition-colors ${
              locale === 'ru'
                ? 'bg-indigo-600 text-white'
                : 'bg-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            RU
          </button>
          <button
            onClick={() => onLocale('en')}
            className={`px-2 py-1 text-xs font-medium transition-colors ${
              locale === 'en'
                ? 'bg-indigo-600 text-white'
                : 'bg-transparent text-gray-500 hover:text-gray-700 dark:hover:text-gray-300'
            }`}
          >
            EN
          </button>
        </div>
        <ThemeToggle theme={theme} onChange={onTheme} />
        <Button
          variant={showPreview ? 'primary' : 'secondary'}
          size="sm"
          onClick={onTogglePreview}
        >
          {showPreview ? t('toolbar.edit') : t('toolbar.preview')}
        </Button>
        <Button variant="secondary" size="sm" onClick={onExport}>
          {t('toolbar.copyHtml')}
        </Button>
        <Button variant="primary" size="sm" onClick={onDownload}>
          {t('toolbar.export')}
        </Button>
      </div>
    </header>
  );
}
