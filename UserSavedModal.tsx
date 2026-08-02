import React from 'react';
import { Article } from '../types';
import { Bookmark, X, Trash2, ArrowRight, UserCheck } from 'lucide-react';

interface UserSavedModalProps {
  isOpen: boolean;
  onClose: () => void;
  savedArticles: Article[];
  onSelectArticle: (article: Article) => void;
  onRemoveSaved: (id: string) => void;
  darkMode: boolean;
}

export const UserSavedModal: React.FC<UserSavedModalProps> = ({
  isOpen,
  onClose,
  savedArticles,
  onSelectArticle,
  onRemoveSaved,
  darkMode
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
      <div className={`w-full max-w-2xl rounded-2xl overflow-hidden border shadow-2xl transition ${
        darkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Bookmark className="w-5 h-5 text-red-600 fill-current" />
            <h3 className="text-lg font-bold font-serif uppercase tracking-tight">
              Saved Reading List ({savedArticles.length})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-white"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="p-6 max-h-[60vh] overflow-y-auto space-y-4">
          {savedArticles.length > 0 ? (
            savedArticles.map((item) => (
              <div
                key={item.id}
                className={`p-4 rounded-xl border flex space-x-4 items-center justify-between transition ${
                  darkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div
                  onClick={() => {
                    onSelectArticle(item);
                    onClose();
                  }}
                  className="flex space-x-3 items-center flex-1 cursor-pointer min-w-0"
                >
                  <img src={item.image} alt={item.headline} className="w-16 h-12 object-cover rounded-md shrink-0" />
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold text-red-600 uppercase block mb-0.5">{item.category}</span>
                    <h4 className="text-xs font-bold font-serif line-clamp-1 hover:text-red-600 transition">
                      {item.headline}
                    </h4>
                    <span className="text-[10px] text-slate-400">{item.timeAgo}</span>
                  </div>
                </div>

                <button
                  onClick={() => onRemoveSaved(item.id)}
                  className="p-2 text-slate-400 hover:text-red-600 transition"
                  title="Remove from saved"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          ) : (
            <div className="py-12 text-center text-slate-500 text-sm">
              <Bookmark className="w-10 h-10 mx-auto text-slate-300 mb-2" />
              <p>No saved articles yet. Bookmark stories as you browse to read them offline later.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
