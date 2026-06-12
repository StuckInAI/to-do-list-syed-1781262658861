import { useState } from 'react';
import { Check, Trash2, Pencil, X, Save, Flag } from 'lucide-react';
import { cn, getPriorityBgColor, formatDate } from '@/lib/utils';
import type { Todo, Priority } from '@/types';

type TodoItemProps = {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
  onUpdatePriority: (id: string, priority: Priority) => void;
};

export default function TodoItem({ todo, onToggle, onDelete, onEdit, onUpdatePriority }: TodoItemProps) {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editText, setEditText] = useState<string>(todo.text);

  const handleSave = () => {
    if (editText.trim()) {
      onEdit(todo.id, editText);
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditText(todo.text);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSave();
    if (e.key === 'Escape') handleCancel();
  };

  const cyclePriority = () => {
    const cycle: Priority[] = ['low', 'medium', 'high'];
    const currentIdx = cycle.indexOf(todo.priority);
    const nextIdx = (currentIdx + 1) % cycle.length;
    onUpdatePriority(todo.id, cycle[nextIdx]);
  };

  return (
    <div
      className={cn(
        'group flex items-center gap-3 p-4 rounded-xl border transition-all duration-200',
        todo.completed
          ? 'bg-surface/50 border-surface-lighter/50 opacity-60'
          : 'bg-surface border-surface-lighter hover:border-brand/30 hover:shadow-lg hover:shadow-brand/5'
      )}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(todo.id)}
        className={cn(
          'flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors',
          todo.completed
            ? 'bg-success border-success'
            : 'border-text-muted hover:border-brand'
        )}
      >
        {todo.completed && <Check className="w-3.5 h-3.5 text-white" />}
      </button>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {isEditing ? (
          <input
            type="text"
            value={editText}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEditText(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            className="w-full bg-surface-lighter px-3 py-1.5 rounded-lg text-text-primary text-sm focus:outline-none focus:ring-1 focus:ring-brand border border-surface-lighter"
          />
        ) : (
          <div>
            <p
              className={cn(
                'text-sm transition-colors',
                todo.completed
                  ? 'line-through text-text-muted'
                  : 'text-text-primary'
              )}
            >
              {todo.text}
            </p>
            <span className="text-xs text-text-muted">{formatDate(todo.createdAt)}</span>
          </div>
        )}
      </div>

      {/* Priority badge */}
      <button
        onClick={cyclePriority}
        className={cn(
          'flex-shrink-0 px-2 py-0.5 rounded-md text-xs font-medium border capitalize transition-colors',
          getPriorityBgColor(todo.priority)
        )}
        title="Click to change priority"
      >
        <Flag className="w-3 h-3 inline mr-1" />
        {todo.priority}
      </button>

      {/* Actions */}
      <div className="flex-shrink-0 flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        {isEditing ? (
          <>
            <button
              onClick={handleSave}
              className="p-1.5 rounded-lg text-success hover:bg-success/20 transition-colors"
              title="Save"
            >
              <Save className="w-4 h-4" />
            </button>
            <button
              onClick={handleCancel}
              className="p-1.5 rounded-lg text-text-muted hover:bg-surface-lighter transition-colors"
              title="Cancel"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        ) : (
          <>
            <button
              onClick={() => setIsEditing(true)}
              className="p-1.5 rounded-lg text-text-muted hover:text-brand hover:bg-brand/10 transition-colors"
              title="Edit"
            >
              <Pencil className="w-4 h-4" />
            </button>
            <button
              onClick={() => onDelete(todo.id)}
              className="p-1.5 rounded-lg text-text-muted hover:text-danger hover:bg-danger/10 transition-colors"
              title="Delete"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </>
        )}
      </div>
    </div>
  );
}