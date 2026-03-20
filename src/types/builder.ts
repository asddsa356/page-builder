import type { Block } from './blocks';
import type { Locale } from '../i18n';

export type DeviceView = 'desktop' | 'tablet' | 'mobile';

export type Theme = 'light' | 'dark';

export interface BuilderState {
  blocks: Block[];
  selectedBlockId: string | null;
  deviceView: DeviceView;
  theme: Theme;
  showPreview: boolean;
  locale: Locale;
}

export type BuilderAction =
  | { type: 'ADD_BLOCK'; block: Block }
  | { type: 'REMOVE_BLOCK'; id: string }
  | { type: 'MOVE_BLOCK'; activeId: string; overId: string }
  | { type: 'UPDATE_BLOCK'; id: string; content: Block['content'] }
  | { type: 'SELECT_BLOCK'; id: string | null }
  | { type: 'SET_DEVICE_VIEW'; view: DeviceView }
  | { type: 'SET_THEME'; theme: Theme }
  | { type: 'TOGGLE_PREVIEW' }
  | { type: 'SET_BLOCKS'; blocks: Block[] }
  | { type: 'SET_LOCALE'; locale: Locale };
