import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { UserProfile } from '../backend';

export function useGetCallerUserProfile() {
  const { actor, isFetching: actorFetching } = useActor();

  const query = useQuery<UserProfile | null>({
    queryKey: ['currentUserProfile'],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getCallerUserProfile();
    },
    enabled: !!actor && !actorFetching,
    retry: false,
  });

  return {
    ...query,
    isLoading: actorFetching || query.isLoading,
    isFetched: !!actor && query.isFetched,
  };
}

export function useSaveCallerUserProfile() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (profile: UserProfile) => {
      if (!actor) throw new Error('Actor not available');
      return actor.saveCallerUserProfile(profile);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['currentUserProfile'] });
    },
  });
}

export function useGetWatchlist() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['watchlist'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getWatchlist();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useAddToWatchlist() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tmdbId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addToWatchlist(tmdbId);
    },
    onMutate: async (tmdbId) => {
      await queryClient.cancelQueries({ queryKey: ['watchlist'] });
      const previous = queryClient.getQueryData<string[]>(['watchlist']);
      queryClient.setQueryData<string[]>(['watchlist'], (old = []) => [tmdbId, ...old]);
      return { previous };
    },
    onError: (err, tmdbId, context) => {
      queryClient.setQueryData(['watchlist'], context?.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['watchlist'] });
    },
  });
}

export function useRemoveFromWatchlist() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tmdbId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.removeFromWatchlist(tmdbId);
    },
    onMutate: async (tmdbId) => {
      await queryClient.cancelQueries({ queryKey: ['watchlist'] });
      const previous = queryClient.getQueryData<string[]>(['watchlist']);
      queryClient.setQueryData<string[]>(['watchlist'], (old = []) => old.filter(id => id !== tmdbId));
      return { previous };
    },
    onError: (err, tmdbId, context) => {
      queryClient.setQueryData(['watchlist'], context?.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['watchlist'] });
    },
  });
}

export function useGetFavourites() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<string[]>({
    queryKey: ['favourites'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getFavourites();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useAddToFavourites() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tmdbId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.addToFavourites(tmdbId);
    },
    onMutate: async (tmdbId) => {
      await queryClient.cancelQueries({ queryKey: ['favourites'] });
      const previous = queryClient.getQueryData<string[]>(['favourites']);
      queryClient.setQueryData<string[]>(['favourites'], (old = []) => [tmdbId, ...old]);
      return { previous };
    },
    onError: (err, tmdbId, context) => {
      queryClient.setQueryData(['favourites'], context?.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['favourites'] });
    },
  });
}

export function useRemoveFromFavourites() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tmdbId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.removeFromFavourites(tmdbId);
    },
    onMutate: async (tmdbId) => {
      await queryClient.cancelQueries({ queryKey: ['favourites'] });
      const previous = queryClient.getQueryData<string[]>(['favourites']);
      queryClient.setQueryData<string[]>(['favourites'], (old = []) => old.filter(id => id !== tmdbId));
      return { previous };
    },
    onError: (err, tmdbId, context) => {
      queryClient.setQueryData(['favourites'], context?.previous);
    },
    onSettled: () => {
      queryClient.invalidateQueries({ queryKey: ['favourites'] });
    },
  });
}

export function useGetRecentlyWatched() {
  const { actor, isFetching: actorFetching } = useActor();

  return useQuery<Array<[string, bigint]>>({
    queryKey: ['recentlyWatched'],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getRecentlyWatched();
    },
    enabled: !!actor && !actorFetching,
  });
}

export function useMarkAsWatched() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (tmdbId: string) => {
      if (!actor) throw new Error('Actor not available');
      return actor.markAsWatched(tmdbId);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['recentlyWatched'] });
    },
  });
}
