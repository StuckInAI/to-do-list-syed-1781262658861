import { useState, useMemo } from 'react';
import { useLocalStorage } from '@/hooks/useLocalStorage';
import type { Todo, Priority, FilterStatus, SortOption } from '@/types';

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substring(2, 9);
}

function getPriorityWeight(priority: Priority): number {
  switch (priority) {
    case 'high': return 3;
    case 'medium': return 2;
    case 'low': return 1;
    default: return 0;
  }
}

export function useTodos() {
  const [todos, setTodos] = useLocalStorage<Todo[]>('todos-app-data', []);
  const [filter, setFilter] = useState<FilterStatus>('all');
  const [sort, setSort] = useState<SortOption>('newest');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const addTodo = (text: string, priority: Priority = 'medium') => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const newTodo: Todo = {
      id: generateId(),
      text: trimmed,
      completed: false,
      createdAt: Date.now(),
      priority,
    };
    setTodos((prev: Todo[]) => [newTodo, ...prev]);
  };

  const toggleTodo = (id: string) => {
    setTodos((prev: Todo[]) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const deleteTodo = (id: string) => {
    setTodos((prev: Todo[]) => prev.filter((todo) => todo.id !== id));
  };

  const editTodo = (id: string, text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;
    setTodos((prev: Todo[]) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, text: trimmed } : todo
      )
    );
  };

  const updatePriority = (id: string, priority: Priority) => {
    setTodos((prev: Todo[]) =>
      prev.map((todo) =>
        todo.id === id ? { ...todo, priority } : todo
      )
    );
  };

  const clearCompleted = () => {
    setTodos((prev: Todo[]) => prev.filter((todo) => !todo.completed));
  };

  const filteredAndSortedTodos = useMemo(() => {
    let result = [...todos];

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      result = result.filter((todo) => todo.text.toLowerCase().includes(query));
    }

    // Status filter
    if (filter === 'active') {
      result = result.filter((todo) => !todo.completed);
    } else if (filter === 'completed') {
      result = result.filter((todo) => todo.completed);
    }

    // Sort
    switch (sort) {
      case 'newest':
        result.sort((a, b) => b.createdAt - a.createdAt);
        break;
      case 'oldest':
        result.sort((a, b) => a.createdAt - b.createdAt);
        break;
      case 'priority':
        result.sort((a, b) => getPriorityWeight(b.priority) - getPriorityWeight(a.priority));
        break;
      case 'alphabetical':
        result.sort((a, b) => a.text.localeCompare(b.text));
        break;
    }

    return result;
  }, [todos, filter, sort, searchQuery]);

  const stats = useMemo(() => {
    const total = todos.length;
    const completed = todos.filter((t) => t.completed).length;
    const active = total - completed;
    return { total, completed, active };
  }, [todos]);

  return {
    todos: filteredAndSortedTodos,
    allTodos: todos,
    stats,
    filter,
    sort,
    searchQuery,
    setFilter,
    setSort,
    setSearchQuery,
    addTodo,
    toggleTodo,
    deleteTodo,
    editTodo,
    updatePriority,
    clearCompleted,
  };
}