import React from 'react';
import { Article } from '../types';
import { Film, Music, Tv, Star, Calendar, Clock } from 'lucide-react';

interface EntertainmentSectionProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  darkMode: boolean;
}

export const EntertainmentSection: React.FC<EntertainmentSectionProps> = ({
  articles,
  onSelectArticle,
  darkMode
}) => {
  const entertainmentArticles = articles.filter((a) => a.category === 'Entertainment');

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-3 border-b-2 border-purple-600">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-purple-600 text-white rounded-lg">
            <Film className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-black font-serif uppercase tracking-tight text-slate-900 dark:text-slate-100">
              Entertainment
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Cinema premieres, music releases, television reviews & celebrity spot checks
            </p>
          </div>
        </div>
      </div>

      {/* Large Image Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {entertainmentArticles.slice(0, 6).map((story) => (
          <div
            key={story.id}
            onClick={() => onSelectArticle(story)}
            className={`group cursor-pointer rounded-xl overflow-hidden border transition duration-200 ${
              darkMode
                ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
                : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
            }`}
          >
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img
                src={story.image}
                alt={story.headline}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
              <span className="absolute top-3 left-3 bg-purple-600 text-white font-bold text-[10px] uppercase px-2.5 py-1 rounded">
                {story.subCategory || 'SHOWBIZ'}
              </span>
            </div>

            <div className="p-5">
              <div className="flex items-center space-x-2 text-[11px] text-slate-500 mb-2 font-medium">
                <Clock className="w-3 h-3 text-slate-400" />
                <span>{story.timeAgo}</span>
              </div>

              <h4 className="text-lg font-bold font-serif text-slate-900 dark:text-slate-100 group-hover:text-purple-600 transition leading-snug line-clamp-2 mb-2">
                {story.headline}
              </h4>

              <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                {story.summary}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
