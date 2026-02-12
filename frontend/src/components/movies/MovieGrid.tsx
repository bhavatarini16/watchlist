import { ReactNode } from 'react';
import LoadingSkeletons from '../feedback/LoadingSkeletons';
import InlineError from '../feedback/InlineError';

interface MovieGridProps {
  children: ReactNode;
  isLoading?: boolean;
  error?: Error | null;
  isEmpty?: boolean;
  emptyMessage?: string;
  onRetry?: () => void;
}

export default function MovieGrid({
  children,
  isLoading,
  error,
  isEmpty,
  emptyMessage = 'No movies found',
  onRetry,
}: MovieGridProps) {
  if (isLoading) {
    return <LoadingSkeletons count={12} />;
  }

  if (error) {
    return (
      <InlineError
        message={error.message || 'Failed to load movies'}
        onRetry={onRetry}
      />
    );
  }

  if (isEmpty) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <img
          src="/assets/generated/empty-state-movies.dim_1200x800.png"
          alt="No movies"
          className="w-64 h-auto mb-6 opacity-50"
        />
        <p className="text-muted-foreground text-lg">{emptyMessage}</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
      {children}
    </div>
  );
}
