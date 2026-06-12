import Header from '@/components/Header';
import AddTodoForm from '@/components/AddTodoForm';
import SearchAndFilter from '@/components/SearchAndFilter';
import TodoList from '@/components/TodoList';
import Footer from '@/components/Footer';
import { useTodos } from '@/hooks/useTodos';

export default function TodoPage() {
  const {
    todos,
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
  } = useTodos();

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-2xl mx-auto">
        <Header stats={stats} />
        <AddTodoForm onAdd={addTodo} />
        <SearchAndFilter
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          filter={filter}
          onFilterChange={setFilter}
          sort={sort}
          onSortChange={setSort}
        />
        <TodoList
          todos={todos}
          onToggle={toggleTodo}
          onDelete={deleteTodo}
          onEdit={editTodo}
          onUpdatePriority={updatePriority}
        />
        <Footer completedCount={stats.completed} onClearCompleted={clearCompleted} />
      </div>
    </div>
  );
}