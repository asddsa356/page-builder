import { useCallback, useState } from 'react';
import type { Block, BlockType, BlockContent } from '../types/blocks';
import type { DeviceView, Theme } from '../types/builder';
import type { Locale } from '../i18n';
import { createBlock } from '../utils/blockDefaults';
import { useHistory } from './useHistory';
import { arrayMove } from '@dnd-kit/sortable';

export function useBuilder() {
  const { blocks, set: setBlocks, undo, redo, canUndo, canRedo } = useHistory([]);
  const [selectedBlockId, setSelectedBlockId] = useState<string | null>(null);
  const [deviceView, setDeviceView] = useState<DeviceView>('desktop');
  const [theme, setTheme] = useState<Theme>('light');
  const [showPreview, setShowPreview] = useState(false);
  const [locale, setLocale] = useState<Locale>('ru');

  const addBlock = useCallback(
    (type: BlockType) => {
      const block = createBlock(type, locale);
      setBlocks((prev) => [...prev, block]);
    },
    [setBlocks, locale]
  );

  const removeBlock = useCallback(
    (id: string) => {
      setBlocks((prev) => prev.filter((b) => b.id !== id));
      setSelectedBlockId((prev) => (prev === id ? null : prev));
    },
    [setBlocks]
  );

  const moveBlock = useCallback(
    (activeId: string, overId: string) => {
      setBlocks((prev) => {
        const oldIndex = prev.findIndex((b) => b.id === activeId);
        const newIndex = prev.findIndex((b) => b.id === overId);
        if (oldIndex === -1 || newIndex === -1) return prev;
        return arrayMove(prev, oldIndex, newIndex);
      });
    },
    [setBlocks]
  );

  const updateBlock = useCallback(
    (id: string, content: BlockContent) => {
      setBlocks((prev) =>
        prev.map((b) => (b.id === id ? { ...b, content } : b))
      );
    },
    [setBlocks]
  );

  const duplicateBlock = useCallback(
    (id: string) => {
      setBlocks((prev) => {
        const index = prev.findIndex((b) => b.id === id);
        if (index === -1) return prev;
        const original = prev[index];
        const duplicate: Block = {
          ...original,
          id: `block-${Date.now()}-dup`,
          content: structuredClone(original.content),
        };
        const next = [...prev];
        next.splice(index + 1, 0, duplicate);
        return next;
      });
    },
    [setBlocks]
  );

  const togglePreview = useCallback(() => {
    setShowPreview((p) => !p);
  }, []);

  return {
    blocks,
    selectedBlockId,
    deviceView,
    theme,
    showPreview,
    locale,
    addBlock,
    removeBlock,
    moveBlock,
    updateBlock,
    duplicateBlock,
    selectBlock: setSelectedBlockId,
    setDeviceView,
    setTheme,
    setLocale,
    togglePreview,
    undo,
    redo,
    canUndo,
    canRedo,
  };
}
