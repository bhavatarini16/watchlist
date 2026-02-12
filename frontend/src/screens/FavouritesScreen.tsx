import { Heart, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useGetFavourites, useRemoveFromFavourites } from '../hooks/useQueries';
import { useHydratedMovies } from '../hooks/useTmdbMovies';
import MovieGrid from '../components/movies/MovieGrid';
import MovieCard from '../components/movies/MovieCard';
import EmptyState from '../components/empty/EmptyState';
import { toast } from 'sonner';

export default function FavouritesScreen() {
  const { data: favouritesIds = [], isLoading: favouritesLoading } = useGetFavourites();
  const { data: movies, isLoading: moviesLoading } = useHydratedMovies(favouritesIds);
  const removeFromFavourites = useRemoveFromFavourites();

  const isLoading = favouritesLoading || moviesLoading;

  const handleRemove = async (tmdbId: string) => {
    try {
      await removeFromFavourites.mutateAsync(tmdbId);
      toast.success('Removed from favourites');
    } catch (error) {
      toast.error('Failed to remove from favourites');
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Heart className="h-8 w-8 text-primary fill-current" />
        <div>
          <h1 className="text-3xl font-bold">My Favourites</h1>
          <p className="text-muted-foreground">
            Your all-time favorite movies
          </p>
        </div>
      </div>

      {!isLoading && favouritesIds.length === 0 ? (
        <EmptyState
          message="No favourites yet"
          description="Mark movies as favourites to see them here"
        />
      ) : (
        <MovieGrid
          isLoading={isLoading}
          isEmpty={!movies || movies.length === 0}
          emptyMessage="No movies in your favourites"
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
