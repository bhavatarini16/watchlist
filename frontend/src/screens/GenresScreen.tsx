import { useState } from 'react';
import { Film } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useMoviesByGenre } from '../hooks/useTmdbMovies';
import MovieGrid from '../components/movies/MovieGrid';
import MovieCard from '../components/movies/MovieCard';

const GENRES = [
  { id: 28, name: 'Action' },
  { id: 35, name: 'Comedy' },
  { id: 27, name: 'Horror' },
  { id: 10749, name: 'Romance' },
  { id: 878, name: 'Sci-Fi' },
  { id: 53, name: 'Thriller' },
  { id: 18, name: 'Drama' },
  { id: 16, name: 'Animation' },
  { id: 12, name: 'Adventure' },
  { id: 14, name: 'Fantasy' },
];

export default function GenresScreen() {
  const [selectedGenre, setSelectedGenre] = useState(GENRES[0]);
  const [page, setPage] = useState(1);

  const { data: movies, isLoading, error } = useMoviesByGenre(selectedGenre.id, page);

  const handleGenreChange = (genre: typeof GENRES[0]) => {
    setSelectedGenre(genre);
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <Film className="h-8 w-8 text-primary" />
        <div>
          <h1 className="text-3xl font-bold">Browse by Genre</h1>
          <p className="text-muted-foreground">
            Explore movies by your favorite genres
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {GENRES.map((genre) => (
          <Button
            key={genre.id}
            variant={selectedGenre.id === genre.id ? 'default' : 'outline'}
            size="sm"
            onClick={() => handleGenreChange(genre)}
          >
            {genre.name}
          </Button>
        ))}
      </div>

      <MovieGrid
        isLoading={isLoading}
        error={error}
        isEmpty={!movies || movies.length === 0}
        emptyMessage={`No ${selectedGenre.name.toLowerCase()} movies found`}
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
