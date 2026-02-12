import { useQuery, useInfiniteQuery } from '@tanstack/react-query';
import { tmdbClient, type TMDBMovie, type TMDBVideo } from '../lib/tmdbClient';

export function useDiscoverMovies(page: number = 1) {
  return useQuery<TMDBMovie[]>({
    queryKey: ['discover', page],
    queryFn: () => tmdbClient.discoverMovies(page),
    staleTime: 1000 * 60 * 5,
  });
}

export function useSearchMovies(query: string, page: number = 1) {
  return useQuery<TMDBMovie[]>({
    queryKey: ['search', query, page],
    queryFn: () => tmdbClient.searchMovies(query, page),
    enabled: query.length > 0,
    staleTime: 1000 * 60 * 5,
  });
}

export function useTrendingMovies(page: number = 1) {
  return useQuery<TMDBMovie[]>({
    queryKey: ['trending', page],
    queryFn: () => tmdbClient.getTrendingMovies(page),
    staleTime: 1000 * 60 * 5,
  });
}

export function useMoviesByGenre(genreId: number, page: number = 1) {
  return useQuery<TMDBMovie[]>({
    queryKey: ['genre', genreId, page],
    queryFn: () => tmdbClient.getMoviesByGenre(genreId, page),
    staleTime: 1000 * 60 * 5,
  });
}

export function useMovieDetails(tmdbId: string) {
  return useQuery<TMDBMovie>({
    queryKey: ['movie', tmdbId],
    queryFn: () => tmdbClient.getMovieDetails(tmdbId),
    staleTime: 1000 * 60 * 10,
  });
}

export function useMovieVideos(tmdbId: string) {
  return useQuery<TMDBVideo[]>({
    queryKey: ['videos', tmdbId],
    queryFn: () => tmdbClient.getMovieVideos(tmdbId),
    staleTime: 1000 * 60 * 10,
  });
}

export function useHydratedMovies(tmdbIds: string[]) {
  return useQuery<TMDBMovie[]>({
    queryKey: ['hydrated', tmdbIds.join(',')],
    queryFn: async () => {
      if (tmdbIds.length === 0) return [];
      const movies = await Promise.all(
        tmdbIds.map(id => tmdbClient.getMovieDetails(id).catch(() => null))
      );
      return movies.filter((m): m is TMDBMovie => m !== null);
    },
    enabled: tmdbIds.length > 0,
    staleTime: 1000 * 60 * 5,
  });
}
