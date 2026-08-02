import React from 'react';
import { Article, MarketTicker } from '../types';
import { DollarSign, TrendingUp, TrendingDown, ArrowRight, Activity, Clock } from 'lucide-react';

interface BusinessSectionProps {
  articles: Article[];
  markets: MarketTicker[];
  onSelectArticle: (article: Article) => void;
  darkMode: boolean;
}

export const BusinessSection: React.FC<BusinessSectionProps> = ({
  articles,
  markets,
  onSelectArticle,
  darkMode
}) => {
  const businessArticles = articles.filter(
    (a) => a.category === 'Business' || a.subCategory === 'Economy'
  );

  return (
    <section className="bg-slate-950 text-slate-100 py-12 my-10 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-4 border-b border-amber-500/40 gap-4">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-amber-500 text-slate-950 rounded font-black">
              💰
            </div>
            <div>
              <h3 className="text-2xl font-black font-serif uppercase tracking-tight text-amber-400">
                Business & Markets
              </h3>
              <p className="text-xs text-slate-400 font-medium">
                Global macroeconomics, currency rates, stock indices, real estate & startup funding
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 text-xs text-slate-400 font-mono">
            <Activity className="w-4 h-4 text-emerald-400 animate-pulse" />
            <span>REALTIME MARKET DESK</span>
          </div>
        </div>

        {/* Live Market Dashboard Cards (Dark Editorial Styling) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 mb-10">
          {markets.map((m, i) => (
            <div
              key={i}
              className="bg-slate-900 border border-slate-800 p-3 rounded-lg flex flex-col justify-between"
            >
              <div className="flex items-center justify-between text-[11px] text-slate-400 mb-1">
                <span className="font-bold text-slate-200">{m.symbol}</span>
                {m.isPositive ? (
                  <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                ) : (
                  <TrendingDown className="w-3.5 h-3.5 text-red-400" />
                )}
              </div>
              <div className="text-sm font-black font-mono text-white mb-0.5">
                {m.price}
              </div>
              <div className={`text-[10px] font-semibold font-mono ${
                m.isPositive ? 'text-emerald-400' : 'text-red-400'
              }`}>
                {m.change}
              </div>
            </div>
          ))}
        </div>

        {/* Business News Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Featured Business Story (2 cols) */}
          {businessArticles[0] && (
            <div
              onClick={() => onSelectArticle(businessArticles[0])}
              className="lg:col-span-2 group cursor-pointer bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-amber-500/50 transition p-6"
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg mb-5 bg-slate-800">
                <img
                  src={businessArticles[0].image}
                  alt={businessArticles[0].headline}
                  className="w-full h-full object-cover group-hover:scale-103 transition duration-300"
                />
                <span className="absolute top-3 left-3 bg-amber-500 text-slate-950 font-black text-[10px] uppercase tracking-wider px-3 py-1 rounded">
                  FEATURED MARKET REPORT
                </span>
              </div>

              <div className="flex items-center space-x-2 text-xs text-slate-400 mb-2 font-mono">
                <Clock className="w-3.5 h-3.5 text-amber-500" />
                <span>{businessArticles[0].timeAgo}</span>
                <span>•</span>
                <span>By {businessArticles[0].author}</span>
              </div>

              <h4 className="text-2xl font-black font-serif text-white group-hover:text-amber-400 transition mb-3 leading-snug">
                {businessArticles[0].headline}
              </h4>

              <p className="text-sm text-slate-300 leading-relaxed line-clamp-3">
                {businessArticles[0].summary}
              </p>
            </div>
          )}

          {/* Secondary Business List */}
          <div className="space-y-4">
            <h5 className="text-xs font-bold font-mono uppercase tracking-widest text-amber-500 mb-2">
              Corporate & Economic Wire
            </h5>
            {businessArticles.slice(1, 5).map((story) => (
              <div
                key={story.id}
                onClick={() => onSelectArticle(story)}
                className="group cursor-pointer bg-slate-900 border border-slate-800 rounded-xl p-4 hover:border-amber-500/50 transition flex space-x-4 items-center"
              >
                <img
                  src={story.image}
                  alt={story.headline}
                  className="w-20 h-16 object-cover rounded-md shrink-0 bg-slate-800"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold font-mono uppercase text-amber-400 block mb-1">
                    {story.subCategory || 'Business'}
                  </span>
                  <h6 className="text-xs font-bold font-serif text-slate-100 group-hover:text-amber-400 transition line-clamp-2 leading-snug">
                    {story.headline}
                  </h6>
                  <span className="text-[10px] text-slate-400 mt-1 block font-mono">
                    {story.timeAgo}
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
