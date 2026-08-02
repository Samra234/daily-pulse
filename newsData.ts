import { Article, LiveUpdateEntry, MarketTicker, SportsScore } from '../types';

export const INITIAL_BREAKING_NEWS = [
  "Government announces major economic policy changes as global markets react",
  "Central Bank cuts benchmark interest rate by 150 bps to boost industrial growth",
  "High-level diplomatic summit begins in Geneva to address regional stability",
  "Tech giants announce joint open-source AI safety consortium",
  "Severe weather advisory issued across northern provinces ahead of monsoon peak"
];

export const INITIAL_ARTICLES: Article[] = [
  {
    id: "art-001",
    headline: "Government Announces Major New Policy as Country Prepares for Structural Changes",
    summary: "Officials announced a series of crucial economic and administrative measures today, with the new policy expected to affect millions of citizens across energy, taxation, and trade sectors.",
    content: [
      "In a landmark joint conference held at the capital earlier today, key ministry officials presented a sweeping reform package aimed at stabilizing national debt while incentivizing domestic manufacturing.",
      "The newly unveiled framework introduces streamlined tax filing systems for small enterprises, targeted power subsidies for export-driven industries, and a digitized trade portal designed to expedite customs clearance.",
      "Economic analysts have described the announcement as a double-edged sword that promises fiscal resilience in the medium term, though short-term market friction remains probable as industries transition to compliance.",
      "Cabinet ministers emphasized that the policy was formulated after consultation with international financial institutions and local business federations to ensure structural sustainability."
    ],
    category: "Politics",
    subCategory: "Government",
    region: "Pakistan",
    country: "Pakistan",
    source: "Daily Pulse Desk",
    author: "Zainab Chaudhry",
    image: "https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&q=80&w=1200",
    imageCaption: "Government representatives outline the new fiscal roadmap during a packed press briefing.",
    publishedAt: "2026-08-02T20:15:00Z",
    updatedAt: "2026-08-02T20:42:00Z",
    timeAgo: "25 min ago",
    readTime: "4 min read",
    trendingRank: 1,
    isBreaking: true,
    isTopStory: true,
    keyPoints: [
      "Subsidies restructured to prioritize export-led manufacturing.",
      "Tax filing procedures simplified for small business owners.",
      "Digitized customs portal to cut export turnaround times by 40%."
    ],
    whyItMatters: "This reform directly impacts consumer energy tariffs, small business compliance costs, and national fiscal deficits over the coming quarter.",
    whatHappened: "The federal cabinet unanimously approved a reform package that recalibrates energy tariffs and tax codes while establishing a single-window digital trade portal.",
    tags: ["Policy", "Economy", "Government", "Reform", "Taxation"],
    commentsCount: 42,
    views: 18450,
    quotes: [
      {
        quote: "We are establishing a transparent, accountable framework that gives business owners stability for the next decade.",
        speaker: "Finance Minister",
        title: "Ministry of Finance"
      }
    ],
    factBox: {
      title: "Key Policy Highlights",
      facts: [
        "Implementation starts on the 1st of next month.",
        "Targeted power relief provided for 12 manufacturing sectors.",
        "Automated digital tax filing expected to reduce audit wait times by 60%."
      ]
    }
  },
  {
    id: "art-002",
    headline: "Markets Show Strong Movement Following New Economic Announcement",
    summary: "Benchmark indices surged past key resistance levels as institutional investors and foreign funds welcomed the fiscal clarity provided by the new regulations.",
    content: [
      "Stock exchanges recorded one of their strongest intraday rallies of the quarter following the mid-day policy release. Trading volume surged across commercial banking, cement, and technology sectors.",
      "Market strategists noted that foreign institutional investors turned net buyers for the third consecutive session, citing attractive valuations and reduced policy uncertainty."
    ],
    category: "Business",
    subCategory: "Economy",
    region: "Pakistan",
    country: "Pakistan",
    source: "Market Wire",
    author: "Hamza Tariq",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&q=80&w=800",
    publishedAt: "2026-08-02T20:00:00Z",
    timeAgo: "45 min ago",
    readTime: "3 min read",
    trendingRank: 2,
    tags: ["Markets", "Stocks", "Inflation", "Banking"],
    commentsCount: 19,
    views: 12100
  },
  {
    id: "art-003",
    headline: "New AI Breakthrough Could Change How Enterprises Process Large Multimodal Datasets",
    summary: "Researchers have unveiled a novel neural architecture capable of analyzing real-time video feeds and complex tabular datasets simultaneously with 80% less memory usage.",
    content: [
      "A breakthrough in transformer attention mechanisms has allowed AI researchers to drastically reduce computational overhead without sacrificing context fidelity.",
      "The technique, termed 'Sparse Multimodal Routing', enables lightweight edge servers to run models previously restricted to cloud data centers."
    ],
    category: "Technology",
    subCategory: "Artificial Intelligence",
    region: "Americas",
    country: "USA",
    source: "Pulse Tech Desk",
    author: "Elena Rostova",
    image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?auto=format&fit=crop&q=80&w=800",
    publishedAt: "2026-08-02T19:45:00Z",
    timeAgo: "1 hour ago",
    readTime: "5 min read",
    trendingRank: 3,
    tags: ["AI", "Innovation", "Software", "Tech"],
    commentsCount: 31,
    views: 9400
  },
  {
    id: "art-004",
    headline: "Major National Infrastructure Development Project Inaugurated in Lahore",
    summary: "Authorities launched a modern transit network and green corridor spanning 35 kilometers, aimed at cutting urban traffic congestion by a projected 25 percent.",
    content: [
      "Local civic authorities today officially opened the first phase of the metropolitan bypass, featuring solar-powered street lighting, electric bus routes, and rainwater harvesting infrastructure.",
      "The ceremony was attended by urban planning experts, provincial leadership, and community elders who praised the project's focus on environmental mitigation."
    ],
    category: "Pakistan",
    subCategory: "Provinces",
    region: "Pakistan",
    country: "Pakistan",
    source: "National Bulletin",
    author: "Usman Malik",
    image: "https://images.unsplash.com/photo-1545558014-8692077e9b5c?auto=format&fit=crop&q=80&w=800",
    publishedAt: "2026-08-02T18:30:00Z",
    timeAgo: "2 hours ago",
    readTime: "3 min read",
    tags: ["Infrastructure", "Lahore", "Transit", "Pakistan"],
    commentsCount: 14,
    views: 6500
  },
  {
    id: "art-005",
    headline: "Global Leaders Meet in Geneva for High-Level Talks on Climate Resilience and Trade",
    summary: "Delegates from over 40 nations gathered to finalize bilateral climate funding agreements and standardized carbon accounting frameworks.",
    content: [
      "Diplomats in Geneva have entered the third day of intensive negotiations, with major carbon-emitting nations agreeing to establish a dedicated loss-and-damage fund for vulnerable coastal regions.",
      "The agreement also proposes lowering tariff barriers on renewable energy components, such as solar wafers and high-density battery storage cells."
    ],
    category: "World",
    region: "Europe",
    country: "Switzerland",
    source: "Global Wire",
    author: "Marcus Vance",
    image: "https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&q=80&w=800",
    publishedAt: "2026-08-02T17:15:00Z",
    timeAgo: "3 hours ago",
    readTime: "4 min read",
    trendingRank: 4,
    tags: ["World", "Geneva", "Climate", "Diplomacy"],
    commentsCount: 22,
    views: 8900
  },
  {
    id: "art-006",
    headline: "Investors Watch Central Banks Closely After Interest Rate Adjustments",
    summary: "Global currency markets saw moderate volatility as central banks across major economies signaled a shift toward monetary easing.",
    content: [
      "Central bank governors indicated that lower inflation prints have created space for cautious rate cuts aimed at preventing economic stagnation.",
      "Fixed income analysts predict mortgage rates could ease gradually over the next two quarters."
    ],
    category: "Business",
    subCategory: "Banking",
    region: "Americas",
    country: "USA",
    source: "Financial Pulse",
    author: "Sarah Jenkins",
    image: "https://images.unsplash.com/photo-1590283603385-17ffb3a7f29f?auto=format&fit=crop&q=80&w=800",
    publishedAt: "2026-08-02T16:00:00Z",
    timeAgo: "4 hours ago",
    readTime: "4 min read",
    tags: ["Banking", "InterestRates", "Business", "USD"],
    commentsCount: 8,
    views: 4300
  },
  {
    id: "art-007",
    headline: "Cybersecurity Experts Issue Warning Over New Sophisticated Phishing Vector",
    summary: "Security researchers identified zero-day exploitation techniques relying on generative AI voice cloning to bypass enterprise verification.",
    content: [
      "Corporate IT security teams are advised to enforce multi-factor hardware security keys following reports of AI-augmented social engineering campaigns.",
      "Threat intelligence reports confirm that attacks specifically target corporate finance managers during weekend reconciliation hours."
    ],
    category: "Technology",
    subCategory: "Cybersecurity",
    region: "Europe",
    country: "UK",
    source: "Tech Pulse",
    author: "Ahmad Raza",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=800",
    publishedAt: "2026-08-02T15:00:00Z",
    timeAgo: "5 hours ago",
    readTime: "3 min read",
    tags: ["Cybersecurity", "AI", "Software", "Tech"],
    commentsCount: 17,
    views: 7800
  },
  {
    id: "art-008",
    headline: "Major Match Ends in Dramatic Last-Over Finish as Fans Celebrate Thrilling Victory",
    summary: "An electrifying performance in the final overs secured a memorable 35-run victory in front of a packed stadium audience.",
    content: [
      "Cricket fans experienced high drama under lights as the national side defended a competitive total with disciplined death bowling.",
      "Key wickets in the 48th over turned the tide, preventing a heroic run chase by the opposition."
    ],
    category: "Sports",
    subCategory: "Cricket",
    region: "Pakistan",
    country: "Pakistan",
    source: "Sports Central",
    author: "Shoaib Akhtar Desk",
    image: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?auto=format&fit=crop&q=80&w=800",
    publishedAt: "2026-08-02T14:30:00Z",
    timeAgo: "6 hours ago",
    readTime: "3 min read",
    tags: ["Sports", "Cricket", "PakVsInd", "Victory"],
    commentsCount: 95,
    views: 32000
  },
  {
    id: "art-009",
    headline: "New Feature Film Creates Huge Buzz Ahead of Worldwide Summer Premiere",
    summary: "Critics praise the visually stunning cinematography and powerhouse lead performances after an exclusive early screening.",
    content: [
      "The upcoming blockbuster has dominated social media trends following the release of its final theatrical trailer.",
      "Box office tracking services forecast an opening weekend total exceeding $120 million globally."
    ],
    category: "Entertainment",
    subCategory: "Movies",
    region: "Americas",
    country: "USA",
    source: "Pulse Entertainment",
    author: "Maya Lin",
    image: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&q=80&w=800",
    publishedAt: "2026-08-02T13:00:00Z",
    timeAgo: "7 hours ago",
    readTime: "2 min read",
    tags: ["Entertainment", "Movies", "Hollywood", "Cinema"],
    commentsCount: 11,
    views: 5600
  },
  {
    id: "art-010",
    headline: "New Medical Study Highlights Benefits of Plant-Rich Diets on Cardiovascular Longevity",
    summary: "Longitudinal data tracking 50,000 participants over two decades shows a 30% reduction in arterial inflammation among balanced diet adherents.",
    content: [
      "Medical researchers at leading university hospitals published findings confirming that micronutrient density plays a pivotal role in cellular repair.",
      "Nutritionists recommend incorporating whole grains, leafy greens, and cold-pressed olive oil into daily routines."
    ],
    category: "Health",
    subCategory: "Nutrition",
    region: "Europe",
    country: "UK",
    source: "Health Digest",
    author: "Dr. Neil Campbell",
    image: "https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&q=80&w=800",
    publishedAt: "2026-08-02T12:00:00Z",
    timeAgo: "8 hours ago",
    readTime: "4 min read",
    tags: ["Health", "Nutrition", "Medical", "Fitness"],
    commentsCount: 6,
    views: 4100
  },
  {
    id: "art-011",
    headline: "Sustainable Travel Trends Surge as Eco-Resorts and Scenic Rail Routes Gain Popularity",
    summary: "Travelers are increasingly choosing low-emission transportation and heritage homestays for deep cultural immersion.",
    content: [
      "Tourism boards report a 40% uptick in bookings for electric rail journeys across scenic mountain passes.",
      "Local artisan economies are benefiting directly from community-guided eco-tours."
    ],
    category: "Lifestyle",
    subCategory: "Travel",
    region: "Asia",
    country: "Pakistan",
    source: "Lifestyle Pulse",
    author: "Amina Alvi",
    image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&q=80&w=800",
    publishedAt: "2026-08-02T11:00:00Z",
    timeAgo: "9 hours ago",
    readTime: "3 min read",
    tags: ["Lifestyle", "Travel", "Eco", "Culture"],
    commentsCount: 9,
    views: 3800
  },
  {
    id: "art-012",
    headline: "Watch Special News Briefing: Understanding the Global Market Shifts in 60 Seconds",
    summary: "A concise video breakdown explaining how shifting interest rates and energy prices impact consumer wallets around the world.",
    content: [
      "Our senior financial correspondent summarizes key economic indicators in this 60-second video report.",
      "Key focus areas include foreign exchange rates, inflation metrics, and energy futures."
    ],
    category: "Video",
    source: "Pulse Video Desk",
    author: "Daily Pulse Video Team",
    image: "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?auto=format&fit=crop&q=80&w=800",
    publishedAt: "2026-08-02T10:00:00Z",
    timeAgo: "10 hours ago",
    readTime: "1 min watch",
    isVideo: true,
    videoUrl: "https://www.w3schools.com/html/mov_bbb.mp4",
    videoDuration: "1:45",
    tags: ["Video", "Analysis", "Briefing", "Economy"],
    commentsCount: 15,
    views: 14200
  }
];

export const INITIAL_LIVE_UPDATES: LiveUpdateEntry[] = [
  {
    id: "live-001",
    timestamp: "8:42 PM",
    timeAgo: "5 min ago",
    headline: "Officials Begin Press Conference at Capital HQ",
    content: "Ministers have taken the stage to address journalists and take questions regarding implementation timelines and tariff structures.",
    badge: "PRESS CONF"
  },
  {
    id: "live-002",
    timestamp: "8:31 PM",
    timeAgo: "16 min ago",
    headline: "New Clarification Statement Released on Tax Filing Guidelines",
    content: "The Ministry of Finance published a detailed FAQ clarifying that small traders under PKR 10M turnover remain exempt from complex audit forms.",
    badge: "OFFICIAL"
  },
  {
    id: "live-003",
    timestamp: "8:18 PM",
    timeAgo: "29 min ago",
    headline: "Stock Exchange Index Gains Over 1,200 Points Intraday",
    content: "Commercial banks and energy stocks led the rally as trading volume hit a 6-month high following positive macroeconomic commentary.",
    badge: "MARKET"
  },
  {
    id: "live-004",
    timestamp: "8:05 PM",
    timeAgo: "42 min ago",
    headline: "Authorities Announce Latest Trade Facilitation Single Window",
    content: "Customs authorities confirmed that all 14 port terminals will integrate into a unified online portal starting midnight.",
    badge: "DEVELOPING"
  }
];

export const INITIAL_MARKETS: MarketTicker[] = [
  { symbol: "USD/PKR", name: "US Dollar / Pak Rupee", type: "currency", price: "278.50", change: "-0.45 (-0.16%)", isPositive: true, lastUpdated: "Just now" },
  { symbol: "EUR/PKR", name: "Euro / Pak Rupee", type: "currency", price: "302.10", change: "+0.30 (+0.10%)", isPositive: false, lastUpdated: "Just now" },
  { symbol: "GOLD 24K", name: "Gold Rate / Tola", type: "gold", price: "PKR 245,500", change: "+1,200 (+0.49%)", isPositive: true, lastUpdated: "10m ago" },
  { symbol: "KSE-100", name: "PSX Benchmark Index", type: "stock", price: "78,420.15", change: "+1,245.80 (+1.61%)", isPositive: true, lastUpdated: "Live" },
  { symbol: "S&P 500", name: "S&P 500 Index", type: "stock", price: "5,450.20", change: "+24.50 (+0.45%)", isPositive: true, lastUpdated: "Live" },
  { symbol: "BTC/USD", name: "Bitcoin", type: "crypto", price: "$64,250", change: "+1,820 (+2.91%)", isPositive: true, lastUpdated: "Live" }
];

export const INITIAL_SPORTS_SCORES: SportsScore[] = [
  {
    id: "score-01",
    tournament: "Asia Champions Trophy 2026",
    sport: "Cricket",
    team1: { name: "PAKISTAN", flag: "🇵🇰", score: "245/6 (50.0)" },
    team2: { name: "INDIA", flag: "🇮🇳", score: "210/8 (48.2)" },
    status: "RESULT",
    resultText: "PAKISTAN WON BY 35 RUNS",
    timeInfo: "Match Ended - Gaddafi Stadium"
  },
  {
    id: "score-02",
    tournament: "UEFA Champions League",
    sport: "Football",
    team1: { name: "REAL MADRID", flag: "🇪🇸", score: "2" },
    team2: { name: "BAYERN MUNICH", flag: "🇩🇪", score: "1" },
    status: "LIVE",
    resultText: "78' - SECOND HALF",
    timeInfo: "Santiago Bernabéu"
  },
  {
    id: "score-03",
    tournament: "Wimbledon Men's Final",
    sport: "Tennis",
    team1: { name: "ALCARAZ", flag: "🇪🇸", score: "6 4 6" },
    team2: { name: "SINNER", flag: "🇮🇹", score: "3 6 2" },
    status: "LIVE",
    resultText: "SET 3 IN PROGRESS",
    timeInfo: "Centre Court"
  }
];

export const TRENDING_SIDEBAR_ITEMS = [
  { rank: "01", title: "Government announces major economic policy reforms", views: "45.2K reads", category: "Politics" },
  { rank: "02", title: "Social media reacts to latest market rally and tax rules", views: "38.9K reads", category: "Business" },
  { rank: "03", title: "Pakistan cricket team clinches dramatic victory", views: "32.0K reads", category: "Sports" },
  { rank: "04", title: "Severe weather alert issued across northern provinces", views: "27.4K reads", category: "Weather" },
  { rank: "05", title: "New AI model breaks multimodal efficiency records", views: "22.1K reads", category: "Technology" }
];
