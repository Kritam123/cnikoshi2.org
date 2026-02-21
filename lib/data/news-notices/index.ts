import { news, fetchCNINews } from "./news";
import { notices, fetchCNINotices } from "./notices";
import type { NewsItem, Notice, NewsNoticeItem } from "@/lib/types";

// Combine news and notices for unified view
export const newsNotices: NewsNoticeItem[] = [
  ...news.map((item) => ({ ...item, category: "News" as const })),
  // You can add announcements here if needed
];

export { news, notices, fetchCNINews, fetchCNINotices };
