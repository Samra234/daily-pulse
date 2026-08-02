import React, { useState } from 'react';
import { Article, RegionWorld } from '../types';
import { Globe, Clock, ChevronRight } from 'lucide-react';

interface WorldNewsSectionProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  darkMode: boolean;
}

export const WorldNewsSection: React.FC<WorldNewsSectionProps> = ({
  articles,
  onSelectArticle,
  darkMode
}) => {
  const [activeRegion, setActiveRegion] = useState<RegionWorld>('All Regions');

  const regions: RegionWorld[] = [
    'All Regions',
    'Asia',
    'Middle East',
    'Europe',
    'Americas',
    'Africa',
    'USA',
    'UK',
    'China',
    'India'
  ];

  const worldArticles = articles.filter(
    (a) => a.category === 'World' || a.region !== 'Pakistan'
  );

  const filtered = activeRegion === 'All Regions'
    ? worldArticles
    : worldArticles.filter(
        (a) => a.region?.toLowerCase() === activeRegion.toLowerCase() || a.country?.toLowerCase() === activeRegion.toLowerCase()
      );

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      {/* Section Title */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-3 border-b-2 border-blue-600 gap-4">
        <div className="flex items-center space-x-3">
          <Globe className="w-6 h-6 text-blue-600" />
          <div>
            <h3 className="text-2xl font-black font-serif uppercase tracking-tight text-slate-900 dark:text-slate-100">
              World News
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Global breaking reports, international diplomacy, regional affairs & cross-border developments
            </p>
          </div>
        </div>
      </div>

      {/* Region Filters */}
      <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar mb-8">
        {regions.map((reg) => (
          <button
            key={reg}
            onClick={() => setActiveRegion(reg)}
            className={`px-3.5 py-1.5 rounded-md text-xs font-bold uppercase tracking-wider transition ${
              activeRegion === reg
                ? 'bg-blue-600 text-white shadow'
                : darkMode
                ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
            }`}
          >
            {reg}
          </button>
        ))}
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {filtered.slice(0, 8).map((story) => (
          <div
            key={story.id}
            onClick={() => onSelectArticle(story)}
            className={`group cursor-pointer rounded-xl overflow-hidden border flex flex-col justify-between transition ${
              darkMode
                ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
                : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
            }`}
          >
            <div>
              <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-800">
                <img
                  src={story.image}
                  alt={story.headline}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                />
                <span className="absolute top-2.5 left-2.5 bg-blue-600 text-white font-bold text-[10px] uppercase px-2 py-0.5 rounded">
                  {story.region || story.country || 'World'}
                </span>
              </div>

              <div className="p-4">
                <div className="flex items-center space-x-1.5 text-[11px] text-slate-500 mb-1.5 font-medium">
                  <Clock className="w-3 h-3 text-slate-400" />
                  <span>{story.timeAgo}</span>
                </div>

                <h4 className="text-base font-bold font-serif text-slate-900 dark:text-slate-100 group-hover:text-blue-600 transition leading-snug line-clamp-2 mb-2">
                  {story.headline}
                </h4>

                <p className="text-xs text-slate-600 dark:text-slate-400 line-clamp-2 leading-relaxed">
                  {story.summary}
                </p>
              </div>
            </div>

            <div className="p-4 pt-0 text-[11px] font-semibold text-blue-600 flex items-center justify-between">
              <span>Read Coverage</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
