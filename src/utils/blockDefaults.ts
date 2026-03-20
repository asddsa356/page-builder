import type { BlockType, Block } from '../types/blocks';
import type { Locale } from '../i18n';
import { getLocalizedDefault } from '../i18n/blockDefaults';
import { getTranslation } from '../i18n';

let counter = 0;
export function generateId(): string {
  counter += 1;
  return `block-${Date.now()}-${counter}`;
}

export function createBlock(type: BlockType, locale: Locale = 'ru'): Block {
  return {
    id: generateId(),
    type,
    content: getLocalizedDefault(locale, type),
  };
}

export function getBlockLabel(type: BlockType, locale: Locale = 'ru'): string {
  return getTranslation(locale, `block.${type}`);
}
