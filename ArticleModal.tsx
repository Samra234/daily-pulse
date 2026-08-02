import React, { useState } from 'react';
import { Article } from '../types';
import {
  X,
  Clock,
  User,
  Share2,
  Bookmark,
  Volume2,
  VolumeX,
  Sparkles,
  MessageSquare,
  ThumbsUp,
  CheckCircle2,
  Facebook,
  Twitter,
  Send,
  Quote
} from 'lucide-react';

interface ArticleModalProps {
  article: Article | null;
  onClose: () => void;
  relatedArticles: Article[];
  onSelectArticle: (article: Article) => void;
  onToggleBookmark: (id: string) => void;
  isSaved: boolean;
  darkMode: boolean;
}

export const ArticleModal: React.FC<ArticleModalProps> = ({
  article,
  onClose,
  relatedArticles,
  onSelectArticle,
  onToggleBookmark,
  isSaved,
  darkMode
}) => {
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [aiResult, setAiResult] = useState<any>(null);
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [newComment, setNewComment] = useState('');
  const [comments, setComments] = useState(article?.commentsList || [
    { id: 'c1', author: 'Dr. Tariq Mahmood', date: '10 min ago', avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=100', text: 'This policy direction provides crucial clarity for local industrialists.', likes: 12 }
  ]);

  if (!article) return null;

  // Audio Speech Reader
  const toggleAudioReader = () => {
    if ('speechSynthesis' in window) {
      if (isPlayingAudio) {
        window.speechSynthesis.cancel();
        setIsPlayingAudio(false);
      } else {
        const textToRead = `${article.headline}. ${article.summary}. ${article.content.join(' ')}`;
        const utterance = new SpeechSynthesisUtterance(textToRead);
        utterance.rate = 1.0;
        utterance.onend = () => setIsPlayingAudio(false);
        utterance.onerror = () => setIsPlayingAudio(false);
        window.speechSynthesis.speak(utterance);
        setIsPlayingAudio(true);
      }
    } else {
      alert("Text-to-speech audio reader is not supported in this browser.");
    }
  };

  // Run Gemini AI Analysis
  const runAiAnalysis = async () => {
    setIsAiLoading(true);
    try {
      const res = await fetch("/api/news/ai-process", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          headline: article.headline,
          summary: article.summary,
          content: article.content
        })
      });
      const data = await res.json();
      if (data.success) {
        setAiResult(data.result);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsAiLoading(false);
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    const added = {
      id: 'c-' + Date.now(),
      author: 'You (Reader)',
      date: 'Just now',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=100',
      text: newComment,
      likes: 0
    };
    setComments([added, ...comments]);
    setNewComment('');
  };

  const formattedDate = new Date(article.publishedAt).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/85 backdrop-blur-md flex justify-center p-2 sm:p-4 md:p-6">
      <div className={`relative w-full max-w-4xl my-auto rounded-2xl overflow-hidden border shadow-2xl transition ${
        darkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-white border-slate-200 text-slate-900'
      }`}>
        {/* Close Button Header */}
        <div className="sticky top-0 z-20 p-4 border-b backdrop-blur-md flex items-center justify-between bg-white/90 dark:bg-slate-950/90 border-slate-200 dark:border-slate-800">
          <div className="flex items-center space-x-2">
            <span className="bg-red-600 text-white font-extrabold text-[11px] uppercase tracking-wider px-2.5 py-1 rounded">
              {article.category}
            </span>
            {article.region && (
              <span className="text-xs text-slate-500 font-semibold uppercase">
                {article.region}
              </span>
            )}
          </div>

          <div className="flex items-center space-x-2">
            <button
              onClick={toggleAudioReader}
              className={`flex items-center space-x-1.5 px-3 py-1.5 rounded-full text-xs font-bold transition ${
                isPlayingAudio ? 'bg-red-600 text-white animate-pulse' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
              }`}
              title="Listen to audio speech"
            >
              {isPlayingAudio ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-red-600" />}
              <span>{isPlayingAudio ? 'Stop Audio' : 'Listen Story 🔊'}</span>
            </button>

            <button
              onClick={() => onToggleBookmark(article.id)}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              title="Save Story"
            >
              <Bookmark className={`w-5 h-5 ${isSaved ? 'text-red-600 fill-current' : 'text-slate-400'}`} />
            </button>

            <button
              onClick={() => {
                if (isPlayingAudio) window.speechSynthesis.cancel();
                onClose();
              }}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400 hover:text-slate-900 dark:hover:text-white"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        {/* Article Reader Body */}
        <div className="p-6 sm:p-8 md:p-10 max-w-3xl mx-auto">
          {/* Category & Title */}
          <div className="mb-6">
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-black font-serif text-slate-900 dark:text-slate-100 leading-tight mb-4">
              {article.headline}
            </h1>

            <div className="flex flex-wrap items-center gap-4 text-xs text-slate-500 border-y py-3 border-slate-100 dark:border-slate-800">
              <div className="flex items-center space-x-2">
                <User className="w-4 h-4 text-red-600" />
                <span className="font-bold text-slate-900 dark:text-slate-200">By {article.author}</span>
              </div>
              <span>•</span>
              <div className="flex items-center space-x-1.5">
                <Clock className="w-4 h-4 text-slate-400" />
                <span>{formattedDate}</span>
              </div>
              {article.updatedAt && (
                <>
                  <span>•</span>
                  <span className="text-red-600 font-semibold">Updated: {article.timeAgo}</span>
                </>
              )}
            </div>
          </div>

          {/* Large Image */}
          <div className="mb-6 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800">
            <img src={article.image} alt={article.headline} className="w-full max-h-[480px] object-cover" />
            {article.imageCaption && (
              <p className="p-3 text-xs italic text-slate-500 bg-slate-50 dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800">
                {article.imageCaption}
              </p>
            )}
          </div>

          {/* Short Summary Lead Box */}
          <div className={`p-5 rounded-xl border mb-8 font-medium text-base sm:text-lg leading-relaxed ${
            darkMode ? 'bg-slate-900/90 border-slate-800 text-slate-200' : 'bg-red-50/50 border-red-100 text-slate-800'
          }`}>
            <span className="font-black text-red-600 uppercase text-xs tracking-wider block mb-1">SUMMARY</span>
            {article.summary}
          </div>

          {/* AI Insights Bar */}
          <div className={`p-5 rounded-xl border mb-8 ${
            darkMode ? 'bg-slate-900 border-amber-500/30' : 'bg-amber-50/60 border-amber-200'
          }`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center space-x-2">
                <Sparkles className="w-5 h-5 text-amber-500" />
                <h4 className="font-bold text-sm font-serif uppercase tracking-tight text-amber-600 dark:text-amber-400">
                  AI Editorial Insights
                </h4>
              </div>

              {!aiResult && (
                <button
                  onClick={runAiAnalysis}
                  disabled={isAiLoading}
                  className="bg-amber-500 text-slate-950 px-3 py-1.5 rounded-md font-bold text-xs uppercase tracking-wider hover:bg-amber-400 transition"
                >
                  {isAiLoading ? 'Analyzing...' : 'Generate AI "Why It Matters"'}
                </button>
              )}
            </div>

            {aiResult ? (
              <div className="space-y-3 text-xs text-slate-700 dark:text-slate-300">
                <div>
                  <strong className="text-amber-600 dark:text-amber-400 block font-sans uppercase">What Happened:</strong>
                  <p>{aiResult.whatHappened}</p>
                </div>
                <div>
                  <strong className="text-amber-600 dark:text-amber-400 block font-sans uppercase">Why It Matters:</strong>
                  <p>{aiResult.whyItMatters}</p>
                </div>
                {aiResult.keyPoints && (
                  <div>
                    <strong className="text-amber-600 dark:text-amber-400 block font-sans uppercase">Key Takeaways:</strong>
                    <ul className="list-disc list-inside space-y-1">
                      {aiResult.keyPoints.map((kp: string, i: number) => (
                        <li key={i}>{kp}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ) : (
              <p className="text-xs text-slate-500 italic">
                {article.whyItMatters || "Click above to analyze this story's global impact, key facts, and reliability using Gemini 3.6 Flash."}
              </p>
            )}
          </div>

          {/* Body Paragraphs */}
          <div className="space-y-6 text-base sm:text-lg text-slate-800 dark:text-slate-200 font-serif leading-relaxed mb-8">
            {article.content.map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
          </div>

          {/* Direct Quotes if available */}
          {article.quotes && article.quotes.length > 0 && (
            <div className="my-8 p-6 bg-slate-100 dark:bg-slate-900 border-l-4 border-red-600 rounded-r-xl italic font-serif">
              <Quote className="w-8 h-8 text-red-600/40 mb-2" />
              <p className="text-lg text-slate-900 dark:text-slate-100 font-bold">
                "{article.quotes[0].quote}"
              </p>
              <span className="block mt-3 text-xs font-sans not-italic font-bold text-slate-500 uppercase tracking-wider">
                — {article.quotes[0].speaker}, {article.quotes[0].title}
              </span>
            </div>
          )}

          {/* Floating Social Sharing */}
          <div className="my-8 p-4 rounded-xl border flex flex-wrap items-center justify-between gap-4 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800">
            <span className="font-bold text-xs uppercase tracking-wider text-slate-500">
              Share This Story:
            </span>
            <div className="flex items-center space-x-2">
              <button
                onClick={() => window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(window.location.href)}`)}
                className="px-3 py-1.5 rounded bg-blue-600 text-white font-bold text-xs flex items-center space-x-1 hover:bg-blue-700 transition"
              >
                <Facebook className="w-3.5 h-3.5" />
                <span>Facebook</span>
              </button>
              <button
                onClick={() => window.open(`https://twitter.com/intent/tweet?text=${encodeURIComponent(article.headline)}`)}
                className="px-3 py-1.5 rounded bg-sky-500 text-white font-bold text-xs flex items-center space-x-1 hover:bg-sky-600 transition"
              >
                <Twitter className="w-3.5 h-3.5" />
                <span>X / Twitter</span>
              </button>
              <button
                onClick={() => window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(article.headline + ' ' + window.location.href)}`)}
                className="px-3 py-1.5 rounded bg-emerald-600 text-white font-bold text-xs flex items-center space-x-1 hover:bg-emerald-700 transition"
              >
                <Send className="w-3.5 h-3.5" />
                <span>WhatsApp</span>
              </button>
              <button
                onClick={() => {
                  navigator.clipboard?.writeText(window.location.href);
                  alert("Story link copied to clipboard!");
                }}
                className="px-3 py-1.5 rounded bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-bold text-xs hover:bg-slate-300 transition"
              >
                Copy Link
              </button>
            </div>
          </div>

          {/* Reader Comments Section */}
          <div className="my-10 pt-8 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold font-serif uppercase tracking-tight text-slate-900 dark:text-slate-100 flex items-center space-x-2">
                <MessageSquare className="w-5 h-5 text-red-600" />
                <span>Reader Comments ({comments.length})</span>
              </h3>
            </div>

            {/* Comment Form */}
            <form onSubmit={handleAddComment} className="mb-8">
              <textarea
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your perspective on this news report..."
                rows={3}
                className={`w-full p-3 rounded-xl border text-sm outline-none transition mb-2 ${
                  darkMode ? 'bg-slate-900 border-slate-800 text-slate-100 focus:border-red-600' : 'bg-slate-50 border-slate-200 text-slate-900 focus:border-red-600'
                }`}
              />
              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-red-600 text-white px-5 py-2 rounded-lg font-bold text-xs uppercase tracking-wider hover:bg-red-700 transition"
                >
                  Post Comment
                </button>
              </div>
            </form>

            {/* Comments List */}
            <div className="space-y-4">
              {comments.map((c) => (
                <div key={c.id} className="p-4 rounded-xl border bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <img src={c.avatar} alt={c.author} className="w-7 h-7 rounded-full object-cover" />
                      <span className="font-bold text-xs text-slate-900 dark:text-slate-100">{c.author}</span>
                      <span className="text-[10px] text-slate-400">({c.date})</span>
                    </div>
                  </div>
                  <p className="text-xs text-slate-700 dark:text-slate-300">{c.text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Related News Section */}
          <div className="pt-8 border-t border-slate-200 dark:border-slate-800">
            <h3 className="text-xl font-bold font-serif uppercase tracking-tight text-slate-900 dark:text-slate-100 mb-6">
              Related News Stories
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {relatedArticles.slice(0, 3).map((rel) => (
                <div
                  key={rel.id}
                  onClick={() => {
                    onSelectArticle(rel);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="group cursor-pointer rounded-xl border p-3 bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-red-600 transition"
                >
                  <img src={rel.image} alt={rel.headline} className="w-full h-24 object-cover rounded-lg mb-2" />
                  <span className="text-[10px] font-bold text-red-600 uppercase block mb-1">{rel.category}</span>
                  <h4 className="text-xs font-bold font-serif line-clamp-2 group-hover:text-red-600 transition">
                    {rel.headline}
                  </h4>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
