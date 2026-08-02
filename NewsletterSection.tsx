import React, { useState } from 'react';
import { Mail, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';

interface NewsletterSectionProps {
  darkMode: boolean;
}

export const NewsletterSection: React.FC<NewsletterSectionProps> = ({ darkMode }) => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setIsSubmitted(true);
    }
  };

  return (
    <section className="max-w-7xl mx-auto px-4 my-12">
      <div className={`p-8 sm:p-12 rounded-3xl border relative overflow-hidden transition ${
        darkMode ? 'bg-gradient-to-br from-slate-900 via-slate-950 to-slate-900 border-slate-800' : 'bg-gradient-to-br from-red-600 via-red-700 to-red-800 text-white border-red-700 shadow-xl'
      }`}>
        <div className="max-w-3xl mx-auto text-center relative z-10">
          <div className="w-12 h-12 rounded-2xl bg-white/10 backdrop-blur border border-white/20 flex items-center justify-center mx-auto mb-4 text-white">
            <Mail className="w-6 h-6" />
          </div>

          <h3 className={`text-3xl sm:text-4xl font-black font-serif uppercase tracking-tight mb-3 ${
            darkMode ? 'text-white' : 'text-white'
          }`}>
            Start Your Day Informed
          </h3>

          <p className={`text-sm sm:text-base max-w-xl mx-auto mb-8 font-medium ${
            darkMode ? 'text-slate-300' : 'text-red-100'
          }`}>
            Get the biggest local and international stories delivered directly to your inbox every morning.
          </p>

          {isSubmitted ? (
            <div className="p-4 rounded-xl bg-white/20 backdrop-blur border border-white/30 text-white font-bold inline-flex items-center space-x-2 animate-bounce">
              <CheckCircle2 className="w-5 h-5 text-emerald-300" />
              <span>Subscription Confirmed! Welcome to The Daily Pulse Morning Briefing.</span>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row items-center justify-center gap-3 max-w-md mx-auto">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email address..."
                className={`w-full px-4 py-3 rounded-xl text-sm outline-none transition font-medium ${
                  darkMode ? 'bg-slate-900 border border-slate-700 text-white placeholder-slate-400 focus:border-red-500' : 'bg-white text-slate-900 placeholder-slate-400 focus:ring-2 focus:ring-amber-300'
                }`}
              />
              <button
                type="submit"
                className={`w-full sm:w-auto px-6 py-3 rounded-xl font-black text-xs uppercase tracking-wider transition shrink-0 ${
                  darkMode ? 'bg-red-600 text-white hover:bg-red-500' : 'bg-slate-950 text-white hover:bg-slate-900'
                }`}
              >
                Subscribe →
              </button>
            </form>
          )}

          <p className={`text-[11px] mt-4 font-medium ${
            darkMode ? 'text-slate-500' : 'text-red-200'
          }`}>
            No spam. Just important news. Unsubscribe anytime in one click.
          </p>
        </div>
      </div>
    </section>
  );
};
