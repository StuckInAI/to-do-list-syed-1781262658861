import { CheckCircle } from 'lucide-react';

type HeaderProps = {
  stats: { total: number; completed: number; active: number };
};

export default function Header({ stats }: HeaderProps) {
  const completionPercent = stats.total > 0 ? Math.round((stats.completed / stats.total) * 100) : 0;

  return (
    <header className="text-center mb-8">
      <div className="flex items-center justify-center gap-3 mb-4">
        <CheckCircle className="w-10 h-10 text-brand" />
        <h1 className="text-4xl font-bold text-text-primary tracking-tight">Todo App</h1>
      </div>
      <p className="text-text-secondary text-sm mb-4">Organize your tasks, boost your productivity</p>
      
      {stats.total > 0 && (
        <div className="flex items-center justify-center gap-6 text-sm">
          <span className="text-text-muted">
            <span className="text-text-primary font-semibold">{stats.total}</span> total
          </span>
          <span className="text-text-muted">
            <span className="text-brand font-semibold">{stats.active}</span> active
          </span>
          <span className="text-text-muted">
            <span className="text-success font-semibold">{stats.completed}</span> done
          </span>
          <div className="flex items-center gap-2">
            <div className="w-24 h-2 bg-surface-lighter rounded-full overflow-hidden">
              <div
                className="h-full bg-brand rounded-full transition-all duration-500"
                style={{ width: `${completionPercent}%` }}
              />
            </div>
            <span className="text-text-muted text-xs">{completionPercent}%</span>
          </div>
        </div>
      )}
    </header>
  );
}