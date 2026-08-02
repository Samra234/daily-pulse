import React, { useState } from 'react';
import { LiveUpdateEntry } from '../types';
import { Radio, Clock, RefreshCw, AlertCircle, Share2, ArrowLeft } from 'lucide-react';

interface LiveUpdatesPageProps {
  updates: LiveUpdateEntry[];
  onBackToHome: () => void;
  onRefreshLive: () => void;
  isRefreshing: boolean;
  darkMode: boolean;
}

export const LiveUpdatesPage: React.FC<LiveUpdatesPageProps> = ({
  updates,
  onBackToHome,
  onRefreshLive,
  isRefreshing,
  darkMode
}) => {
  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      {/* Navigation back button */}
      <button
        onClick={onBackToHome}
        className="inline-flex items-center space-x-2 text-xs font-bold uppercase tracking-wider text-red-600 hover:underline mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Homepage</span>
      </button>

      {/* Main Header */}
      <div className={`p-6 rounded-2xl border mb-8 ${
        darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-sm'
      }`}>
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-3">
            <span className="flex h-4 w-4 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-red-600"></span>
            </span>
            <div>
              <div className="flex items-center space-x-2">
                <span className="bg-red-600 text-white font-black text-[10px] uppercase px-2 py-0.5 rounded">
                  LIVE UPDATES
                </span>
                <span className="text-xs text-slate-500 font-mono">Continuous Stream</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-black font-serif uppercase tracking-tight text-slate-900 dark:text-slate-100 mt-1">
                Major Event — Latest Live Developments
              </h2>
            </div>
          </div>

          <button
            onClick={onRefreshLive}
            disabled={isRefreshing}
            className={`inline-flex items-center space-x-2 px-4 py-2 rounded-lg font-bold text-xs uppercase tracking-wider text-white transition ${
              isRefreshing ? 'bg-slate-600' : 'bg-red-600 hover:bg-red-700'
            }`}
          >
            <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? 'animate-spin' : ''}`} />
            <span>{isRefreshing ? 'Checking Updates...' : 'Refresh Live Feed'}</span>
          </button>
        </div>
      </div>

      {/* Timeline Feed */}
      <div className="relative border-l-2 border-red-600/40 ml-4 pl-6 sm:pl-8 space-y-8">
        {updates.map((entry) => (
          <div key={entry.id} className="relative group">
            {/* Timestamp Marker Dot */}
            <span className="absolute -left-[31px] sm:-left-[39px] top-1.5 w-4 h-4 rounded-full bg-red-600 border-4 border-white dark:border-slate-950 shadow"></span>

            <div className={`p-6 rounded-xl border transition ${
              darkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-200 shadow-xs'
            }`}>
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center space-x-3">
                  <span className="font-mono font-bold text-sm text-red-600 dark:text-red-400">
                    {entry.timestamp}
                  </span>
                  <span className="text-xs text-slate-400 font-medium">({entry.timeAgo})</span>
                  {entry.badge && (
                    <span className="bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-extrabold text-[10px] uppercase px-2 py-0.5 rounded">
                      {entry.badge}
                    </span>
                  )}
                </div>
              </div>

              <h3 className="text-lg font-bold font-serif text-slate-900 dark:text-slate-100 mb-2 leading-snug">
                {entry.headline}
              </h3>

              <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                {entry.content}
              </p>

              {entry.image && (
                <div className="rounded-lg overflow-hidden my-3 max-h-72 bg-slate-800">
                  <img src={entry.image} alt={entry.headline} className="w-full h-full object-cover" />
                </div>
              )}

              <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between text-xs text-slate-400">
                <span>Verified Source Desk</span>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText(window.location.href);
                    alert("Live update link copied to clipboard!");
                  }}
                  className="hover:text-red-600 transition flex items-center space-x-1"
                >
                  <Share2 className="w-3.5 h-3.5" />
                  <span>Share Update</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
