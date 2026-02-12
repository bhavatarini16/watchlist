interface EnvConfig {
  tmdbApiKey: string;
}

export function getEnvConfig(): EnvConfig {
  const tmdbApiKey = import.meta.env.VITE_TMDB_API_KEY;

  if (!tmdbApiKey) {
    throw new Error(
      'TMDB API key is not configured. Please set VITE_TMDB_API_KEY in your environment variables.'
    );
  }

  return {
    tmdbApiKey,
  };
}
