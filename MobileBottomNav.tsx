import React from 'react';
import { Home, Flame, Search, Bookmark, Radio } from 'lucide-react';
import { NewsCategory } from '../types';

interface MobileBottomNavProps {
  currentCategory: NewsCategory;
  onSelectCategory: (cat: NewsCategory) => void;
  onOpenSearch: () => void;
  onOpenSaved: () => void;
  onOpenLive: () => void;
  savedCount: number;
  darkMode: boolean;
}

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({
  currentCategory,
  onSelectCategory,
  onOpenSearch,
  onOpenSaved,
  onOpenLive,
  savedCount,
  darkMode
}) => {
  return (
    <div className={`lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t backdrop-blur-md transition ${
      darkMode ? 'bg-slate-950/90 border-slate-800 text-slate-300' : 'bg-white/90 border-slate-200 text-slate-700'
    }`}>
      <div className="grid grid-cols-5 py-2 px-1 text-[10px] font-bold text-center">
        <button
          onClick={() => onSelectCategory('Home')}
          className={`flex flex-col items-center space-y-1 py-1 ${
            currentCategory === 'Home' ? 'text-red-600' : ''
          }`}
        >
          <Home className="w-5 h-5" />
          <span>Home</span>
        </button>

        <button
          onClick={() => onSelectCategory('Latest')}
          className={`flex flex-col items-center space-y-1 py-1 ${
            currentCategory === 'Latest' ? 'text-red-600' : ''
          }`}
        >
          <Flame className="w-5 h-5" />
          <span>Latest</span>
        </button>

        <button
          onClick={onOpenSearch}
          className="flex flex-col items-center space-y-1 py-1 hover:text-red-600 transition"
        >
          <Search className="w-5 h-5" />
          <span>Search</span>
        </button>

        <button
          onClick={onOpenSaved}
          className="flex flex-col items-center space-y-1 py-1 relative hover:text-red-600 transition"
        >
          <Bookmark className="w-5 h-5" />
          <span>Saved</span>
          {savedCount > 0 && (
            <span className="absolute top-0 right-3 bg-red-600 text-white text-[9px] w-3.5 h-3.5 rounded-full flex items-center justify-center font-bold">
              {savedCount}
            </span>
          )}
        </button>

        <button
          onClick={onOpenLive}
          className={`flex flex-col items-center space-y-1 py-1 ${
            currentCategory === 'Live' ? 'text-red-600' : 'text-red-600 font-extrabold'
          }`}
        >
          <Radio className="w-5 h-5 animate-pulse" />
          <span>Live</span>
        </button>
      </div>
    </div>
  );
};
