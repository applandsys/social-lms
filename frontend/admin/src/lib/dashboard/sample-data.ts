import type { DashboardOverview } from "./types";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const avatar = (seed: string) => `https://api.dicebear.com/7.x/avataaars/svg?seed=${seed}`;

/**
 * Placeholder figures for the overview screen.
 *
 * The backend has no `/admin/dashboard` endpoint yet, so this stands in until
 * one exists — `useDashboard` prefers live data and only falls back to this.
 * The numbers mirror the reference design so the layout can be reviewed.
 */
export const sampleOverview: DashboardOverview = {
  headline: [
    {
      key: "total-users",
      label: "Total Users",
      caption: "15 joined this month",
      value: "77",
      tone: "flame",
      tint: "flame",
      delta: { percent: 38, direction: "down" },
    },
    {
      key: "active-users",
      label: "Active Users",
      caption: "Online in last 5 minutes",
      value: "0",
      tone: "brand",
      tint: "violet",
      live: true,
    },
    {
      key: "total-posts",
      label: "Total Posts",
      caption: "34 posted this month",
      value: "273",
      tone: "amber",
      tint: "amber",
      delta: { percent: 48, direction: "down" },
    },
    {
      key: "revenue",
      label: "Revenue",
      caption: "$4.50 this month",
      value: "$21.34",
      tone: "brand",
      tint: "violet",
      delta: { percent: 29, direction: "down" },
    },
  ],

  counters: [
    {
      key: "products",
      label: "Total Products",
      value: "14",
      tone: "sea",
      delta: { percent: 23, direction: "up" },
      deltaCaption: "in this year",
    },
    {
      key: "blogs",
      label: "Total Blogs",
      value: "8",
      tone: "rose",
      delta: { percent: 13, direction: "up" },
      deltaCaption: "in this year",
    },
    {
      key: "groups",
      label: "Total Groups",
      value: "15",
      tone: "brand",
      delta: { percent: 12, direction: "down" },
      deltaCaption: "in this year",
    },
    {
      key: "ads",
      label: "Active Ads",
      value: "1",
      tone: "amber",
      delta: { percent: 2, direction: "up" },
      deltaCaption: "in this year",
    },
  ],

  totals: [
    { key: "deposited", label: "Total Deposited", value: "$1,958.00", tone: "brand" },
    { key: "transactions", label: "Total Trans.", value: "62", tone: "rose" },
    { key: "pending-kyc", label: "Pending KYC", value: "0", tone: "grass" },
    { key: "pending-biz", label: "Pending Biz.", value: "1", tone: "amber" },
  ],

  registrations: {
    daily: {
      categories: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
      newUsers: [4, 7, 5, 9, 12, 6, 3],
      posts: [9, 14, 11, 18, 22, 13, 7],
    },
    monthly: {
      categories: ["W1", "W2", "W3", "W4"],
      newUsers: [3, 6, 4, 2],
      posts: [8, 12, 9, 5],
    },
    yearly: {
      categories: MONTHS,
      newUsers: [0, 38, 47, 34, 6, 9, 80, 78, 54, 7, 0, 0],
      posts: [0, 9, 11, 8, 2, 4, 22, 23, 17, 2, 0, 0],
    },
  },

  contentActivity: {
    categories: MONTHS,
    comments: [0, 25, 24, 1, 0, 2, 27, 16, 12, 0, 0, 0],
    reactions: [0, 28, 29, 0, 0, 7, 86, 72, 66, 0, 0, 0],
  },

  products: [
    { id: "1", name: "camera", popularity: 56, price: "$25.00" },
    { id: "2", name: "নম", popularity: 52, price: "$99.00" },
    { id: "3", name: "iPad", popularity: 48, price: "$15.00" },
    { id: "4", name: "teckkk", popularity: 42, price: "$1.00" },
    { id: "5", name: "Old low rider", popularity: 30, price: "$699,999.00" },
  ],

  recentUsers: [
    {
      id: "1",
      name: "hasan3211",
      accountType: "Personal",
      avatar: avatar("hasan3211"),
      joinedAgo: "1 day ago",
    },
    {
      id: "2",
      name: "Jjuuuu",
      accountType: "Personal",
      avatar: avatar("Jjuuuu"),
      joinedAgo: "2 days ago",
    },
    {
      id: "3",
      name: "sembu James Kabia",
      accountType: "Personal",
      avatar: avatar("sembu"),
      joinedAgo: "3 days ago",
    },
    {
      id: "4",
      name: "Saiful Islam",
      accountType: "Personal",
      avatar: avatar("Saiful"),
      joinedAgo: "4 days ago",
    },
    {
      id: "5",
      name: "demo",
      accountType: "Personal",
      avatar: avatar("demo"),
      joinedAgo: "5 days ago",
    },
  ],

  devices: {
    totalVisits: 97,
    browsers: [
      { kind: "chrome", name: "Google Chrome", visits: 72, percent: 74.2 },
      { kind: "unknown", name: "Unknown Browser", visits: 13, percent: 13.4 },
      { kind: "firefox", name: "Mozilla Firefox", visits: 7, percent: 7.2 },
      { kind: "edge", name: "Microsoft Edge", visits: 3, percent: 3.1 },
      { kind: "safari", name: "Safari", visits: 2, percent: 2.1 },
    ],
  },

  sources: [
    { id: "1", name: "influx.mhquickdev.com", clicks: 60, percent: 61.9 },
    { id: "2", name: "Direct", clicks: 27, percent: 27.8 },
    { id: "3", name: "codecanyon.net", clicks: 7, percent: 7.2 },
    { id: "4", name: "Google.com", clicks: 2, percent: 2.1 },
    { id: "5", name: "mhquickdev.com", clicks: 1, percent: 1.0 },
  ],

  tickets: [
    {
      id: "1",
      name: "Amelia Boss",
      initials: "AB",
      status: "pending",
      message: "Cannot access the new sales report features.",
      time: "Today 10:20 AM",
      tone: "brand",
    },
    {
      id: "2",
      name: "James Smith",
      initials: "JS",
      status: "resolved",
      message: "Payment gateway integration issue fixed.",
      time: "Yesterday 4:30 PM",
      tone: "brand",
    },
    {
      id: "3",
      name: "Mike K.",
      initials: "MK",
      status: "open",
      message: "Need help with account verification.",
      time: "Yesterday 2:15 PM",
      tone: "grass",
    },
  ],
};
