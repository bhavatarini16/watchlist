import type { TMDBVideo } from './tmdbClient';

export function selectTrailer(videos: TMDBVideo[]): string | null {
  if (videos.length === 0) return null;

  const youtubeVideos = videos.filter(v => v.site === 'YouTube');
  if (youtubeVideos.length === 0) return null;

  const officialTrailer = youtubeVideos.find(
    v => v.official && v.type === 'Trailer'
  );
  if (officialTrailer) {
    return `https://www.youtube.com/embed/${officialTrailer.key}`;
  }

  const anyTrailer = youtubeVideos.find(v => v.type === 'Trailer');
  if (anyTrailer) {
    return `https://www.youtube.com/embed/${anyTrailer.key}`;
  }

  return `https://www.youtube.com/embed/${youtubeVideos[0].key}`;
}
