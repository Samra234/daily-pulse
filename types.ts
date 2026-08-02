export type NewsCategory =
  | 'Home'
  | 'Latest'
  | 'Pakistan'
  | 'World'
  | 'Politics'
  | 'Business'
  | 'Technology'
  | 'Sports'
  | 'Entertainment'
  | 'Health'
  | 'Lifestyle'
  | 'Video'
  | 'Live';

export type SubCategoryPakistan =
  | 'All Pakistan'
  | 'Politics'
  | 'Government'
  | 'Economy'
  | 'Education'
  | 'Crime'
  | 'Weather'
  | 'Provinces';

export type RegionWorld =
  | 'All Regions'
  | 'World'
  | 'Global'
  | 'Asia'
  | 'Middle East'
  | 'Europe'
  | 'Americas'
  | 'Africa'
  | 'USA'
  | 'UK'
  | 'Pakistan'
  | 'India'
  | 'China'
  | 'Canada'
  | 'Australia';

export interface Comment {
  id: string;
  author: string;
  date: string;
  avatar: string;
  text: string;
  likes: number;
}

export interface Article {
  id: string;
  headline: string;
  summary: string;
  content: string[]; // array of paragraphs
  category: NewsCategory;
  subCategory?: string;
  region?: RegionWorld;
  country?: string;
  source: string;
  author: string;
  image: string;
  imageCaption?: string;
  publishedAt: string; // ISO or formatted string
  updatedAt?: string;
  timeAgo: string;
  readTime: string;
  trendingRank?: number;
  isBreaking?: boolean;
  isTopStory?: boolean;
  isVideo?: boolean;
  videoUrl?: string;
  videoDuration?: string;
  keyPoints?: string[];
  whyItMatters?: string;
  whatHappened?: string;
  audioUrl?: string;
  tags: string[];
  commentsCount: number;
  commentsList?: Comment[];
  views: number;
  quotes?: { quote: string; speaker: string; title: string }[];
  factBox?: { title: string; facts: string[] };
}

export interface LiveUpdateEntry {
  id: string;
  timestamp: string;
  timeAgo: string;
  headline: string;
  content: string;
  badge?: 'BREAKING' | 'PRESS CONF' | 'DEVELOPING' | 'OFFICIAL' | 'MARKET';
  author?: string;
  sourceUrl?: string;
  image?: string;
}

export interface MarketTicker {
  symbol: string;
  name: string;
  type: 'currency' | 'gold' | 'stock' | 'crypto';
  price: string;
  change: string;
  isPositive: boolean;
  lastUpdated: string;
}

export interface SportsScore {
  id: string;
  tournament: string;
  sport: 'Cricket' | 'Football' | 'Tennis' | 'Basketball';
  team1: { name: string; flag: string; score: string };
  team2: { name: string; flag: string; score: string };
  status: 'LIVE' | 'RESULT' | 'UPCOMING';
  resultText: string;
  timeInfo: string;
}

export interface UserPreferences {
  savedArticleIds: string[];
  followedTopics: string[];
  newsletterEmail?: string;
  isSubscribed: boolean;
  darkMode: boolean;
}
