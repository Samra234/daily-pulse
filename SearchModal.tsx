import React, { useState } from 'react';
import { Article } from '../types';
import { Search, X, Clock, ArrowRight } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  darkMode: boolean;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  articles,
  onSelectArticle,
  darkMode
}) => {
  const [query, setQuery] = useState('');

  if (!isOpen) return null;

  const filtered = query.trim()
    ? articles.filter(
        (a) =>
          a.headline.toLowerCase().includes(query.toLowerCase()) ||
          a.summary.toLowerCase().includes(query.toLowerCase()) ||
          a.category.toLowerCase().includes(query.toLowerCase()) ||
          a.tags.some((t) => t.toLowerCase().includes(query.toLowerCase()))
      )
    : articles.slice(0, 5);

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-start justify-center p-4 pt-16 sm:pt-24">
      <div className={`w-full max-w-3xl rounded-2xl overflow-hidden border shadow-2xl transition ${
        darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Search Input Box */}
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center space-x-3">
          <Search className="w-6 h-6 text-red-600 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search news, topics, people, countries..."
            className="w-full bg-transparent border-0 outline-none text-base sm:text-lg font-medium placeholder-slate-400"
          />
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-900 dark:hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Quick Topics Tags */}
        <div className="p-3 bg-slate-50 dark:bg-slate-950/50 border-b border-slate-200 dark:border-slate-800 flex items-center space-x-2 overflow-x-auto no-scrollbar text-xs">
          <span className="text-slate-400 font-bold shrink-0">Popular:</span>
          {['AI', 'Pakistan', 'Economy', 'Markets', 'Cricket', 'Cybersecurity', 'Geneva'].map((tag) => (
            <button
              key={tag}
              onClick={() => setQuery(tag)}
              className="px-2.5 py-1 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-red-600 hover:text-white transition font-medium whitespace-nowrap"
            >
              #{tag}
            </button>
          ))}
        </div>

        {/* Results List */}
        <div className="max-h-[60vh] overflow-y-auto p-4 space-y-3">
          <div className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
            {query.trim() ? `Search Results for "${query}" (${filtered.length})` : 'Recent Top Stories'}
          </div>

          {filtered.length > 0 ? (
            filtered.map((item) => (
              <div
                key={item.id}
                onClick={() => {
                  onSelectArticle(item);
                  onClose();
                }}
                className={`group cursor-pointer p-3 rounded-xl border flex space-x-4 items-center transition ${
                  darkMode ? 'bg-slate-950 border-slate-800 hover:border-slate-700' : 'bg-slate-50 border-slate-200 hover:border-slate-300'
                }`}
              >
                <img
                  src={item.image}
                  alt={item.headline}
                  className="w-20 h-16 object-cover rounded-lg shrink-0 bg-slate-800"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center space-x-2 text-[10px] text-slate-400 mb-1 font-bold uppercase">
                    <span className="text-red-600">{item.category}</span>
                    <span>•</span>
                    <span>{item.timeAgo}</span>
                  </div>
                  <h4 className="text-sm font-bold font-serif text-slate-900 dark:text-slate-100 group-hover:text-red-600 transition line-clamp-1">
                    {item.headline}
                  </h4>
                  <p className="text-xs text-slate-500 line-clamp-1">
                    {item.summary}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-slate-400 group-hover:text-red-600 group-hover:translate-x-1 transition shrink-0" />
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-slate-500 text-sm">
              No matching news articles found for "{query}".
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
