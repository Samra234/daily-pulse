import React from 'react';
import { NewsCategory } from '../types';
import { Newspaper, Rss, Globe, ShieldCheck, Heart } from 'lucide-react';

interface FooterProps {
  onSelectCategory: (cat: NewsCategory) => void;
  darkMode: boolean;
}

export const Footer: React.FC<FooterProps> = ({ onSelectCategory, darkMode }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`border-t transition-colors ${
      darkMode ? 'bg-slate-950 border-slate-800 text-slate-400' : 'bg-slate-900 border-slate-800 text-slate-300'
    }`}>
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 mb-12">
          {/* Brand Info (2 cols) */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-3">
              <div className="w-9 h-9 bg-red-600 text-white font-black text-xl flex items-center justify-center rounded">
                P
              </div>
              <div>
                <h2 className="text-xl font-black font-serif uppercase text-white tracking-wider">
                  THE DAILY PULSE
                </h2>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest font-semibold">
                  News That Matters. Stories That Move You.
                </p>
              </div>
            </div>

            <p className="text-xs leading-relaxed text-slate-400 max-w-sm mb-4">
              An independent, real-time news portal bringing verified international reports, national political developments, financial market data, sports scorecards, and AI-assisted summaries to millions worldwide.
            </p>

            <div className="flex items-center space-x-3 text-xs text-slate-400 font-mono">
              <span className="flex items-center space-x-1">
                <Rss className="w-3.5 h-3.5 text-amber-500" />
                <span>Automated Worldwide RSS Feed Active</span>
              </span>
            </div>
          </div>

          {/* Quick Categories */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4 border-b border-slate-800 pb-2">
              News Sections
            </h4>
            <ul className="space-y-2 text-xs">
              {['Home', 'Latest', 'Pakistan', 'World', 'Politics', 'Business'].map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => onSelectCategory(cat as NewsCategory)}
                    className="hover:text-red-500 transition"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Specialized Sections */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4 border-b border-slate-800 pb-2">
              Desk Coverage
            </h4>
            <ul className="space-y-2 text-xs">
              {['Technology', 'Sports', 'Entertainment', 'Health', 'Lifestyle', 'Video', 'Live'].map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => onSelectCategory(cat as NewsCategory)}
                    className="hover:text-red-500 transition"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Global Bureaus */}
          <div>
            <h4 className="text-xs font-bold uppercase tracking-widest text-white mb-4 border-b border-slate-800 pb-2">
              Global Bureaus
            </h4>
            <ul className="space-y-2 text-xs">
              <li>🇵🇰 Pakistan Bureau (Islamabad)</li>
              <li>🇺🇸 US Bureau (Washington D.C.)</li>
              <li>🇬🇧 UK Bureau (London)</li>
              <li>🇨🇳 China Bureau (Beijing)</li>
              <li>🇦🇪 Middle East Bureau (Dubai)</li>
              <li>🇪🇺 Europe Bureau (Geneva)</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© {currentYear} THE DAILY PULSE Media Group. All rights reserved.</p>
          <div className="flex items-center space-x-4">
            <a href="#" className="hover:text-slate-300 transition">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-300 transition">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-slate-300 transition">Editorial Standards</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
