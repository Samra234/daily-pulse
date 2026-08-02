import React from 'react';
import { Article } from '../types';
import { HeartPulse, Compass, Clock, ChevronRight } from 'lucide-react';

interface HealthLifestyleSectionProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  darkMode: boolean;
}

export const HealthLifestyleSection: React.FC<HealthLifestyleSectionProps> = ({
  articles,
  onSelectArticle,
  darkMode
}) => {
  const healthArticles = articles.filter((a) => a.category === 'Health');
  const lifestyleArticles = articles.filter((a) => a.category === 'Lifestyle');

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        {/* Left Column: Health */}
        <div>
          <div className="flex items-center space-x-3 mb-6 pb-3 border-b-2 border-teal-600">
            <HeartPulse className="w-6 h-6 text-teal-600" />
            <h3 className="text-xl font-black font-serif uppercase tracking-tight text-slate-900 dark:text-slate-100">
              Health & Wellness
            </h3>
          </div>

          <div className="space-y-4">
            {healthArticles.map((story) => (
              <div
                key={story.id}
                onClick={() => onSelectArticle(story)}
                className={`group cursor-pointer rounded-xl border p-4 flex space-x-4 transition ${
                  darkMode
                    ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                }`}
              >
                <img
                  src={story.image}
                  alt={story.headline}
                  className="w-28 h-20 object-cover rounded-lg shrink-0 bg-slate-100 dark:bg-slate-800"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-extrabold uppercase text-teal-600 dark:text-teal-400 block mb-1">
                    {story.subCategory || 'Medical Research'}
                  </span>
                  <h4 className="text-sm font-bold font-serif text-slate-900 dark:text-slate-100 group-hover:text-teal-600 transition line-clamp-2 leading-snug">
                    {story.headline}
                  </h4>
                  <span className="text-[11px] text-slate-400 mt-1 block">
                    {story.timeAgo} • {story.readTime}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Lifestyle */}
        <div>
          <div className="flex items-center space-x-3 mb-6 pb-3 border-b-2 border-rose-500">
            <Compass className="w-6 h-6 text-rose-500" />
            <h3 className="text-xl font-black font-serif uppercase tracking-tight text-slate-900 dark:text-slate-100">
              Lifestyle & Living
            </h3>
          </div>

          <div className="space-y-4">
            {lifestyleArticles.map((story) => (
              <div
                key={story.id}
                onClick={() => onSelectArticle(story)}
                className={`group cursor-pointer rounded-xl border p-4 flex space-x-4 transition ${
                  darkMode
                    ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
                    : 'bg-white border-slate-200 hover:border-slate-300 shadow-xs'
                }`}
              >
                <img
                  src={story.image}
                  alt={story.headline}
                  className="w-28 h-20 object-cover rounded-lg shrink-0 bg-slate-100 dark:bg-slate-800"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-extrabold uppercase text-rose-500 block mb-1">
                    {story.subCategory || 'Travel & Food'}
                  </span>
                  <h4 className="text-sm font-bold font-serif text-slate-900 dark:text-slate-100 group-hover:text-rose-500 transition line-clamp-2 leading-snug">
                    {story.headline}
                  </h4>
                  <span className="text-[11px] text-slate-400 mt-1 block">
                    {story.timeAgo} • {story.readTime}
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
