import type { Block } from '../../types/blocks';
import type { DeviceView } from '../../types/builder';
import { BlockRenderer } from '../Builder/BlockRenderer';
import { DeviceFrame } from './DeviceFrame';
import { useI18n } from '../../i18n';

interface Props {
  blocks: Block[];
  deviceView: DeviceView;
}

export function PreviewPanel({ blocks, deviceView }: Props) {
  const { locale } = useI18n();

  if (blocks.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-100 dark:bg-gray-900">
        <div className="text-center text-gray-400">
          <div className="text-5xl mb-3">👁️</div>
          <p className="text-sm">{locale === 'ru' ? 'Пока нечего показывать' : 'Nothing to preview yet'}</p>
        </div>
      </div>
    );
  }

  return (
    <DeviceFrame device={deviceView}>
      {blocks.map((block) => (
        <BlockRenderer
          key={block.id}
          block={block}
          onChange={() => {}}
          readOnly
        />
      ))}
    </DeviceFrame>
  );
}
