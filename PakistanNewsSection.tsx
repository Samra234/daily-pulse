import React, { useState } from 'react';
import { Article, SubCategoryPakistan } from '../types';
import { ArrowRight, Clock, MapPin, ChevronRight } from 'lucide-react';

interface PakistanNewsSectionProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  onFilterCategory: (cat: string) => void;
  darkMode: boolean;
}

export const PakistanNewsSection: React.FC<PakistanNewsSectionProps> = ({
  articles,
  onSelectArticle,
  onFilterCategory,
  darkMode
}) => {
  const [activeSubCat, setActiveSubCat] = useState<SubCategoryPakistan>('All Pakistan');

  const subCategories: SubCategoryPakistan[] = [
    'All Pakistan',
    'Politics',
    'Government',
    'Economy',
    'Education',
    'Crime',
    'Weather',
    'Provinces'
  ];

  const pakistanArticles = articles.filter(
    (a) => a.region === 'Pakistan' || a.country === 'Pakistan' || a.category === 'Pakistan'
  );

  const filtered = activeSubCat === 'All Pakistan'
    ? pakistanArticles
    : pakistanArticles.filter((a) => a.subCategory?.toLowerCase() === activeSubCat.toLowerCase());

  const topStory = filtered[0] || pakistanArticles[0];
  const listStories = filtered.slice(1, 5);

  return (
    <section className={`py-10 border-y my-8 transition-colors ${
      darkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-emerald-50/40 border-emerald-100'
    }`}>
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Title Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-4 border-b-2 border-emerald-600 gap-4">
          <div className="flex items-center space-x-3">
            <span className="text-2xl">🇵🇰</span>
            <div>
              <h3 className="text-2xl font-black font-serif uppercase tracking-tight text-slate-900 dark:text-slate-100">
                Pakistan News
              </h3>
              <p className="text-xs text-slate-500 font-medium">
                National developments, provincial updates, government advisories & local reports
              </p>
            </div>
          </div>

          <button
            onClick={() => onFilterCategory('Pakistan')}
            className="inline-flex items-center space-x-1.5 text-xs font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 hover:underline shrink-0"
          >
            <span>View All Pakistan News</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        {/* Subcategory Pills */}
        <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar mb-8">
          {subCategories.map((sc) => (
            <button
              key={sc}
              onClick={() => setActiveSubCat(sc)}
              className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition ${
                activeSubCat === sc
                  ? 'bg-emerald-700 text-white shadow-sm'
                  : darkMode
                  ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
              }`}
            >
              {sc}
            </button>
          ))}
        </div>

        {/* Story Layout: Top Featured Story + Smaller List Underneath */}
        {topStory ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Featured Top Story */}
            <div
              onClick={() => onSelectArticle(topStory)}
              className={`lg:col-span-7 group cursor-pointer rounded-xl overflow-hidden border p-5 transition ${
                darkMode
                  ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
                  : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
              }`}
            >
              <div className="relative aspect-[16/9] overflow-hidden rounded-lg mb-4 bg-slate-100 dark:bg-slate-800">
                <img
                  src={topStory.image}
                  alt={topStory.headline}
                  className="w-full h-full object-cover group-hover:scale-103 transition duration-300"
                />
                <span className="absolute top-3 left-3 bg-emerald-700 text-white font-bold text-[10px] uppercase tracking-wider px-2.5 py-1 rounded">
                  TOP NATIONAL STORY
                </span>
              </div>

              <div className="flex items-center space-x-2 text-xs text-slate-500 mb-2 font-medium">
                <MapPin className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-slate-900 dark:text-slate-200 font-semibold">{topStory.country}</span>
                <span>•</span>
                <Clock className="w-3 h-3 text-slate-400" />
                <span>{topStory.timeAgo}</span>
              </div>

              <h4 className="text-xl sm:text-2xl font-black font-serif text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:hover:text-emerald-400 transition leading-snug mb-3">
                {topStory.headline}
              </h4>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                {topStory.summary}
              </p>
            </div>

            {/* Smaller Stories Underneath/Right */}
            <div className="lg:col-span-5 space-y-4">
              <h5 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
                More National Headlines
              </h5>
              {listStories.length > 0 ? (
                listStories.map((story) => (
                  <div
                    key={story.id}
                    onClick={() => onSelectArticle(story)}
                    className={`group cursor-pointer p-4 rounded-xl border flex space-x-4 transition ${
                      darkMode
                        ? 'bg-slate-900/80 border-slate-800 hover:border-slate-700'
                        : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                    }`}
                  >
                    <img
                      src={story.image}
                      alt={story.headline}
                      className="w-24 h-20 object-cover rounded-md shrink-0 bg-slate-100"
                    />
                    <div className="flex-1 min-w-0">
                      <span className="text-[10px] font-extrabold uppercase text-emerald-700 dark:text-emerald-400 block mb-1">
                        {story.subCategory || 'National'}
                      </span>
                      <h6 className="text-sm font-bold font-serif text-slate-900 dark:text-slate-100 group-hover:text-emerald-700 dark:hover:text-emerald-400 transition line-clamp-2 leading-tight">
                        {story.headline}
                      </h6>
                      <span className="text-[11px] text-slate-400 mt-1.5 block">
                        {story.timeAgo}
                      </span>
                    </div>
                  </div>
                ))
              ) : (
                <div className="p-6 text-xs text-slate-500 italic">
                  No additional stories in this subcategory at the moment.
                </div>
              )}
            </div>
          </div>
        ) : (
          <p className="text-sm text-slate-500 py-6">No national stories available.</p>
        )}
      </div>
    </section>
  );
};
