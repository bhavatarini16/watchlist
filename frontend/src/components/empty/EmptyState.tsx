interface EmptyStateProps {
  message: string;
  description?: string;
}

export default function EmptyState({ message, description }: EmptyStateProps) {
  return (
    <div className="flex flex-col items-center justify-center py-12 text-center">
      <img
        src="/assets/generated/empty-state-movies.dim_1200x800.png"
        alt="Empty state"
        className="w-64 h-auto mb-6 opacity-50"
      />
      <h3 className="text-xl font-semibold mb-2">{message}</h3>
      {description && (
        <p className="text-muted-foreground max-w-md">{description}</p>
      )}
    </div>
  );
}
