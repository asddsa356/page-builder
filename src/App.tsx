import { useCallback, useEffect, useMemo, useState } from 'react';
import { useBuilder } from './hooks/useBuilder';
import { useExport } from './hooks/useExport';
import { Sidebar } from './components/Builder/Sidebar';
import { Toolbar } from './components/Builder/Toolbar';
import { BuilderCanvas } from './components/Builder/BuilderCanvas';
import { PreviewPanel } from './components/Preview/PreviewPanel';
import { Modal } from './components/UI/Modal';
import { I18nContext, getTranslation } from './i18n';

export default function App() {
  const builder = useBuilder();
  const { exportHTML, downloadHTML, copyHTML } = useExport(builder.blocks);
  const [htmlModal, setHtmlModal] = useState(false);
  const [copied, setCopied] = useState(false);

  const t = useCallback(
    (key: string) => getTranslation(builder.locale, key),
    [builder.locale]
  );

  const i18nValue = useMemo(
    () => ({
      locale: builder.locale,
      setLocale: builder.setLocale,
      t,
    }),
    [builder.locale, builder.setLocale, t]
  );

  // Apply dark class to html element
  useEffect(() => {
    document.documentElement.classList.toggle('dark', builder.theme === 'dark');
  }, [builder.theme]);

  // Keyboard shortcuts
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'z') {
        e.preventDefault();
        if (e.shiftKey) {
          builder.redo();
        } else {
          builder.undo();
        }
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [builder]);

  const handleCopyHTML = () => {
    copyHTML();
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <I18nContext.Provider value={i18nValue}>
      <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <Toolbar
          deviceView={builder.deviceView}
          theme={builder.theme}
          locale={builder.locale}
          showPreview={builder.showPreview}
          canUndo={builder.canUndo}
          canRedo={builder.canRedo}
          onDeviceView={builder.setDeviceView}
          onTheme={builder.setTheme}
          onLocale={builder.setLocale}
          onTogglePreview={builder.togglePreview}
          onUndo={builder.undo}
          onRedo={builder.redo}
          onExport={handleCopyHTML}
          onDownload={downloadHTML}
        />

        <div className="flex flex-1 overflow-hidden">
          {!builder.showPreview && (
            <Sidebar onAddBlock={builder.addBlock} />
          )}

          {builder.showPreview ? (
            <PreviewPanel blocks={builder.blocks} deviceView={builder.deviceView} />
          ) : (
            <BuilderCanvas
              blocks={builder.blocks}
              selectedBlockId={builder.selectedBlockId}
              onMove={builder.moveBlock}
              onUpdate={builder.updateBlock}
              onSelect={builder.selectBlock}
              onRemove={builder.removeBlock}
              onDuplicate={builder.duplicateBlock}
            />
          )}
        </div>

        {copied && (
          <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg text-sm font-medium animate-fade-in">
            {t('toast.copied')}
          </div>
        )}

        <Modal open={htmlModal} onClose={() => setHtmlModal(false)} title="Exported HTML">
          <pre className="text-xs bg-gray-50 dark:bg-gray-900 p-4 rounded-lg overflow-auto max-h-[60vh] font-mono">
            {exportHTML()}
          </pre>
        </Modal>
      </div>
    </I18nContext.Provider>
  );
}
