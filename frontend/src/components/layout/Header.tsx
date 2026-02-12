import { Film } from 'lucide-react';
import LoginButton from '../auth/LoginButton';
import ThemeToggle from '../theme/ThemeToggle';
import type { View } from '../../App';

interface HeaderProps {
  currentView: View;
  onViewChange: (view: View) => void;
}

export default function Header({ currentView, onViewChange }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4 max-w-7xl">
        <button
          onClick={() => onViewChange('home')}
          className="flex items-center gap-2 font-bold text-xl hover:opacity-80 transition-opacity"
        >
          <img 
            src="/assets/generated/app-logo.dim_512x512.png" 
            alt="MovieList" 
            className="w-8 h-8"
          />
          <span className="hidden sm:inline">MovieList</span>
        </button>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <LoginButton />
        </div>
      </div>
    </header>
  );
}
