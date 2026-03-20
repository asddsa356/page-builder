import { useState, useRef, useEffect, useCallback } from 'react';
import { useI18n } from '../../i18n';

interface EditableTextProps {
  value: string;
  onChange: (value: string) => void;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'p' | 'span' | 'div';
  placeholder?: string;
}

export function EditableText({ value, onChange, className = '', tag: Tag = 'span', placeholder }: EditableTextProps) {
  const { t } = useI18n();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLTextAreaElement>(null);
  const resolvedPlaceholder = placeholder ?? t('editable.placeholder');

  useEffect(() => {
    setDraft(value);
  }, [value]);

  useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  const commit = useCallback(() => {
    setEditing(false);
    if (draft.trim() !== value) {
      onChange(draft.trim() || value);
    }
  }, [draft, value, onChange]);

  if (editing) {
    return (
      <textarea
        ref={inputRef}
        value={draft}
        onChange={(e) => setDraft(e.target.value)}
        onBlur={commit}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            commit();
          }
          if (e.key === 'Escape') {
            setDraft(value);
            setEditing(false);
          }
        }}
        className={`${className} bg-transparent border-b-2 border-indigo-400 outline-none resize-none w-full`}
        rows={Math.max(1, draft.split('\n').length)}
      />
    );
  }

  return (
    <Tag
      onClick={(e: React.MouseEvent) => {
        e.stopPropagation();
        setEditing(true);
      }}
      className={`${className} cursor-text hover:ring-2 hover:ring-indigo-300 hover:ring-offset-1 rounded transition-shadow`}
      title={t('editable.title')}
    >
      {value || resolvedPlaceholder}
    </Tag>
  );
}
