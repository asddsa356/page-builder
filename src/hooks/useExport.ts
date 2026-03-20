import { useCallback } from 'react';
import type { Block } from '../types/blocks';
import { exportToHTML } from '../utils/exportHTML';

export function useExport(blocks: Block[]) {
  const exportHTML = useCallback(() => {
    return exportToHTML(blocks);
  }, [blocks]);

  const downloadHTML = useCallback(() => {
    const html = exportToHTML(blocks);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'landing-page.html';
    a.click();
    URL.revokeObjectURL(url);
  }, [blocks]);

  const copyHTML = useCallback(() => {
    const html = exportToHTML(blocks);
    navigator.clipboard.writeText(html);
  }, [blocks]);

  return { exportHTML, downloadHTML, copyHTML };
}
