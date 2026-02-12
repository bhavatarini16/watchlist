import { Bookmark, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGetWatchlist, useRemoveFromWatchlist } from '../hooks/useQueries';
import { useHydratedMovies } from '../hooks/useTmdbMovies';
import MovieGrid from '../components/movies/MovieGrid';
import MovieCard from '../components/movies/MovieCard';
import EmptyState from '../components/empty/EmptyState';
import { toast } from 'sonner';

export default function WatchlistScreen() {
  const { data: watchlistIds = [], isLoading: watchlistLoading } = useGetWatchlist();
  const { data: movies, isLoading: moviesLoading } = useHydratedMovies(watchlistIds);
  const removeFromWatchlist = useRemoveFromWatchlist();

  const isLoading = watchlistLoading || moviesLoading;

  const handleRemove = async (tmdbId: string) => {
    try {
      await removeFromWatchlist.mutateAsync(tmdbId);
      toast.success('Removed from watchlist');
    } catch (error) {
      toast.error('Failed to remove from watchlist');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Bookmark className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">My Watchlist</h1>
          <p className="text-muted-foreground">
            Movies you want to watch later
          </p>
        </div>
      </div>

      {!isLoading && watchlistIds.length === 0 ? (
        <EmptyState
          message="Your watchlist is empty"
          description="Start adding movies you want to watch to your watchlist"
        />
      ) : (
        <MovieGrid
          isLoading={isLoading}
          isEmpty={!movies || movies.length === 0}
          emptyMessage="No movies in your watchlist"
        >
          {movies?.map((movie) => (
            <div key={movie.id} className="relative group">
              <MovieCard movie={movie} />
              <Button
                size="sm"
                variant="destructive"
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity gap-1"
                onClick={() => handleRemove(movie.id.toString())}
              >
                <Trash2 className="h-3 w-3" />
                Remove
              </Button>
            </div>
          ))}
        </MovieGrid>
      )}
    </div>
  );
}
