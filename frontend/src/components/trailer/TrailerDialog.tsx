import { useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { useMovieVideos } from '../../hooks/useTmdbMovies';
import { useMarkAsWatched } from '../../hooks/useQueries';
import { selectTrailer } from '../../lib/trailerSelection';
import { toast } from 'sonner';
import { AlertCircle } from 'lucide-react';

interface TrailerDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  tmdbId: string;
  movieTitle: string;
}

export default function TrailerDialog({ open, onOpenChange, tmdbId, movieTitle }: TrailerDialogProps) {
  const { data: videos, isLoading, error } = useMovieVideos(tmdbId);
  const markAsWatched = useMarkAsWatched();

  useEffect(() => {
    if (open && videos && videos.length > 0) {
      markAsWatched.mutate(tmdbId, {
        onError: () => {
          toast.error('Failed to mark as watched');
        },
      });
    }
  }, [open, videos, tmdbId]);

  const trailerUrl = videos ? selectTrailer(videos) : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-4xl p-0">
        <DialogHeader className="p-6 pb-0">
          <DialogTitle>{movieTitle}</DialogTitle>
        </DialogHeader>
        <div className="aspect-video bg-black">
          {isLoading && (
            <div className="flex items-center justify-center h-full">
              <div className="h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent" />
            </div>
          )}
          {error && (
            <div className="flex flex-col items-center justify-center h-full text-white gap-3">
              <AlertCircle className="h-12 w-12" />
              <p>Failed to load trailer</p>
            </div>
          )}
          {!isLoading && !error && trailerUrl && (
            <iframe
              src={trailerUrl}
              title={`${movieTitle} Trailer`}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          )}
          {!isLoading && !error && !trailerUrl && (
            <div className="flex flex-col items-center justify-center h-full text-white gap-3">
              <AlertCircle className="h-12 w-12" />
              <p>No trailer available for this movie</p>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
