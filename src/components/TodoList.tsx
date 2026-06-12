import { ClipboardList } from 'lucide-react';
import TodoItem from '@/components/TodoItem';
import type { Todo, Priority } from '@/types';

type TodoListProps = {
  todos: Todo[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, text: string) => void;
  onUpdatePriority: (id: string, priority: Priority) => void;
};

export default function TodoList({ todos, onToggle, onDelete, onEdit, onUpdatePriority }: TodoListProps) {
  if (todos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-text-muted">
        <ClipboardList className="w-16 h-16 mb-4 opacity-30" />
        <p className="text-lg font-medium mb-1">No todos found</p>
        <p className="text-sm">Add a task above or adjust your filters</p>
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {todos.map((todo) => (
        <TodoItem
          key={todo.id}
          todo={todo}
          onToggle={onToggle}
          onDelete={onDelete}
          onEdit={onEdit}
          onUpdatePriority={onUpdatePriority}
        />
      ))}
    </div>
  );
}