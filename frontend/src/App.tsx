import { useEffect, useState } from 'react';
import { useInternetIdentity } from './hooks/useInternetIdentity';
import { useGetCallerUserProfile } from './hooks/useQueries';
import { useQueryClient } from '@tanstack/react-query';
import { ThemeProvider } from 'next-themes';
import { Toaster } from '@/components/ui/sonner';
import Header from './components/layout/Header';
import BottomNav from './components/navigation/BottomNav';
import ProfileSetupDialog from './components/auth/ProfileSetupDialog';
import HomeScreen from './screens/HomeScreen';
import TrendingScreen from './screens/TrendingScreen';
import WatchlistScreen from './screens/WatchlistScreen';
import FavouritesScreen from './screens/FavouritesScreen';
import RecentlyWatchedScreen from './screens/RecentlyWatchedScreen';
import GenresScreen from './screens/GenresScreen';

export type View = 'home' | 'trending' | 'watchlist' | 'favourites' | 'recently-watched' | 'genres';

export default function App() {
  const { identity, isInitializing } = useInternetIdentity();
  const queryClient = useQueryClient();
  const [currentView, setCurrentView] = useState<View>('home');
  
  const isAuthenticated = !!identity;
  
  const { data: userProfile, isLoading: profileLoading, isFetched } = useGetCallerUserProfile();
  
  const showProfileSetup = isAuthenticated && !profileLoading && isFetched && userProfile === null;

  useEffect(() => {
    if (!isAuthenticated) {
      queryClient.clear();
    }
  }, [isAuthenticated, queryClient]);

  const handleViewChange = (view: View) => {
    setCurrentView(view);
  };

  if (isInitializing) {
    return (
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <div className="flex h-screen items-center justify-center bg-background">
          <div className="text-center">
            <div className="mb-4 h-12 w-12 animate-spin rounded-full border-4 border-primary border-t-transparent mx-auto" />
            <p className="text-muted-foreground">Loading...</p>
          </div>
        </div>
      </ThemeProvider>
    );
  }

  if (!isAuthenticated) {
    return (
      <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <div className="flex min-h-screen flex-col bg-background">
          <Header currentView={currentView} onViewChange={handleViewChange} />
          <main className="flex-1 flex items-center justify-center px-4 py-12">
            <div className="text-center max-w-md">
              <img 
                src="/assets/generated/app-logo.dim_512x512.png" 
                alt="MovieList" 
                className="w-32 h-32 mx-auto mb-6"
              />
              <h1 className="text-3xl font-bold mb-3">Welcome to MovieList</h1>
              <p className="text-muted-foreground mb-8">
                Your personal movie watchlist. Sign in to start tracking movies you want to watch.
              </p>
            </div>
          </main>
          <Toaster />
        </div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <div className="flex min-h-screen flex-col bg-background pb-16">
        <Header currentView={currentView} onViewChange={handleViewChange} />
        
        <main className="flex-1 container mx-auto px-4 py-6 max-w-7xl">
          {currentView === 'home' && <HomeScreen />}
          {currentView === 'trending' && <TrendingScreen />}
          {currentView === 'watchlist' && <WatchlistScreen />}
          {currentView === 'favourites' && <FavouritesScreen />}
          {currentView === 'recently-watched' && <RecentlyWatchedScreen />}
          {currentView === 'genres' && <GenresScreen />}
        </main>

        <BottomNav currentView={currentView} onViewChange={handleViewChange} />
        
        <ProfileSetupDialog open={showProfileSetup} />
        <Toaster />
      </div>
    </ThemeProvider>
  );
}
