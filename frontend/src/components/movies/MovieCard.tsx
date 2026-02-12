import { useState } from 'react';
import { Bookmark, Heart, Play, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { tmdbClient, type TMDBMovie } from '../../lib/tmdbClient';
import { useAddToWatchlist, useAddToFavourites, useGetWatchlist, useGetFavourites } from '../../hooks/useQueries';
import TrailerDialog from '../trailer/TrailerDialog';
import { toast } from 'sonner';

interface MovieCardProps {
  movie: TMDBMovie;
}

export default function MovieCard({ movie }: MovieCardProps) {
  const [showTrailer, setShowTrailer] = useState(false);
  const addToWatchlist = useAddToWatchlist();
  const addToFavourites = useAddToFavourites();
  const { data: watchlist = [] } = useGetWatchlist();
  const { data: favourites = [] } = useGetFavourites();

  const isInWatchlist = watchlist.includes(movie.id.toString());
  const isInFavourites = favourites.includes(movie.id.toString());

  const handleAddToWatchlist = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await addToWatchlist.mutateAsync(movie.id.toString());
      toast.success('Added to watchlist');
    } catch (error) {
      toast.error('Failed to add to watchlist');
    }
  };

  const handleAddToFavourites = async (e: React.MouseEvent) => {
    e.stopPropagation();
    try {
      await addToFavourites.mutateAsync(movie.id.toString());
      toast.success('Added to favourites');
    } catch (error) {
      toast.error('Failed to add to favourites');
    }
  };

  const handleWatchTrailer = (e: React.MouseEvent) => {
    e.stopPropagation();
    setShowTrailer(true);
  };

  const posterUrl = tmdbClient.getPosterUrl(movie.poster_path, 'w342');
  const releaseYear = movie.release_date ? new Date(movie.release_date).getFullYear() : 'N/A';

  return (
    <>
      <Card className="group overflow-hidden hover:shadow-lg transition-shadow">
        <div className="relative aspect-[2/3] overflow-hidden bg-muted">
          <img
            src={posterUrl}
            alt={movie.title}
            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
            <div className="absolute bottom-0 left-0 right-0 p-3 space-y-2">
              <Button
                size="sm"
                className="w-full gap-2"
                onClick={handleWatchTrailer}
              >
                <Play className="h-4 w-4" />
                Watch Trailer
              </Button>
              <div className="grid grid-cols-2 gap-2">
                <Button
                  size="sm"
                  variant="secondary"
                  className="gap-1"
                  onClick={handleAddToWatchlist}
                  disabled={isInWatchlist || addToWatchlist.isPending}
                >
                  <Bookmark className={`h-3 w-3 ${isInWatchlist ? 'fill-current' : ''}`} />
                  <span className="text-xs">Watchlist</span>
                </Button>
                <Button
                  size="sm"
                  variant="secondary"
                  className="gap-1"
                  onClick={handleAddToFavourites}
                  disabled={isInFavourites || addToFavourites.isPending}
                >
                  <Heart className={`h-3 w-3 ${isInFavourites ? 'fill-current' : ''}`} />
                  <span className="text-xs">Favourite</span>
                </Button>
              </div>
            </div>
          </div>
        </div>
        <CardContent className="p-3">
          <h3 className="font-semibold text-sm line-clamp-2 mb-1" title={movie.title}>
            {movie.title}
          </h3>
          <div className="flex items-center justify-between text-xs text-muted-foreground">
            <span>{releaseYear}</span>
            {movie.vote_average > 0 && (
              <Badge variant="secondary" className="gap-1 px-1.5 py-0">
                <Star className="h-3 w-3 fill-current text-yellow-500" />
                {movie.vote_average.toFixed(1)}
              </Badge>
            )}
          </div>
        </CardContent>
      </Card>

      <TrailerDialog
        open={showTrailer}
        onOpenChange={setShowTrailer}
        tmdbId={movie.id.toString()}
        movieTitle={movie.title}
      />
    </>
  );
}
