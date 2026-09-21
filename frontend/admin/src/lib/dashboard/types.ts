/** Accent used to tint an icon chip or card. */
export type Tone = "brand" | "flame" | "grass" | "sea" | "rose" | "amber" | "sky";

export interface Delta {
  percent: number;
  direction: "up" | "down";
}

/** One of the four headline cards on the top row. */
export interface HeadlineStat {
  key: string;
  label: string;
  caption: string;
  value: string;
  tone: Tone;
  /** Tinted card background. The compact rows below stay white. */
  tint?: "flame" | "violet" | "amber" | "none";
  delta?: Delta;
  /** Replaces the delta with a live indicator, used by Active Users. */
  live?: boolean;
}

/** A compact card: small label, value, and an optional year-on-year delta. */
export interface CompactStat {
  key: string;
  label: string;
  value: string;
  tone: Tone;
  delta?: Delta;
  deltaCaption?: string;
}

export type SeriesRange = "daily" | "monthly" | "yearly";

export interface RegistrationSeries {
  categories: string[];
  newUsers: number[];
  posts: number[];
}

export interface ContentActivitySeries {
  categories: string[];
  comments: number[];
  reactions: number[];
}

export interface MarketplaceProduct {
  id: string;
  name: string;
  image?: string;
  /** 0–100, drives the popularity bar. */
  popularity: number;
  price: string;
}

export interface RecentUser {
  id: string;
  name: string;
  accountType: string;
  avatar?: string;
  joinedAgo: string;
}

export type BrowserKind = "chrome" | "firefox" | "edge" | "safari" | "unknown";

export interface DeviceBreakdown {
  totalVisits: number;
  browsers: Array<{
    kind: BrowserKind;
    name: string;
    visits: number;
    percent: number;
  }>;
}

export interface TrafficSource {
  id: string;
  name: string;
  clicks: number;
  percent: number;
}

export type TicketStatus = "pending" | "resolved" | "open";

export interface SupportTicket {
  id: string;
  name: string;
  initials: string;
  status: TicketStatus;
  message: string;
  time: string;
  tone: Tone;
}

/** Everything the overview screen renders, in one payload. */
export interface DashboardOverview {
  headline: HeadlineStat[];
  counters: CompactStat[];
  totals: CompactStat[];
  registrations: Record<SeriesRange, RegistrationSeries>;
  contentActivity: ContentActivitySeries;
  products: MarketplaceProduct[];
  recentUsers: RecentUser[];
  devices: DeviceBreakdown;
  sources: TrafficSource[];
  tickets: SupportTicket[];
}
