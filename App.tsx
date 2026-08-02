import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { BreakingNewsBar } from './components/BreakingNewsBar';
import { HomepageHero } from './components/HomepageHero';
import { LatestNewsGrid } from './components/LatestNewsGrid';
import { PakistanNewsSection } from './components/PakistanNewsSection';
import { WorldNewsSection } from './components/WorldNewsSection';
import { BusinessSection } from './components/BusinessSection';
import { TechPulseSection } from './components/TechPulseSection';
import { SportsCentralSection } from './components/SportsCentralSection';
import { EntertainmentSection } from './components/EntertainmentSection';
import { HealthLifestyleSection } from './components/HealthLifestyleSection';
import { VideoNewsSection } from './components/VideoNewsSection';
import { LiveUpdatesPage } from './components/LiveUpdatesPage';
import { SearchModal } from './components/SearchModal';
import { ArticleModal } from './components/ArticleModal';
import { NewsletterSection } from './components/NewsletterSection';
import { UserSavedModal } from './components/UserSavedModal';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';

import {
  INITIAL_ARTICLES,
  INITIAL_BREAKING_NEWS,
  INITIAL_LIVE_UPDATES,
  INITIAL_MARKETS,
  INITIAL_SPORTS_SCORES,
  TRENDING_SIDEBAR_ITEMS
} from './data/newsData';
import { Article, NewsCategory, LiveUpdateEntry } from './types';

export default function App() {
  const [articles, setArticles] = useState<Article[]>(INITIAL_ARTICLES);
  const [breakingHeadlines, setBreakingHeadlines] = useState<string[]>(INITIAL_BREAKING_NEWS);
  const [liveUpdates, setLiveUpdates] = useState<LiveUpdateEntry[]>(INITIAL_LIVE_UPDATES);
  const [markets] = useState(INITIAL_MARKETS);
  const [sportsScores] = useState(INITIAL_SPORTS_SCORES);

  const [currentCategory, setCurrentCategory] = useState<NewsCategory>('Home');
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSavedOpen, setIsSavedOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [savedArticleIds, setSavedArticleIds] = useState<string[]>([]);
  const [darkMode, setDarkMode] = useState(false);
  const [isAutoFetching, setIsAutoFetching] = useState(false);
  const [isRefreshingLive, setIsRefreshingLive] = useState(false);

  // Load backend news data on startup if server available
  useEffect(() => {
    fetch('/api/news')
      .then((res) => res.json())
      .then((data) => {
        if (data.success && data.articles?.length > 0) {
          setArticles(data.articles);
          if (data.breakingNews) setBreakingHeadlines(data.breakingNews);
        }
      })
      .catch(() => {
        // Fallback to local data
      });
  }, []);

  // Handle Bookmark toggle
  const handleToggleBookmark = (id: string) => {
    if (savedArticleIds.includes(id)) {
      setSavedArticleIds(savedArticleIds.filter((item) => item !== id));
    } else {
      setSavedArticleIds([...savedArticleIds, id]);
    }
  };

  // Trigger Automatic Worldwide News Fetch
  const handleTriggerAutoWorldwide = async () => {
    setIsAutoFetching(true);
    try {
      const res = await fetch('/api/news/fetch-fresh', { method: 'POST' });
      const data = await res.json();
      if (data.success && data.article) {
        setArticles((prev) => [data.article, ...prev]);
        setLiveUpdates((prev) => [
          {
            id: 'live-' + Date.now(),
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            timeAgo: 'Just now',
            headline: data.article.headline,
            content: data.article.summary,
            badge: 'BREAKING'
          },
          ...prev
        ]);
        setSelectedArticle(data.article);
      }
    } catch (e) {
      console.error("Auto fetch error", e);
    } finally {
      setIsAutoFetching(false);
    }
  };

  // Refresh Live Feed
  const handleRefreshLive = () => {
    setIsRefreshingLive(true);
    setTimeout(() => {
      const newEntry: LiveUpdateEntry = {
        id: 'live-' + Date.now(),
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        timeAgo: 'Just now',
        headline: 'Automated Worldwide Monitoring: Markets Adjust Following Cabinet Statement',
        content: 'Foreign exchange trading desks reported steady volume as sovereign yields stabilized.',
        badge: 'DEVELOPING'
      };
      setLiveUpdates((prev) => [newEntry, ...prev]);
      setIsRefreshingLive(false);
    }, 1000);
  };

  // Filter articles based on Category Selection
  const displayedArticles = currentCategory === 'Home' || currentCategory === 'All'
    ? articles
    : articles.filter((a) => a.category.toLowerCase() === currentCategory.toLowerCase());

  const topHeroStory = articles.find((a) => a.isTopStory) || articles[0];
  const savedArticlesList = articles.filter((a) => savedArticleIds.includes(a.id));

  return (
    <div className={`min-h-screen transition-colors duration-200 ${
      darkMode ? 'bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    } pb-16 lg:pb-0`}>
      {/* Header */}
      <Header
        currentCategory={currentCategory}
        onSelectCategory={setCurrentCategory}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenSaved={() => setIsSavedOpen(true)}
        onOpenLive={() => setCurrentCategory('Live')}
        onOpenAccount={() => setIsSavedOpen(true)}
        savedCount={savedArticleIds.length}
        darkMode={darkMode}
        onToggleDarkMode={() => setDarkMode(!darkMode)}
        onTriggerAutoWorldwide={handleTriggerAutoWorldwide}
        isAutoFetching={isAutoFetching}
      />

      {/* Breaking News Bar Ticker */}
      <BreakingNewsBar
        headlines={breakingHeadlines}
        onSelectHeadline={(headlineText) => {
          const match = articles.find((a) => a.headline === headlineText) || articles[0];
          setSelectedArticle(match);
        }}
        darkMode={darkMode}
      />

      {/* VIEW 1: Dedicated Live Updates View */}
      {currentCategory === 'Live' ? (
        <LiveUpdatesPage
          updates={liveUpdates}
          onBackToHome={() => setCurrentCategory('Home')}
          onRefreshLive={handleRefreshLive}
          isRefreshing={isRefreshingLive}
          darkMode={darkMode}
        />
      ) : (
        /* VIEW 2: Standard Homepage & Category Feeds */
        <main>
          {/* Main Hero & Market Strip (shown on Home / Overview) */}
          {(currentCategory === 'Home' || currentCategory === 'Latest') && (
            <HomepageHero
              topStory={topHeroStory}
              trendingItems={TRENDING_SIDEBAR_ITEMS}
              markets={markets}
              onSelectArticle={setSelectedArticle}
              onSelectTrending={(title) => {
                const found = articles.find((a) => a.headline.includes(title)) || articles[0];
                setSelectedArticle(found);
              }}
              darkMode={darkMode}
            />
          )}

          {/* Latest News Grid */}
          <LatestNewsGrid
            articles={displayedArticles}
            onSelectArticle={setSelectedArticle}
            onToggleBookmark={handleToggleBookmark}
            savedArticleIds={savedArticleIds}
            darkMode={darkMode}
          />

          {/* Pakistan Section */}
          {(currentCategory === 'Home' || currentCategory === 'Pakistan') && (
            <PakistanNewsSection
              articles={articles}
              onSelectArticle={setSelectedArticle}
              onFilterCategory={(cat) => setCurrentCategory(cat as NewsCategory)}
              darkMode={darkMode}
            />
          )}

          {/* World News Section */}
          {(currentCategory === 'Home' || currentCategory === 'World') && (
            <WorldNewsSection
              articles={articles}
              onSelectArticle={setSelectedArticle}
              darkMode={darkMode}
            />
          )}

          {/* Business & Economy Section */}
          {(currentCategory === 'Home' || currentCategory === 'Business') && (
            <BusinessSection
              articles={articles}
              markets={markets}
              onSelectArticle={setSelectedArticle}
              darkMode={darkMode}
            />
          )}

          {/* Tech Pulse Section */}
          {(currentCategory === 'Home' || currentCategory === 'Technology') && (
            <TechPulseSection
              articles={articles}
              onSelectArticle={setSelectedArticle}
              darkMode={darkMode}
            />
          )}

          {/* Sports Central Section */}
          {(currentCategory === 'Home' || currentCategory === 'Sports') && (
            <SportsCentralSection
              articles={articles}
              scores={sportsScores}
              onSelectArticle={setSelectedArticle}
              darkMode={darkMode}
            />
          )}

          {/* Entertainment Section */}
          {(currentCategory === 'Home' || currentCategory === 'Entertainment') && (
            <EntertainmentSection
              articles={articles}
              onSelectArticle={setSelectedArticle}
              darkMode={darkMode}
            />
          )}

          {/* Health & Lifestyle Section */}
          {(currentCategory === 'Home' || currentCategory === 'Health' || currentCategory === 'Lifestyle') && (
            <HealthLifestyleSection
              articles={articles}
              onSelectArticle={setSelectedArticle}
              darkMode={darkMode}
            />
          )}

          {/* Video News Section */}
          {(currentCategory === 'Home' || currentCategory === 'Video') && (
            <VideoNewsSection
              articles={articles}
              onSelectArticle={setSelectedArticle}
              darkMode={darkMode}
            />
          )}

          {/* Newsletter Subscription */}
          <NewsletterSection darkMode={darkMode} />
        </main>
      )}

      {/* Footer */}
      <Footer onSelectCategory={setCurrentCategory} darkMode={darkMode} />

      {/* Mobile Sticky Bottom Navigation */}
      <MobileBottomNav
        currentCategory={currentCategory}
        onSelectCategory={setCurrentCategory}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenSaved={() => setIsSavedOpen(true)}
        onOpenLive={() => setCurrentCategory('Live')}
        savedCount={savedArticleIds.length}
        darkMode={darkMode}
      />

      {/* Modals & Overlay Drawers */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        articles={articles}
        onSelectArticle={setSelectedArticle}
        darkMode={darkMode}
      />

      <ArticleModal
        article={selectedArticle}
        onClose={() => setSelectedArticle(null)}
        relatedArticles={articles.filter((a) => a.id !== selectedArticle?.id)}
        onSelectArticle={setSelectedArticle}
        onToggleBookmark={handleToggleBookmark}
        isSaved={selectedArticle ? savedArticleIds.includes(selectedArticle.id) : false}
        darkMode={darkMode}
      />

      <UserSavedModal
        isOpen={isSavedOpen}
        onClose={() => setIsSavedOpen(false)}
        savedArticles={savedArticlesList}
        onSelectArticle={setSelectedArticle}
        onRemoveSaved={handleToggleBookmark}
        darkMode={darkMode}
      />
    </div>
  );
}
