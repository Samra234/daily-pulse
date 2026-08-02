import React, { useState } from 'react';
import { AlertCircle, ChevronRight, Pause, Play } from 'lucide-react';

interface BreakingNewsBarProps {
  headlines: string[];
  onSelectHeadline: (headline: string) => void;
  darkMode: boolean;
}

export const BreakingNewsBar: React.FC<BreakingNewsBarProps> = ({
  headlines,
  onSelectHeadline,
  darkMode
}) => {
  const [isPaused, setIsPaused] = useState(false);

  return (
    <div className={`border-y text-xs font-medium relative overflow-hidden transition-colors ${
      darkMode ? 'bg-red-950/40 border-red-900/60 text-slate-200' : 'bg-red-50 border-red-200 text-slate-800'
    }`}>
      <div className="max-w-7xl mx-auto flex items-center px-4 py-2">
        {/* Badge Label */}
        <div className="flex items-center space-x-1.5 bg-red-600 text-white px-3 py-1 font-black text-[11px] uppercase tracking-wider rounded-sm shrink-0 z-10 mr-3 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-white animate-ping mr-0.5"></span>
          <span>BREAKING NEWS</span>
        </div>

        {/* Ticker Content */}
        <div
          className="flex-1 overflow-hidden relative cursor-pointer"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div
            className={`whitespace-nowrap flex items-center space-x-8 transition-transform duration-1000 ${
              isPaused ? '' : 'animate-marquee'
            }`}
          >
            {headlines.concat(headlines).map((text, idx) => (
              <button
                key={idx}
                onClick={() => onSelectHeadline(text)}
                className="inline-flex items-center space-x-2 text-slate-900 dark:text-slate-100 font-semibold hover:text-red-600 dark:hover:text-red-400 transition hover:underline"
              >
                <AlertCircle className="w-3.5 h-3.5 text-red-600 shrink-0" />
                <span>{text}</span>
                <ChevronRight className="w-3 h-3 text-slate-400" />
              </button>
            ))}
          </div>
        </div>

        {/* Play/Pause Control */}
        <button
          onClick={() => setIsPaused(!isPaused)}
          className="p-1 rounded text-slate-500 hover:text-slate-900 dark:hover:text-slate-100 transition shrink-0 ml-2"
          title={isPaused ? "Resume ticker" : "Pause ticker"}
        >
          {isPaused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
        </button>
      </div>

      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: inline-flex;
          animation: marquee 35s linear infinite;
        }
      `}</style>
    </div>
  );
};
