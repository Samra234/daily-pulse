import React, { useState } from 'react';
import {
  Newspaper,
  Search,
  Bookmark,
  Sun,
  Moon,
  Radio,
  Menu,
  X,
  Globe,
  Sparkles,
  User,
  Check,
  Zap
} from 'lucide-react';
import { NewsCategory } from '../types';

interface HeaderProps {
  currentCategory: NewsCategory;
  onSelectCategory: (cat: NewsCategory) => void;
  onOpenSearch: () => void;
  onOpenSaved: () => void;
  onOpenLive: () => void;
  onOpenAccount: () => void;
  savedCount: number;
  darkMode: boolean;
  onToggleDarkMode: () => void;
  onTriggerAutoWorldwide: () => void;
  isAutoFetching: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  currentCategory,
  onSelectCategory,
  onOpenSearch,
  onOpenSaved,
  onOpenLive,
  onOpenAccount,
  savedCount,
  darkMode,
  onToggleDarkMode,
  onTriggerAutoWorldwide,
  isAutoFetching
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const categories: NewsCategory[] = [
    'Home',
    'Latest',
    'Pakistan',
    'World',
    'Politics',
    'Business',
    'Technology',
    'Sports',
    'Entertainment',
    'Health',
    'Lifestyle',
    'Video',
    'Live'
  ];

  const currentDateStr = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'short',
    day: 'numeric',
    year: 'numeric'
  });

  return (
    <header className={`sticky top-0 z-40 transition-colors duration-200 border-b ${
      darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
    }`}>
      {/* Topmost Live & Meta Utility Bar */}
      <div className={`text-xs py-2 px-4 border-b transition-colors ${
        darkMode ? 'bg-slate-900 border-slate-800 text-slate-400' : 'bg-slate-100 border-slate-200 text-slate-600'
      }`}>
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            {/* Live Indicator Button */}
            <button
              id="live-status-button"
              onClick={onOpenLive}
              className="flex items-center space-x-1.5 bg-red-600 hover:bg-red-700 text-white font-bold px-2.5 py-0.5 rounded-full transition text-[11px] uppercase tracking-wider animate-pulse"
            >
              <Radio className="w-3 h-3 animate-ping" />
              <span>LIVE</span>
            </button>
            <span className="hidden sm:inline-block font-medium">{currentDateStr}</span>
            <span className="hidden md:inline-block text-slate-400">|</span>
            <span className="hidden md:flex items-center space-x-1 text-slate-600 dark:text-slate-400">
              <Globe className="w-3.5 h-3.5 text-blue-500" />
              <span>Global Edition • Islamabad & Worldwide</span>
            </span>
          </div>

          <div className="flex items-center space-x-3 sm:space-x-4">
            {/* Automated Worldwide Feed Trigger Button */}
            <button
              id="auto-worldwide-fetch-button"
              onClick={onTriggerAutoWorldwide}
              disabled={isAutoFetching}
              className={`flex items-center space-x-1 px-2.5 py-1 rounded text-[11px] font-medium border transition ${
                isAutoFetching
                  ? 'bg-blue-600 text-white border-blue-600 animate-pulse'
                  : darkMode
                  ? 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
              title="Automatically poll and process new worldwide stories using AI"
            >
              <Zap className={`w-3 h-3 ${isAutoFetching ? 'animate-spin' : 'text-amber-500'}`} />
              <span className="hidden sm:inline">
                {isAutoFetching ? 'Fetching Live Feeds...' : 'Auto Worldwide Fetch'}
              </span>
              <span className="sm:hidden">Auto Feed</span>
            </button>

            {/* Separate HTML file link */}
            <a
              href="/daily-pulse-standalone.html"
              target="_blank"
              rel="noopener noreferrer"
              className={`flex items-center space-x-1 px-2.5 py-1 rounded text-[11px] font-bold border transition ${
                darkMode
                  ? 'bg-slate-800 border-slate-700 text-slate-300 hover:text-white'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
              title="Open standalone HTML file version"
            >
              <span>HTML File 📄</span>
            </a>

            {/* Dark mode toggle */}
            <button
              id="dark-mode-toggle"
              onClick={onToggleDarkMode}
              className="p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 transition"
              title="Toggle Theme"
            >
              {darkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-slate-700" />}
            </button>

            {/* Saved Articles */}
            <button
              id="saved-articles-button"
              onClick={onOpenSaved}
              className="flex items-center space-x-1 relative p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 transition"
              title="Saved Reading List"
            >
              <Bookmark className="w-4 h-4 text-red-600" />
              {savedCount > 0 && (
                <span className="bg-red-600 text-white text-[10px] font-bold rounded-full w-4 h-4 flex items-center justify-center">
                  {savedCount}
                </span>
              )}
            </button>

            {/* User Account */}
            <button
              id="user-account-button"
              onClick={onOpenAccount}
              className="flex items-center space-x-1.5 p-1 rounded hover:bg-slate-200 dark:hover:bg-slate-800 transition"
            >
              <User className="w-4 h-4" />
              <span className="hidden lg:inline text-[11px] font-semibold">Account</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Brand Logo Header */}
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <button
            id="mobile-menu-toggle"
            className="lg:hidden p-2 rounded hover:bg-slate-100 dark:hover:bg-slate-800"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          <div
            onClick={() => onSelectCategory('Home')}
            className="cursor-pointer group flex items-center space-x-3"
          >
            <div className="w-10 h-10 bg-red-600 text-white flex items-center justify-center rounded font-black text-xl shadow-md group-hover:scale-105 transition transform">
              P
            </div>
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight font-serif uppercase">
                THE DAILY PULSE
              </h1>
              <p className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 tracking-wider uppercase font-medium">
                News That Matters. Stories That Move You.
              </p>
            </div>
          </div>
        </div>

        {/* Right Search Bar */}
        <div className="flex items-center space-x-2">
          <button
            id="header-search-button"
            onClick={onOpenSearch}
            className={`flex items-center space-x-2 px-3 py-1.5 rounded-full border text-sm transition ${
              darkMode
                ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
            }`}
          >
            <Search className="w-4 h-4 text-red-600" />
            <span className="hidden sm:inline text-xs font-medium pr-2">Search news, topics, country...</span>
          </button>
        </div>
      </div>

      {/* Primary Category Navigation Bar */}
      <nav className={`hidden lg:block border-t transition-colors ${
        darkMode ? 'border-slate-800 bg-slate-950' : 'border-slate-200 bg-white'
      }`}>
        <div className="max-w-7xl mx-auto px-4 flex items-center space-x-1 overflow-x-auto no-scrollbar py-1">
          {categories.map((cat) => {
            const isActive = currentCategory === cat;
            return (
              <button
                key={cat}
                id={`nav-category-${cat.toLowerCase().replace(/\s+/g, '-')}`}
                onClick={() => onSelectCategory(cat)}
                className={`px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition relative whitespace-nowrap rounded-sm ${
                  isActive
                    ? 'text-red-600 dark:text-red-500 font-extrabold'
                    : 'text-slate-700 dark:text-slate-300 hover:text-red-600 dark:hover:text-red-400'
                }`}
              >
                {cat === 'Live' && <span className="inline-block w-2 h-2 rounded-full bg-red-600 mr-1.5 animate-pulse"></span>}
                {cat}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-red-600 rounded-full" />
                )}
              </button>
            );
          })}
        </div>
      </nav>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className={`lg:hidden border-t p-4 space-y-2 ${
          darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-900'
        }`}>
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-slate-200 dark:border-slate-800">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => {
                  onSelectCategory(cat);
                  setMobileMenuOpen(false);
                }}
                className={`text-left px-3 py-2 text-xs font-bold uppercase rounded ${
                  currentCategory === cat
                    ? 'bg-red-600 text-white'
                    : 'hover:bg-slate-200 dark:hover:bg-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="pt-2 flex items-center justify-between text-xs text-slate-500">
            <span>The Daily Pulse • Realtime Edition</span>
            <button
              onClick={() => {
                onOpenLive();
                setMobileMenuOpen(false);
              }}
              className="text-red-600 font-bold uppercase"
            >
              🔴 Live Updates
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
