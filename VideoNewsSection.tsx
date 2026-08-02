import React, { useState } from 'react';
import { Article } from '../types';
import { Play, Video, X, Clock } from 'lucide-react';

interface VideoNewsSectionProps {
  articles: Article[];
  onSelectArticle: (article: Article) => void;
  darkMode: boolean;
}

export const VideoNewsSection: React.FC<VideoNewsSectionProps> = ({
  articles,
  onSelectArticle,
  darkMode
}) => {
  const [playingVideo, setPlayingVideo] = useState<Article | null>(null);

  const videoArticles = articles.filter((a) => a.isVideo || a.category === 'Video');

  return (
    <section className="bg-slate-950 text-white py-12 my-10 border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4">
        {/* Section Header */}
        <div className="flex items-center justify-between mb-8 pb-4 border-b border-red-600/50">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-red-600 text-white rounded font-black">
              <Video className="w-6 h-6" />
            </div>
            <div>
              <h3 className="text-2xl font-black font-serif uppercase tracking-tight text-white">
                Watch Now • Video Desk
              </h3>
              <p className="text-xs text-slate-400 font-medium">
                60-second updates, press conferences, expert analyses & visual stories
              </p>
            </div>
          </div>
        </div>

        {/* Video Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {videoArticles.map((story) => (
            <div
              key={story.id}
              onClick={() => setPlayingVideo(story)}
              className="group cursor-pointer bg-slate-900 border border-slate-800 rounded-xl overflow-hidden hover:border-red-500 transition flex flex-col justify-between"
            >
              <div>
                <div className="relative aspect-[16/9] bg-slate-800 overflow-hidden">
                  <img
                    src={story.image}
                    alt={story.headline}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-300 opacity-90"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center group-hover:bg-black/10 transition">
                    <div className="w-12 h-12 rounded-full bg-red-600/90 text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>
                  {story.videoDuration && (
                    <span className="absolute bottom-2 right-2 bg-black/80 text-white text-[10px] font-mono font-bold px-2 py-0.5 rounded">
                      {story.videoDuration}
                    </span>
                  )}
                </div>

                <div className="p-4">
                  <span className="text-[10px] font-extrabold uppercase text-red-500 block mb-1">
                    ▶ WATCH NOW
                  </span>
                  <h4 className="text-sm font-bold font-serif text-white group-hover:text-red-400 transition line-clamp-2 leading-snug">
                    {story.headline}
                  </h4>
                </div>
              </div>

              <div className="p-4 pt-0 text-[11px] text-slate-400 flex items-center justify-between">
                <span>{story.timeAgo}</span>
                <span>{story.views.toLocaleString()} views</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Video Modal Player */}
      {playingVideo && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl">
            <div className="flex items-center justify-between p-4 border-b border-slate-800">
              <div className="flex items-center space-x-2">
                <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse"></span>
                <h4 className="text-sm font-bold font-serif text-white line-clamp-1">
                  {playingVideo.headline}
                </h4>
              </div>
              <button
                onClick={() => setPlayingVideo(null)}
                className="p-1 rounded-full hover:bg-slate-800 text-slate-400 hover:text-white transition"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="aspect-video bg-black flex items-center justify-center">
              <iframe
                src={playingVideo.videoUrl || "https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ"}
                title={playingVideo.headline}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="p-5">
              <p className="text-xs text-slate-300 leading-relaxed mb-4">
                {playingVideo.summary}
              </p>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>Source: {playingVideo.source}</span>
                <button
                  onClick={() => {
                    onSelectArticle(playingVideo);
                    setPlayingVideo(null);
                  }}
                  className="text-red-500 font-bold hover:underline"
                >
                  Open Full Article Page →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
