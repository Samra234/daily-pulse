import React from 'react';
import { Article, MarketTicker } from '../types';
import { ArrowRight, Clock, TrendingUp, Sparkles, ShieldCheck, Flame } from 'lucide-react';

interface HomepageHeroProps {
  topStory: Article;
  trendingItems: { rank: string; title: string; views: string; category: string }[];
  markets: MarketTicker[];
  onSelectArticle: (article: Article) => void;
  onSelectTrending: (title: string) => void;
  darkMode: boolean;
}

export const HomepageHero: React.FC<HomepageHeroProps> = ({
  topStory,
  trendingItems,
  markets,
  onSelectArticle,
  onSelectTrending,
  darkMode
}) => {
  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      {/* Quick Live Market Strip */}
      <div className={`mb-6 p-3 rounded-lg border flex items-center overflow-x-auto no-scrollbar space-x-6 text-xs transition ${
        darkMode ? 'bg-slate-900 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
      }`}>
        <div className="flex items-center space-x-1.5 font-bold uppercase tracking-wider text-red-600 shrink-0">
          <TrendingUp className="w-4 h-4" />
          <span>MARKETS TODAY</span>
        </div>
        <div className="flex items-center space-x-6 shrink-0">
          {markets.map((m, idx) => (
            <div key={idx} className="flex items-center space-x-2">
              <span className="font-bold">{m.symbol}:</span>
              <span className="font-mono">{m.price}</span>
              <span className={`font-semibold ${m.isPositive ? 'text-emerald-600' : 'text-red-500'}`}>
                {m.change}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Hero Layout: Main Story (Left/Center) + Trending Now (Right) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Main Hero Story (8 cols) */}
        <div className="lg:col-span-8 group">
          <div
            onClick={() => onSelectArticle(topStory)}
            className={`cursor-pointer rounded-xl overflow-hidden border transition duration-200 ${
              darkMode
                ? 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
            }`}
          >
            <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
              <img
                src={topStory.image}
                alt={topStory.headline}
                className="w-full h-full object-cover group-hover:scale-102 transition duration-500"
              />
              <div className="absolute top-4 left-4 flex items-center space-x-2">
                <span className="bg-red-600 text-white font-extrabold text-[11px] uppercase tracking-wider px-3 py-1 rounded shadow">
                  MAIN STORY
                </span>
                <span className="bg-slate-900/80 backdrop-blur text-white text-[11px] font-medium px-2.5 py-1 rounded">
                  {topStory.category}
                </span>
              </div>
            </div>

            <div className="p-6">
              <div className="flex items-center space-x-3 text-xs text-slate-500 dark:text-slate-400 mb-3">
                <span className="font-semibold text-slate-900 dark:text-slate-200">{topStory.source}</span>
                <span>•</span>
                <div className="flex items-center space-x-1">
                  <Clock className="w-3.5 h-3.5 text-slate-400" />
                  <span>{topStory.timeAgo}</span>
                </div>
                <span>•</span>
                <span>{topStory.readTime}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-black font-serif tracking-tight text-slate-900 dark:text-slate-100 group-hover:text-red-600 transition duration-200 mb-4 leading-tight">
                {topStory.headline}
              </h2>

              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 mb-6 leading-relaxed">
                {topStory.summary}
              </p>

              {topStory.keyPoints && topStory.keyPoints.length > 0 && (
                <div className={`p-4 rounded-lg mb-6 border text-xs ${
                  darkMode ? 'bg-slate-950/60 border-slate-800 text-slate-300' : 'bg-slate-50 border-slate-200 text-slate-700'
                }`}>
                  <div className="flex items-center space-x-1.5 font-bold uppercase text-red-600 mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>KEY HIGHLIGHTS</span>
                  </div>
                  <ul className="space-y-1.5 list-disc list-inside">
                    {topStory.keyPoints.map((pt, i) => (
                      <li key={i}>{pt}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex items-center justify-between pt-2 border-t border-slate-100 dark:border-slate-800">
                <span className="text-xs text-slate-500 font-medium">By {topStory.author}</span>
                <button
                  id="read-full-story-button"
                  className="inline-flex items-center space-x-2 text-red-600 dark:text-red-500 font-bold text-sm hover:underline"
                >
                  <span>Read Full Story</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Trending Now Sidebar (4 cols) */}
        <div className={`lg:col-span-4 p-6 rounded-xl border ${
          darkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-slate-50 border-slate-200'
        }`}>
          <div className="flex items-center justify-between mb-6 pb-3 border-b border-slate-200 dark:border-slate-800">
            <div className="flex items-center space-x-2">
              <Flame className="w-5 h-5 text-red-600 animate-bounce" />
              <h3 className="text-lg font-black font-serif uppercase tracking-tight">
                Trending Now
              </h3>
            </div>
            <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
              Live Ranking
            </span>
          </div>

          <div className="space-y-5">
            {trendingItems.map((item) => (
              <div
                key={item.rank}
                onClick={() => onSelectTrending(item.title)}
                className="group/item flex items-start space-x-4 cursor-pointer pb-4 border-b border-slate-200/60 dark:border-slate-800/60 last:border-0 last:pb-0"
              >
                <span className="text-2xl font-black font-serif text-red-600 dark:text-red-500 shrink-0">
                  {item.rank}
                </span>
                <div className="flex-1">
                  <span className="inline-block text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300 mb-1">
                    {item.category}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover/item:text-red-600 transition leading-snug line-clamp-2">
                    {item.title}
                  </h4>
                  <span className="text-[11px] text-slate-500 mt-1 block">
                    {item.views}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
