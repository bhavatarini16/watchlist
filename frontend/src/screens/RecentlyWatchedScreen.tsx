import { Clock } from 'lucide-react';
import { useGetRecentlyWatched } from '../hooks/useQueries';
import { useHydratedMovies } from '../hooks/useTmdbMovies';
import MovieGrid from '../components/movies/MovieGrid';
import MovieCard from '../components/movies/MovieCard';
import EmptyState from '../components/empty/EmptyState';
import { Badge } from '@/components/ui/badge';

export default function RecentlyWatchedScreen() {
  const { data: recentlyWatched = [], isLoading: recentlyLoading } = useGetRecentlyWatched();
  const tmdbIds = recentlyWatched.map(([id]) => id);
  const { data: movies, isLoading: moviesLoading } = useHydratedMovies(tmdbIds);

  const isLoading = recentlyLoading || moviesLoading;

  const formatTimestamp = (timestamp: bigint) => {
    const date = new Date(Number(timestamp) / 1_000_000);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffHours < 24) return `${diffHours}h ago`;
    if (diffDays < 7) return `${diffDays}d ago`;
    return date.toLocaleDateString();
  };

  const moviesWithTimestamps = movies?.map((movie) => {
    const entry = recentlyWatched.find(([id]) => id === movie.id.toString());
    return {
      movie,
      timestamp: entry ? entry[1] : BigInt(0),
    };
  }).sort((a, b) => Number(b.timestamp - a.timestamp));

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Clock className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Recently Watched</h1>
          <p className="text-muted-foreground">
            Movies you've watched trailers for
          </p>
        </div>
      </div>

      {!isLoading && recentlyWatched.length === 0 ? (
        <EmptyState
          message="No recently watched movies"
          description="Watch movie trailers to see them appear here"
        />
      ) : (
        <MovieGrid
          isLoading={isLoading}
          isEmpty={!moviesWithTimestamps || moviesWithTimestamps.length === 0}
          emptyMessage="No recently watched movies"
        >
          {moviesWithTimestamps?.map(({ movie, timestamp }) => (
            <div key={movie.id} className="relative">
              <MovieCard movie={movie} />
              <Badge
                variant="secondary"
                className="absolute top-2 left-2 text-xs"
              >
                {formatTimestamp(timestamp)}
              </Badge>
            </div>
          ))}
        </MovieGrid>
      )}
    </div>
  );
}
