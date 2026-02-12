import { getEnvConfig } from './env';

export interface TMDBMovie {
  id: number;
  title: string;
  overview: string;
  poster_path: string | null;
  backdrop_path: string | null;
  release_date: string;
  vote_average: number;
  genre_ids?: number[];
  genres?: Array<{ id: number; name: string }>;
}

export interface TMDBVideo {
  id: string;
  key: string;
  name: string;
  site: string;
  type: string;
  official: boolean;
}

interface TMDBResponse<T> {
  results: T[];
  page: number;
  total_pages: number;
  total_results: number;
}

interface TMDBVideosResponse {
  results: TMDBVideo[];
}

class TMDBClient {
  private baseUrl = 'https://api.themoviedb.org/3';
  private imageBaseUrl = 'https://image.tmdb.org/t/p';

  private getApiKey(): string {
    const config = getEnvConfig();
    return config.tmdbApiKey;
  }

  private async fetch<T>(endpoint: string, params: Record<string, string> = {}): Promise<T> {
    const apiKey = this.getApiKey();
    const url = new URL(`${this.baseUrl}${endpoint}`);
    url.searchParams.append('api_key', apiKey);
    Object.entries(params).forEach(([key, value]) => {
      url.searchParams.append(key, value);
    });

    const response = await fetch(url.toString());
    if (!response.ok) {
      throw new Error(`TMDB API error: ${response.statusText}`);
    }
    return response.json();
  }

  async discoverMovies(page: number = 1): Promise<TMDBMovie[]> {
    const data = await this.fetch<TMDBResponse<TMDBMovie>>('/discover/movie', {
      page: page.toString(),
      sort_by: 'popularity.desc',
    });
    return data.results;
  }

  async searchMovies(query: string, page: number = 1): Promise<TMDBMovie[]> {
    const data = await this.fetch<TMDBResponse<TMDBMovie>>('/search/movie', {
      query,
      page: page.toString(),
    });
    return data.results;
  }

  async getTrendingMovies(page: number = 1): Promise<TMDBMovie[]> {
    const data = await this.fetch<TMDBResponse<TMDBMovie>>('/trending/movie/week', {
      page: page.toString(),
    });
    return data.results;
  }

  async getMoviesByGenre(genreId: number, page: number = 1): Promise<TMDBMovie[]> {
    const data = await this.fetch<TMDBResponse<TMDBMovie>>('/discover/movie', {
      with_genres: genreId.toString(),
      page: page.toString(),
      sort_by: 'popularity.desc',
    });
    return data.results;
  }

  async getMovieDetails(tmdbId: string): Promise<TMDBMovie> {
    return this.fetch<TMDBMovie>(`/movie/${tmdbId}`);
  }

  async getMovieVideos(tmdbId: string): Promise<TMDBVideo[]> {
    const data = await this.fetch<TMDBVideosResponse>(`/movie/${tmdbId}/videos`);
    return data.results;
  }

  getPosterUrl(path: string | null, size: 'w185' | 'w342' | 'w500' | 'original' = 'w342'): string {
    if (!path) return '/assets/generated/empty-state-movies.dim_1200x800.png';
    return `${this.imageBaseUrl}/${size}${path}`;
  }

  getBackdropUrl(path: string | null, size: 'w780' | 'w1280' | 'original' = 'w780'): string {
    if (!path) return '/assets/generated/empty-state-movies.dim_1200x800.png';
    return `${this.imageBaseUrl}/${size}${path}`;
  }
}

export const tmdbClient = new TMDBClient();
