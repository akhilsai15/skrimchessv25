// Mock data for Creator Dashboard, Promote (Ads), and Monetization Hub.
// All numbers are static mock data — no backend calls.

export const OVERVIEW_DATA = {
  metrics: {
    views: { value: 45200, change: 18, trend: "up" as const },
    followers: { value: 12847, change: 4, trend: "up" as const },
    reach: { value: 8900, change: -3, trend: "down" as const },
    engagement: { value: 6.2, change: 1.2, trend: "up" as const },
  },
  reelPerformance: [
    { day: "Mon", views: 5200 },
    { day: "Tue", views: 6800 },
    { day: "Wed", views: 8420 },
    { day: "Thu", views: 7100 },
    { day: "Fri", views: 9300 },
    { day: "Sat", views: 11200 },
    { day: "Sun", views: 9800 },
  ],
  audienceGrowth: [
    { day: "Mon", new: 142 },
    { day: "Tue", new: 189 },
    { day: "Wed", new: 247 },
    { day: "Thu", new: -12 },
    { day: "Fri", new: 310 },
    { day: "Sat", new: 425 },
    { day: "Sun", new: 298 },
  ],
  insights: [
    "Your reels perform better on weekends (+34%)",
    "Posting at 7-9 PM gets 2x more engagement",
  ],
  topContent: [
    { id: "ct1", title: "How I edit my reels", thumbnail: "https://picsum.photos/200/200?random=701", views: 12400, reactions: 890, comments: 145, isTop: true },
    { id: "ct2", title: "Day in my life vlog", thumbnail: "https://picsum.photos/200/200?random=702", views: 9800, reactions: 654, comments: 98 },
    { id: "ct3", title: "Tutorial: Quick edits", thumbnail: "https://picsum.photos/200/200?random=703", views: 7200, reactions: 412, comments: 67 },
  ],
};

export interface ContentItem {
  id: string;
  type: "reel" | "post" | "story";
  title: string;
  thumbnail: string;
  postedAgo: string;
  views: number;
  sparks: number;
  comments: number;
  shares: number;
  engagement: number;
  avgWatchTime?: string;
  completionRate?: number;
  retention?: { sec: number; pct: number }[];
  trafficSource?: { explore: number; following: number; profile: number; search: number };
  reactions?: Record<string, number>;
}

export const CONTENT_DATA: { reels: ContentItem[]; posts: ContentItem[]; stories: ContentItem[] } = {
  reels: [
    {
      id: "ct1", type: "reel", title: "How I edit my reels", thumbnail: "https://picsum.photos/200/200?random=701",
      postedAgo: "3 days ago", views: 12400, sparks: 890, comments: 145, shares: 67, engagement: 8.4,
      avgWatchTime: "0:42", completionRate: 68,
      retention: [{ sec: 0, pct: 100 }, { sec: 5, pct: 92 }, { sec: 10, pct: 80 }, { sec: 15, pct: 68 }, { sec: 20, pct: 60 }],
      trafficSource: { explore: 45, following: 30, profile: 15, search: 10 },
      reactions: { "❤️": 420, "😂": 230, "😮": 140, "😢": 100 },
    },
    {
      id: "ct2", type: "reel", title: "Day in my life vlog", thumbnail: "https://picsum.photos/200/200?random=702",
      postedAgo: "5 days ago", views: 9800, sparks: 654, comments: 98, shares: 40, engagement: 6.9,
      avgWatchTime: "0:38", completionRate: 54,
      retention: [{ sec: 0, pct: 100 }, { sec: 5, pct: 88 }, { sec: 10, pct: 70 }, { sec: 15, pct: 54 }, { sec: 20, pct: 41 }],
      trafficSource: { explore: 38, following: 40, profile: 18, search: 4 },
      reactions: { "❤️": 310, "😂": 180, "😮": 90, "😢": 74 },
    },
  ],
  posts: [
    {
      id: "ct3", type: "post", title: "Tutorial: Quick edits", thumbnail: "https://picsum.photos/200/200?random=703",
      postedAgo: "1 week ago", views: 7200, sparks: 412, comments: 67, shares: 28, engagement: 5.7,
    },
  ],
  stories: [],
};

export const AUDIENCE_DATA = {
  totalFollowers: 12847,
  activeFollowers: 8234,
  activePercent: 64,
  gender: { male: 62, female: 35, other: 3 },
  age: { "13-17": 12, "18-24": 48, "25-34": 28, "35-44": 9, "45+": 3 },
  locations: [
    { country: "India", flag: "🇮🇳", pct: 78, cities: [{ name: "Mumbai", pct: 18 }, { name: "Delhi", pct: 14 }, { name: "Bangalore", pct: 11 }] },
    { country: "USA", flag: "🇺🇸", pct: 8, cities: [] as { name: string; pct: number }[] },
    { country: "UK", flag: "🇬🇧", pct: 4, cities: [] as { name: string; pct: number }[] },
  ],
  peakOnline: "7-9 PM weekdays",
  followerGrowth30d: 1847,
  followerGrowthChart: [
    { day: 1, count: 11200 }, { day: 5, count: 11450 }, { day: 10, count: 11680 },
    { day: 15, count: 11920 }, { day: 20, count: 12300 }, { day: 25, count: 12600 }, { day: 30, count: 12847 },
  ],
  topFans: [
    { name: "Priya", avatar: "https://picsum.photos/100/100?random=801", interactions: 47 },
    { name: "Arjun", avatar: "https://picsum.photos/100/100?random=802", interactions: 38 },
    { name: "Kavya", avatar: "https://picsum.photos/100/100?random=803", interactions: 31 },
  ],
};

// 24h x 7d activity heatmap (0-100 intensity), peak weekday evenings
export const AUDIENCE_HEATMAP: number[][] = Array.from({ length: 7 }, (_, day) =>
  Array.from({ length: 24 }, (_, hour) => {
    const isWeekday = day < 5;
    const isEvening = hour >= 18 && hour <= 21;
    let base = 15;
    if (isEvening) base = isWeekday ? 85 : 60;
    else if (hour >= 12 && hour <= 17) base = 40;
    else if (hour >= 7 && hour <= 11) base = 30;
    else base = 10;
    const jitter = Math.round(Math.sin(day * 7 + hour) * 8);
    return Math.max(5, Math.min(100, base + jitter));
  }),
);

export const LIVE_DATA = {
  totalStreams: 14,
  peakConcurrent: 2840,
  totalViewers: 18200,
  avgDuration: "42 min",
  streams: [
    {
      id: "ls1", title: "Q&A with fans", date: "18 Jun", duration: "52 min", peakViewers: 2840, comments: 1240, giftsValue: 4200,
      gifts: [
        { type: "Rose", emoji: "🌹", count: 84, value: 840 },
        { type: "Diamond", emoji: "💎", count: 12, value: 2400 },
        { type: "Crown", emoji: "👑", count: 2, value: 960 },
      ],
      viewerTimeline: [
        { min: 0, viewers: 400 }, { min: 10, viewers: 1100 }, { min: 20, viewers: 1800 },
        { min: 30, viewers: 2840 }, { min: 40, viewers: 2200 }, { min: 50, viewers: 1600 },
      ],
      topMoments: [
        { timestamp: "00:31", description: "Viewer spike — shared a giveaway code" },
        { timestamp: "00:44", description: "Gift surge — 👑 Crown gifted by Priya" },
      ],
    },
    {
      id: "ls2", title: "Gaming session", date: "16 Jun", duration: "38 min", peakViewers: 1920, comments: 890, giftsValue: 2800,
      gifts: [
        { type: "Rose", emoji: "🌹", count: 60, value: 600 },
        { type: "Diamond", emoji: "💎", count: 9, value: 1800 },
        { type: "Heart", emoji: "💖", count: 40, value: 400 },
      ],
      viewerTimeline: [
        { min: 0, viewers: 300 }, { min: 10, viewers: 900 }, { min: 20, viewers: 1500 }, { min: 30, viewers: 1920 },
      ],
      topMoments: [{ timestamp: "00:22", description: "Viewer spike — clutch round win" }],
    },
  ],
  giftLeaderboard: [
    { name: "Priya", avatar: "https://picsum.photos/100/100?random=801", amount: 2400 },
    { name: "Arjun", avatar: "https://picsum.photos/100/100?random=802", amount: 1800 },
    { name: "Kavya", avatar: "https://picsum.photos/100/100?random=803", amount: 1200 },
  ],
};

export const EARNINGS_DATA = {
  totalThisMonth: 18420,
  trendPercent: 22,
  breakdown: [
    { source: "Live Gifts", emoji: "🎁", color: "#FF2D87", pct: 34, amount: 6263, detail: "14 streams" },
    { source: "Paid Worlds", emoji: "💎", color: "#D4AF37", pct: 28, amount: 5158, detail: "24 members" },
    { source: "Ad Revenue", emoji: "📢", color: "#00A0FF", pct: 20, amount: 3684, detail: "CPM ₹42" },
    { source: "Creator Tips", emoji: "⭐", color: "#B026FF", pct: 12, amount: 2210, detail: "89 tips" },
    { source: "Premium Content", emoji: "🔒", color: "#00E676", pct: 6, amount: 1105, detail: "23 unlocks" },
  ],
  trend6mo: [
    { month: "Jan", amount: 8200 },
    { month: "Feb", amount: 9800 },
    { month: "Mar", amount: 11200 },
    { month: "Apr", amount: 9200 },
    { month: "May", amount: 15120 },
    { month: "Jun", amount: 18420 },
  ],
  payout: { nextDate: "1 July", amount: 18420, method: "upi" as const, upiId: "creator@okaxis" },
  payoutHistory: [
    { date: "1 Jun", amount: 15120, status: "paid" as const },
    { date: "1 May", amount: 12840, status: "paid" as const },
    { date: "1 Apr", amount: 9200, status: "paid" as const },
  ],
};

export interface AdTargeting {
  country: string;
  state: string | null;
  city: string | null;
  ageMin: number;
  ageMax: number;
  gender: "all" | "male" | "female";
  interests: string[];
}

export interface AdDraft {
  format: "video" | "post" | "story" | null;
  creativeId: string | null;
  creativeSource: "existing" | "upload";
  headline: string;
  ctaText: string;
  targeting: AdTargeting;
  dailyBudget: number | null;
  duration: number | null;
  estimatedReach: { min: number; max: number };
}

export const AD_DRAFT_DEFAULTS: AdDraft = {
  format: null,
  creativeId: null,
  creativeSource: "existing",
  headline: "",
  ctaText: "Learn More",
  targeting: { country: "India", state: null, city: null, ageMin: 18, ageMax: 45, gender: "all", interests: [] },
  dailyBudget: null,
  duration: null,
  estimatedReach: { min: 142000, max: 198000 },
};

export const COUNTRIES = ["India", "United States", "United Kingdom", "Canada", "Australia", "UAE", "Singapore"];
export const STATES_BY_COUNTRY: Record<string, string[]> = {
  India: ["Maharashtra", "Delhi", "Karnataka", "Tamil Nadu", "West Bengal", "Telangana"],
  "United States": ["California", "New York", "Texas", "Florida"],
};
export const CITIES_BY_STATE: Record<string, string[]> = {
  Maharashtra: ["Mumbai", "Pune", "Nagpur"],
  Delhi: ["New Delhi"],
  Karnataka: ["Bangalore", "Mysore"],
  California: ["Los Angeles", "San Francisco", "San Diego"],
};
export const INTERESTS = ["Gaming", "Music", "Fitness", "Tech", "Food", "Travel", "Fashion", "Comedy", "Sports", "Art"];

export interface UserContentItem {
  id: string;
  type: "reel" | "post" | "story";
  title: string;
  thumbnail: string;
  views: number;
}

export const USER_CONTENT: UserContentItem[] = [
  { id: "ct1", type: "reel", title: "How I edit my reels", thumbnail: "https://picsum.photos/200/200?random=701", views: 12400 },
  { id: "ct2", type: "reel", title: "Day in my life vlog", thumbnail: "https://picsum.photos/200/200?random=702", views: 9800 },
  { id: "ct3", type: "post", title: "Tutorial: Quick edits", thumbnail: "https://picsum.photos/200/200?random=703", views: 7200 },
  { id: "ct4", type: "story", title: "Behind the scenes", thumbnail: "https://picsum.photos/200/200?random=704", views: 3100 },
];

export interface Campaign {
  id: string;
  title: string;
  thumbnail: string;
  format: "video" | "post" | "story";
  status: "active" | "paused" | "rejected" | "completed";
  impressions: number;
  clicks: number;
  spend: number;
  budget: number;
  daysLeft?: number;
  pausedDaysAgo?: number;
  endedDaysAgo?: number;
  rejectionReason?: string;
  ctr?: number;
  cpm?: number;
  cpc?: number;
  audienceReached?: { country: string; countryPct: number; state: string; statePct: number; ageTop: string; agePct: number; malePct: number };
  placement?: { explore: number; home: number; stories: number };
  performanceChart?: { day: number; impressions: number }[];
  justLaunched?: boolean;
}

export const CAMPAIGNS: Campaign[] = [
  {
    id: "cmp1", title: "How I edit my reels", thumbnail: "https://picsum.photos/200/200?random=701", format: "video", status: "active",
    impressions: 4200, clicks: 340, spend: 340, budget: 500, daysLeft: 4,
    ctr: 8.1, cpm: 81, cpc: 1.0,
    audienceReached: { country: "India", countryPct: 94, state: "Maharashtra", statePct: 38, ageTop: "18-24", agePct: 52, malePct: 61 },
    placement: { explore: 58, home: 32, stories: 10 },
    performanceChart: [{ day: 1, impressions: 480 }, { day: 2, impressions: 620 }, { day: 3, impressions: 890 }, { day: 4, impressions: 2210 }],
  },
  {
    id: "cmp2", title: "Day in my life", thumbnail: "https://picsum.photos/200/200?random=702", format: "story", status: "paused",
    impressions: 2100, clicks: 180, spend: 180, budget: 300, pausedDaysAgo: 2,
    ctr: 8.6, cpm: 85.7, cpc: 1.0,
    audienceReached: { country: "India", countryPct: 90, state: "Delhi", statePct: 30, ageTop: "18-24", agePct: 47, malePct: 58 },
    placement: { explore: 40, home: 45, stories: 15 },
    performanceChart: [{ day: 1, impressions: 700 }, { day: 2, impressions: 1400 }],
  },
  {
    id: "cmp3", title: "Promo content", thumbnail: "https://picsum.photos/200/200?random=705", format: "post", status: "rejected",
    impressions: 0, clicks: 0, spend: 0, budget: 250,
    rejectionReason: "Content doesn't meet ad guidelines (promotional language)",
  },
  {
    id: "cmp4", title: "Tutorial: Quick edits", thumbnail: "https://picsum.photos/200/200?random=703", format: "video", status: "completed",
    impressions: 12000, clicks: 980, spend: 1000, budget: 1000, endedDaysAgo: 6,
    ctr: 8.2, cpm: 83.3, cpc: 1.02,
    audienceReached: { country: "India", countryPct: 92, state: "Karnataka", statePct: 35, ageTop: "25-34", agePct: 44, malePct: 55 },
    placement: { explore: 50, home: 38, stories: 12 },
    performanceChart: [{ day: 1, impressions: 1500 }, { day: 2, impressions: 2800 }, { day: 3, impressions: 4200 }, { day: 4, impressions: 6500 }, { day: 5, impressions: 9800 }, { day: 6, impressions: 12000 }],
  },
];

export const SPEND_SUMMARY = { totalThisMonth: 4820, campaignCount: 4, totalImpressions: 18400, totalClicks: 2840 };

export interface MonetizationOption {
  id: "tips" | "premium" | "subscriptions" | "paid_communities" | "tickets";
  icon: string;
  title: string;
  description: string;
  active: boolean;
  earned: number;
  deepLink?: "worlds";
}

export const MONETIZATION_OPTIONS: MonetizationOption[] = [
  { id: "tips", icon: "⭐", title: "Creator Tips", description: "Let fans send you direct tips on your posts and reels.", active: true, earned: 2210 },
  { id: "premium", icon: "🔒", title: "Premium Content", description: "Lock exclusive posts and reels behind a one-time unlock fee.", active: true, earned: 1105 },
  { id: "subscriptions", icon: "📅", title: "Subscriptions", description: "Monthly recurring access to your exclusive content feed.", active: false, earned: 0 },
  { id: "paid_communities", icon: "💎", title: "Paid Communities", description: "Charge members to join your World. Already covered in Worlds.", active: true, earned: 5158, deepLink: "worlds" },
  { id: "tickets", icon: "🎟️", title: "Live Event Tickets", description: "Sell access to special ticketed live streams.", active: false, earned: 0 },
];

export const TIPS_CONFIG = {
  active: true,
  suggestedAmounts: [10, 50, 100, 500],
  message: "Thank you for the love!",
  monthEarned: 2210,
  monthCount: 89,
  avgTip: 24.8,
  topTippers: [
    { name: "Priya", avatar: "https://picsum.photos/100/100?random=801", total: 240 },
    { name: "Arjun", avatar: "https://picsum.photos/100/100?random=802", total: 180 },
  ],
  recentTips: [
    { name: "Kavya", avatar: "https://picsum.photos/100/100?random=803", amount: 50, message: "Love your content!", time: "2h ago" },
    { name: "Mohan", avatar: "https://picsum.photos/100/100?random=804", amount: 100, time: "5h ago" },
  ],
};

export const PREMIUM_CONFIG = {
  active: true,
  defaultPrices: [19, 49, 99],
  content: [
    { id: "pc1", title: "Advanced editing masterclass", thumbnail: "https://picsum.photos/200/200?random=706", price: 99, unlocks: 14, earned: 1386 },
    { id: "pc2", title: "Behind the scenes", thumbnail: "https://picsum.photos/200/200?random=707", price: 49, unlocks: 9, earned: 441 },
  ],
  monthEarned: 1105,
  monthUnlocks: 23,
};

export const SUBSCRIPTION_CONFIG = {
  active: false,
  price: 99,
  perks: ["Exclusive feed access", "Subscriber badge"],
  optionalPerks: ["Early access to public posts (24h)", "Subscriber-only comments"],
  revenueShare: { creator: 80, platform: 20 },
  subscribers: [] as { name: string; avatar: string; since: string }[],
  monthEarned: 0,
};

export interface TicketedEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  price: number;
  ticketLimit: number | null;
  description: string;
  sold: number;
  earned: number;
}

export const TICKETS_CONFIG: { active: boolean; events: TicketedEvent[] } = { active: false, events: [] };

export const PAYMENT_TEST = { simulateSuccess: true, simulateFailure: false, failureReason: "Card declined" };
