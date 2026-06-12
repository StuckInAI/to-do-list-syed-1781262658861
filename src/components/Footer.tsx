import { Trash2 } from 'lucide-react';

type FooterProps = {
  completedCount: number;
  onClearCompleted: () => void;
};

export default function Footer({ completedCount, onClearCompleted }: FooterProps) {
  if (completedCount === 0) return null;

  return (
    <div className="mt-6 flex justify-center">
      <button
        onClick={onClearCompleted}
        className="flex items-center gap-2 px-4 py-2 text-sm text-danger-light hover:text-danger bg-danger/10 hover:bg-danger/20 rounded-xl transition-colors border border-danger/20"
      >
        <Trash2 className="w-4 h-4" />
        Clear {completedCount} completed task{completedCount !== 1 ? 's' : ''}
      </button>
    </div>
  );
}