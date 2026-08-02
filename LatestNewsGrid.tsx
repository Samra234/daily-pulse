import React from 'react';
import { Article } from '../types';
import { Clock, Bookmark, Share2, MessageSquare, Flame } from 'lucide-react';

interface LatestNewsGridProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  onToggleBookmark: (articleId: string) => void;
  savedArticleIds: string[];
  darkMode: boolean;
}

export const LatestNewsGrid: React.FC<LatestNewsGridProps> = ({
  articles,
  onSelectArticle,
  onToggleBookmark,
  savedArticleIds,
  darkMode
}) => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      {/* Section Header */}
      <div className="flex items-center justify-between mb-8 pb-3 border-b-2 border-red-600">
        <div>
          <h3 className="text-2xl font-black font-serif uppercase tracking-tight text-slate-900 dark:text-slate-100">
            Latest News
          </h3>
          <p className="text-xs text-slate-500 font-medium mt-0.5">
            Updated in real-time across global bureaus and verified local desks
          </p>
        </div>
        <span className="text-xs font-bold uppercase tracking-widest text-slate-400">
          {articles.length} Stories
        </span>
      </div>

      {/* 3-Column Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {articles.map((article) => {
          const isSaved = savedArticleIds.includes(article.id);
          return (
            <div
              key={article.id}
              className={`group flex flex-col justify-between rounded-xl overflow-hidden border transition duration-200 ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
              }`}
            >
              <div>
                {/* Image Box */}
                <div
                  onClick={() => onSelectArticle(article)}
                  className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800 cursor-pointer"
                >
                  <img
                    src={article.image}
                    alt={article.headline}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <div className="absolute top-3 left-3 flex items-center space-x-2">
                    <span className="bg-slate-900/90 text-white text-[10px] font-bold uppercase px-2.5 py-1 rounded">
                      {article.category}
                    </span>
                    {article.isBreaking && (
                      <span className="bg-red-600 text-white text-[10px] font-bold uppercase px-2 py-0.5 rounded animate-pulse">
                        BREAKING
                      </span>
                    )}
                  </div>
                </div>

                {/* Body Content */}
                <div className="p-5">
                  <div className="flex items-center space-x-2 text-[11px] text-slate-500 mb-2 font-medium">
                    <Clock className="w-3 h-3 text-slate-400" />
                    <span>{article.timeAgo}</span>
                    <span>•</span>
                    <span>{article.readTime}</span>
                  </div>

                  <h4
                    onClick={() => onSelectArticle(article)}
                    className="text-lg font-bold font-serif text-slate-900 dark:text-slate-100 group-hover:text-red-600 transition leading-snug cursor-pointer line-clamp-2 mb-2"
                  >
                    {article.headline}
                  </h4>

                  <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-3 leading-relaxed mb-4">
                    {article.summary}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="px-5 pb-5 pt-2 flex items-center justify-between border-t border-slate-100 dark:border-slate-800 text-xs">
                <span className="text-slate-500 font-medium text-[11px]">
                  {article.source}
                </span>

                <div className="flex items-center space-x-3 text-slate-400">
                  <div className="flex items-center space-x-1 text-[11px]">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>{article.commentsCount}</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onToggleBookmark(article.id);
                    }}
                    className={`p-1 rounded transition ${
                      isSaved ? 'text-red-600' : 'hover:text-slate-700 dark:hover:text-slate-200'
                    }`}
                    title={isSaved ? "Remove bookmark" : "Save article"}
                  >
                    <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};
