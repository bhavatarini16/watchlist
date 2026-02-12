import { useState } from 'react';
import { TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTrendingMovies } from '../hooks/useTmdbMovies';
import MovieGrid from '../components/movies/MovieGrid';
import MovieCard from '../components/movies/MovieCard';

export default function TrendingScreen() {
  const [page, setPage] = useState(1);
  const { data: movies, isLoading, error } = useTrendingMovies(page);

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <TrendingUp className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Trending This Week</h1>
          <p className="text-muted-foreground">
            The most popular movies right now
          </p>
        </div>
      </div>

      <MovieGrid
        isLoading={isLoading}
        error={error}
        isEmpty={!movies || movies.length === 0}
        emptyMessage="No trending movies available"
      >
        {movies?.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </MovieGrid>

      {movies && movies.length > 0 && (
        <div className="flex justify-center gap-2 pt-4">
          <Button
            variant="outline"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={page === 1}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            onClick={() => setPage((p) => p + 1)}
          >
            Next
          </Button>
        </div>
      )}
    </div>
  );
}
