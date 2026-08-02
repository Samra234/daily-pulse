import React, { useState } from 'react';
import { Article } from '../types';
import { Cpu, ShieldCheck, Zap, Smartphone, Server, Globe, Rocket } from 'lucide-react';

interface TechPulseSectionProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  darkMode: boolean;
}

export const TechPulseSection: React.FC<TechPulseSectionProps> = ({
  articles,
  onSelectArticle,
  darkMode
}) => {
  const [activeSubCat, setActiveSubCat] = useState('All Tech');

  const subCats = [
    { name: 'All Tech', icon: Cpu },
    { name: 'Artificial Intelligence', icon: Zap },
    { name: 'Gadgets', icon: Smartphone },
    { name: 'Software', icon: Server },
    { name: 'Cybersecurity', icon: ShieldCheck },
    { name: 'Startups', icon: Rocket },
    { name: 'Internet', icon: Globe }
  ];

  const techArticles = articles.filter(
    (a) => a.category === 'Technology'
  );

  const filtered = activeSubCat === 'All Tech'
    ? techArticles
    : techArticles.filter((a) => a.subCategory?.toLowerCase() === activeSubCat.toLowerCase());

  const mainStory = filtered[0] || techArticles[0];

  return (
    <section className="max-w-7xl mx-auto px-4 py-8">
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 pb-3 border-b-2 border-indigo-600 gap-4">
        <div className="flex items-center space-x-3">
          <div className="p-2 bg-indigo-600 text-white rounded-lg">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-2xl font-black font-serif uppercase tracking-tight text-slate-900 dark:text-slate-100">
              Tech Pulse
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Artificial intelligence breakthroughs, device reviews, cybersecurity alerts & venture tech
            </p>
          </div>
        </div>
      </div>

      {/* Subcategory Pills */}
      <div className="flex items-center space-x-2 overflow-x-auto no-scrollbar mb-8">
        {subCats.map((sc) => {
          const Icon = sc.icon;
          const isActive = activeSubCat === sc.name;
          return (
            <button
              key={sc.name}
              onClick={() => setActiveSubCat(sc.name)}
              className={`flex items-center space-x-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap transition ${
                isActive
                  ? 'bg-indigo-600 text-white shadow'
                  : darkMode
                  ? 'bg-slate-800 text-slate-300 hover:bg-slate-700'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{sc.name}</span>
            </button>
          );
        })}
      </div>

      {/* Content Layout */}
      {mainStory && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Main Tech Article (7 cols) */}
          <div
            onClick={() => onSelectArticle(mainStory)}
            className={`lg:col-span-7 group cursor-pointer rounded-xl overflow-hidden border p-6 transition ${
              darkMode
                ? 'bg-slate-900 border-slate-800 hover:border-slate-700'
                : 'bg-white border-slate-200 hover:border-slate-300 shadow-sm'
            }`}
          >
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg mb-4 bg-slate-100 dark:bg-slate-800">
              <img
                src={mainStory.image}
                alt={mainStory.headline}
                className="w-full h-full object-cover group-hover:scale-103 transition duration-300"
              />
              <span className="absolute top-3 left-3 bg-indigo-600 text-white font-extrabold text-[10px] uppercase px-3 py-1 rounded">
                {mainStory.subCategory || 'TECH BREAKTHROUGH'}
              </span>
            </div>

            <span className="text-[11px] font-bold uppercase text-indigo-600 dark:text-indigo-400 block mb-1">
              {mainStory.timeAgo} • {mainStory.readTime}
            </span>

            <h4 className="text-xl sm:text-2xl font-black font-serif text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 transition leading-tight mb-3">
              {mainStory.headline}
            </h4>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
              {mainStory.summary}
            </p>
          </div>

          {/* Sub Tech Articles (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <h5 className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2">
              Latest In Technology
            </h5>
            {techArticles.slice(1, 5).map((story) => (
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
                  className="w-24 h-18 object-cover rounded-md shrink-0 bg-slate-100 dark:bg-slate-800"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-extrabold uppercase text-indigo-600 dark:text-indigo-400 block mb-1">
                    {story.subCategory || 'Tech'}
                  </span>
                  <h6 className="text-xs sm:text-sm font-bold font-serif text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 transition line-clamp-2 leading-tight">
                    {story.headline}
                  </h6>
                  <span className="text-[10px] text-slate-400 mt-1 block">
                    {story.timeAgo}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
