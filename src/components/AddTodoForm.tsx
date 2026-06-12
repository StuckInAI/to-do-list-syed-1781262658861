import { useState } from 'react';
import { Plus, Flag } from 'lucide-react';
import { cn, getPriorityBgColor } from '@/lib/utils';
import type { Priority } from '@/types';

type AddTodoFormProps = {
  onAdd: (text: string, priority: Priority) => void;
};

const priorities: Priority[] = ['low', 'medium', 'high'];

export default function AddTodoForm({ onAdd }: AddTodoFormProps) {
  const [text, setText] = useState<string>('');
  const [priority, setPriority] = useState<Priority>('medium');
  const [showPriority, setShowPriority] = useState<boolean>(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!text.trim()) return;
    onAdd(text, priority);
    setText('');
    setPriority('medium');
    setShowPriority(false);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-6">
      <div className="flex gap-2">
        <div className="flex-1 relative">
          <input
            type="text"
            value={text}
            onChange={(e: React.ChangeEvent<HTMLInputElement>) => setText(e.target.value)}
            placeholder="What needs to be done?"
            className="w-full px-4 py-3 bg-surface rounded-xl border border-surface-lighter text-text-primary placeholder:text-text-muted focus:outline-none focus:border-brand focus:ring-1 focus:ring-brand transition-colors"
          />
        </div>
        <button
          type="button"
          onClick={() => setShowPriority(!showPriority)}
          className={cn(
            'px-3 py-3 rounded-xl border transition-colors',
            getPriorityBgColor(priority)
          )}
          title="Set priority"
        >
          <Flag className="w-5 h-5" />
        </button>
        <button
          type="submit"
          className="px-4 py-3 bg-brand hover:bg-brand-dark text-surface rounded-xl font-medium transition-colors flex items-center gap-2"
        >
          <Plus className="w-5 h-5" />
          <span className="hidden sm:inline">Add</span>
        </button>
      </div>
      
      {showPriority && (
        <div className="flex gap-2 mt-3 ml-1">
          {priorities.map((p) => (
            <button
              key={p}
              type="button"
              onClick={() => {
                setPriority(p);
                setShowPriority(false);
              }}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium border capitalize transition-colors',
                priority === p
                  ? getPriorityBgColor(p)
                  : 'bg-surface border-surface-lighter text-text-secondary hover:border-text-muted'
              )}
            >
              {p}
            </button>
          ))}
        </div>
      )}
    </form>
  );
}
