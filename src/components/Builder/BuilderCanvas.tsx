import {
  DndContext,
  closestCenter,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
} from '@dnd-kit/core';
import {
  SortableContext,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
  useSortable,
} from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import type { Block, BlockContent } from '../../types/blocks';
import { BlockRenderer } from './BlockRenderer';
import { getBlockLabel } from '../../utils/blockDefaults';
import { useI18n } from '../../i18n';

interface CanvasProps {
  blocks: Block[];
  selectedBlockId: string | null;
  onMove: (activeId: string, overId: string) => void;
  onUpdate: (id: string, content: BlockContent) => void;
  onSelect: (id: string | null) => void;
  onRemove: (id: string) => void;
  onDuplicate: (id: string) => void;
}

interface SortableBlockProps {
  block: Block;
  isSelected: boolean;
  onUpdate: (content: BlockContent) => void;
  onSelect: () => void;
  onRemove: () => void;
  onDuplicate: () => void;
}

function SortableBlock({ block, isSelected, onUpdate, onSelect, onRemove, onDuplicate }: SortableBlockProps) {
  const { t, locale } = useI18n();
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: block.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group relative rounded-xl border-2 transition-colors ${
        isSelected
          ? 'border-indigo-500 shadow-lg shadow-indigo-100 dark:shadow-indigo-900/30'
          : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'
      }`}
      onClick={(e) => {
        e.stopPropagation();
        onSelect();
      }}
    >
      {/* Block toolbar */}
      <div className="absolute -top-3 left-4 z-10 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="bg-indigo-600 text-white text-[10px] font-semibold px-2 py-0.5 rounded-full">
          {getBlockLabel(block.type, locale)}
        </span>
      </div>
      <div className="absolute -top-3 right-4 z-10 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          {...attributes}
          {...listeners}
          className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-full p-1 text-xs cursor-grab active:cursor-grabbing shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600"
          title={t('canvas.drag')}
        >
          ⠿
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onDuplicate(); }}
          className="bg-white dark:bg-gray-700 border border-gray-200 dark:border-gray-600 rounded-full p-1 text-xs shadow-sm hover:bg-gray-50 dark:hover:bg-gray-600"
          title={t('canvas.duplicate')}
        >
          📋
        </button>
        <button
          onClick={(e) => { e.stopPropagation(); onRemove(); }}
          className="bg-white dark:bg-gray-700 border border-red-200 dark:border-red-800 rounded-full p-1 text-xs shadow-sm hover:bg-red-50 dark:hover:bg-red-900/30 text-red-500"
          title={t('canvas.remove')}
        >
          🗑️
        </button>
      </div>

      <div className="overflow-hidden rounded-xl">
        <BlockRenderer block={block} onChange={onUpdate} />
      </div>
    </div>
  );
}

export function BuilderCanvas({
  blocks,
  selectedBlockId,
  onMove,
  onUpdate,
  onSelect,
  onRemove,
  onDuplicate,
}: CanvasProps) {
  const { t } = useI18n();
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, { coordinateGetter: sortableKeyboardCoordinates })
  );

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (over && active.id !== over.id) {
      onMove(String(active.id), String(over.id));
    }
  };

  if (blocks.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <div className="text-center text-gray-400 dark:text-gray-500">
          <div className="text-6xl mb-4">📄</div>
          <h3 className="text-xl font-semibold mb-2">{t('canvas.empty.title')}</h3>
          <p className="text-sm">{t('canvas.empty.subtitle')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 overflow-y-auto p-6" onClick={() => onSelect(null)}>
      <DndContext sensors={sensors} collisionDetection={closestCenter} onDragEnd={handleDragEnd}>
        <SortableContext items={blocks.map((b) => b.id)} strategy={verticalListSortingStrategy}>
          <div className="space-y-6 max-w-5xl mx-auto pb-20">
            {blocks.map((block) => (
              <SortableBlock
                key={block.id}
                block={block}
                isSelected={block.id === selectedBlockId}
                onUpdate={(content) => onUpdate(block.id, content)}
                onSelect={() => onSelect(block.id)}
                onRemove={() => onRemove(block.id)}
                onDuplicate={() => onDuplicate(block.id)}
              />
            ))}
          </div>
        </SortableContext>
      </DndContext>
    </div>
  );
}
