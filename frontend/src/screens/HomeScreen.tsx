import { useState } from 'react';
import { Search } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { useDiscoverMovies, useSearchMovies } from '../hooks/useTmdbMovies';
import MovieGrid from '../components/movies/MovieGrid';
import MovieCard from '../components/movies/MovieCard';

export default function HomeScreen() {
  const [searchQuery, setSearchQuery] = useState('');
  const [activeSearch, setActiveSearch] = useState('');
  const [page, setPage] = useState(1);

  const { data: discoverMovies, isLoading: discoverLoading, error: discoverError } = useDiscoverMovies(page);
  const { data: searchMovies, isLoading: searchLoading, error: searchError } = useSearchMovies(activeSearch, page);

  const isSearching = activeSearch.length > 0;
  const movies = isSearching ? searchMovies : discoverMovies;
  const isLoading = isSearching ? searchLoading : discoverLoading;
  const error = isSearching ? searchError : discoverError;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveSearch(searchQuery);
    setPage(1);
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    setActiveSearch('');
    setPage(1);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold mb-2">Discover Movies</h1>
        <p className="text-muted-foreground">
          Browse popular movies and search for your favorites
        </p>
      </div>

      <form onSubmit={handleSearch} className="flex gap-2">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="text"
            placeholder="Search for movies..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-9"
          />
        </div>
        {isSearching ? (
          <Button type="button" variant="outline" onClick={handleClearSearch}>
            Clear
          </Button>
        ) : (
          <Button type="submit">Search</Button>
        )}
      </form>

      <MovieGrid
        isLoading={isLoading}
        error={error}
        isEmpty={!movies || movies.length === 0}
        emptyMessage={isSearching ? 'No movies found for your search' : 'No movies available'}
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
