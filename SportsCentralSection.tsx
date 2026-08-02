import React, { useState } from 'react';
import { Article, SportsScore } from '../types';
import { Trophy, Clock, Flame, ChevronRight, Activity } from 'lucide-react';

interface SportsCentralSectionProps {
  articles: Article[];
  scores: SportsScore[];
  onSelectArticle: (article: Article) => void;
  darkMode: boolean;
}

export const SportsCentralSection: React.FC<SportsCentralSectionProps> = ({
  articles,
  scores,
  onSelectArticle,
  darkMode
}) => {
  const [activeSport, setActiveSport] = useState<'All' | 'Cricket' | 'Football' | 'Tennis' | 'Basketball'>('All');

  const sportsArticles = articles.filter((a) => a.category === 'Sports');

  return (
    <section className={`py-10 my-8 border-y transition-colors ${
      darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-100/60 border-slate-200'
    }`}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-4 border-b-2 border-emerald-500 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-emerald-600 text-white rounded-lg">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-black font-serif uppercase tracking-tight text-slate-900 dark:text-slate-100">
                Sports Central
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                Live match scorecards, series standings, fixtures & post-match reaction
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {['All', 'Cricket', 'Football', 'Tennis', 'Basketball'].map((sp) => (
              <button
                key={sp}
                onClick={() => setActiveSport(sp as any)}
                className={`px-3 py-1 rounded text-xs font-bold uppercase transition ${
                  activeSport === sp
                    ? 'bg-emerald-600 text-white'
                    : darkMode
                    ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                    : 'bg-white text-slate-700 border hover:bg-slate-50'
                }`}
              >
                {sp}
              </button>
            ))}
          </div>
        </div>

        {/* Scoreboard Carousel Bar */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {scores.map((sc) => (
            <div
              key={sc.id}
              className={`p-4 rounded-xl border flex flex-col justify-between shadow-xs ${
                darkMode ? 'bg-slate-950 border-slate-800' : 'bg-white border-slate-200'
              }`}
            >
              <div className="flex items-center justify-between text-[11px] font-bold text-slate-400 mb-2">
                <span>{sc.tournament}</span>
                <span className={`px-2 py-0.5 rounded text-[10px] uppercase font-black ${
                  sc.status === 'LIVE' ? 'bg-red-600 text-white animate-pulse' : 'bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}>
                  {sc.status}
                </span>
              </div>

              <div className="space-y-2 my-2">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{sc.team1.flag}</span>
                    <span className="font-extrabold text-xs uppercase tracking-wider text-slate-900 dark:text-slate-100">{sc.team1.name}</span>
                  </div>
                  <span className="font-mono font-black text-sm text-emerald-600 dark:text-emerald-400">{sc.team1.score}</span>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <span className="text-lg">{sc.team2.flag}</span>
                    <span className="font-extrabold text-xs uppercase tracking-wider text-slate-900 dark:text-slate-100">{sc.team2.name}</span>
                  </div>
                  <span className="font-mono font-black text-sm text-slate-700 dark:text-slate-300">{sc.team2.score}</span>
                </div>
              </div>

              <div className="mt-2 pt-2 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-[11px] text-slate-500 font-semibold">
                <span className="text-red-600 dark:text-red-400 font-bold">{sc.resultText}</span>
                <span className="text-[10px]">{sc.timeInfo}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Featured Sports News */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {sportsArticles.slice(0, 3).map((article) => (
            <div
              key={article.id}
              onClick={() => onSelectArticle(article)}
              className={`group cursor-pointer rounded-xl overflow-hidden border p-4 flex flex-col justify-between transition ${
                darkMode
                  ? 'bg-slate-950 border-slate-800 hover:border-slate-700'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
              }`}
            >
              <div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-lg mb-3 bg-slate-800">
                  <img
                    src={article.image}
                    alt={article.headline}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                  />
                  <span className="absolute top-2 left-2 bg-emerald-600 text-white font-bold text-[10px] uppercase px-2 py-0.5 rounded">
                    {article.subCategory || 'SPORTS'}
                  </span>
                </div>

                <div className="flex items-center space-x-2 text-[11px] text-slate-400 mb-1.5 font-medium">
                  <Clock className="w-3 h-3" />
                  <span>{article.timeAgo}</span>
                </div>

                <h4 className="text-base font-bold font-serif text-slate-900 dark:text-slate-100 group-hover:text-emerald-600 transition leading-snug line-clamp-2 mb-2">
                  {article.headline}
                </h4>

                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2">
                  {article.summary}
                </p>
              </div>

              <div className="pt-3 text-[11px] font-bold text-emerald-600 flex items-center justify-between">
                <span>Full Story & Highlights</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
