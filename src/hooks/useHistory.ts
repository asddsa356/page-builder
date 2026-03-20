import { useCallback, useRef, useState } from 'react';
import type { Block } from '../types/blocks';

interface HistoryState {
  past: Block[][];
  present: Block[];
  future: Block[][];
}

export function useHistory(initial: Block[]) {
  const [state, setState] = useState<HistoryState>({
    past: [],
    present: initial,
    future: [],
  });

  const skipNextRef = useRef(false);

  const set = useCallback((newPresent: Block[] | ((prev: Block[]) => Block[])) => {
    setState((prev) => {
      const resolved = typeof newPresent === 'function' ? newPresent(prev.present) : newPresent;
      if (skipNextRef.current) {
        skipNextRef.current = false;
        return { ...prev, present: resolved };
      }
      return {
        past: [...prev.past, prev.present],
        present: resolved,
        future: [],
      };
    });
  }, []);

  const undo = useCallback(() => {
    setState((prev) => {
      if (prev.past.length === 0) return prev;
      const newPast = [...prev.past];
      const previous = newPast.pop()!;
      return {
        past: newPast,
        present: previous,
        future: [prev.present, ...prev.future],
      };
    });
  }, []);

  const redo = useCallback(() => {
    setState((prev) => {
      if (prev.future.length === 0) return prev;
      const newFuture = [...prev.future];
      const next = newFuture.shift()!;
      return {
        past: [...prev.past, prev.present],
        present: next,
        future: newFuture,
      };
    });
  }, []);

  const canUndo = state.past.length > 0;
  const canRedo = state.future.length > 0;

  return {
    blocks: state.present,
    set,
    undo,
    redo,
    canUndo,
    canRedo,
  };
}
