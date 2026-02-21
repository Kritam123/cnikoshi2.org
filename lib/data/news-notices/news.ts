import type { NewsItem } from "@/lib/types";
import api from "@/lib/axios";

// API Response types
interface NewsApiItem {
  id: number;
  title: string;
  summary: string;
  content: string;
  image: string | null;
  date: string;
  slug: string;
}

interface NewsApiResponse {
  data: NewsApiItem[];
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  start: number;
  offset: number;
  count: number;
}

// Static fallback data
export const news: NewsItem[] = [
  {
    id: "1",
    title: "CNI Koshi Province Hosts Regional Industrial Summit 2025",
    summary:
      "Over 500 industry leaders gathered for the annual summit focusing on sustainable industrial development and cross-border trade opportunities in Koshi Province.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    date: "February 25, 2025",
    category: "Events",
    slug: "regional-industrial-summit-2025",
  },
  {
    id: "2",
    title: "New Industrial Corridor Proposed Along Eastern Highway",
    summary:
      "A transformative industrial corridor spanning 120km is being proposed to boost manufacturing capabilities and create thousands of employment opportunities.",
    image:
      "https://images.unsplash.com/photo-1504307651254-35680f356dfd?w=600&q=80",
    date: "February 18, 2025",
    category: "Development",
    slug: "new-industrial-corridor-eastern-highway",
  },
  {
    id: "3",
    title: "Digital Transformation Workshop for SMEs Successfully Concluded",
    summary:
      "The three-day workshop equipped over 200 small and medium enterprises with essential digital tools and strategies for business growth.",
    image:
      "https://images.unsplash.com/photo-1552664730-d307ca884978?w=600&q=80",
    date: "February 12, 2025",
    category: "Workshop",
    slug: "digital-transformation-workshop-smes",
  },
];

/**
 * Transform API news data to NewsItem format
 */
function transformNewsApiToNewsItem(apiNews: NewsApiItem[]): NewsItem[] {
  return apiNews.map((item) => ({
    id: item.id.toString(),
    title: item.title,
    summary: item.summary,
    content: item.content,
    image: item.image,
    date: item.date,
    category: "News",
    slug: item.slug,
  }));
}

/**
 * Fetch CNI news from API (organization_id = 1)
 */
export async function fetchCNINews(): Promise<NewsItem[]> {
  try {
    const url = "/news/1";
    console.log(`[fetchCNINews] Fetching from: ${api.getUri() + url}`);

    const response = await api.get<NewsApiResponse>(url);
    console.log(
      `[fetchCNINews] Status: ${response.status}, Data length: ${response.data.data?.length}`,
    );

    return transformNewsApiToNewsItem(response.data.data);
  } catch (error: any) {
    console.error("[fetchCNINews] Failed:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
    });
    return news;
  }
}

/**
 * Fetch news for any organization
 */
export async function fetchNewsByOrgId(
  organizationId: number,
): Promise<NewsItem[]> {
  try {
    const url = `/news/${organizationId}`;
    console.log(`[fetchNewsByOrgId] Fetching from: ${api.getUri() + url}`);

    const response = await api.get<NewsApiResponse>(url);
    return transformNewsApiToNewsItem(response.data.data);
  } catch (error: any) {
    console.error(
      `[fetchNewsByOrgId] Failed for org ${organizationId}:`,
      error.message,
    );
    return [];
  }
}

/**
 * Fetch news with pagination
 */
export async function fetchNewsPaginated(
  organizationId: number = 1,
  page: number = 1,
  perPage: number = 10,
): Promise<NewsApiResponse> {
  try {
    const response = await api.get<NewsApiResponse>(`/news/${organizationId}`, {
      params: { page, per_page: perPage },
    });
    return response.data;
  } catch (error) {
    console.error("Failed to fetch news from API:", error);
    return {
      data: [],
      total: 0,
      per_page: perPage,
      current_page: page,
      last_page: 1,
      start: 1,
      offset: 0,
      count: 0,
    };
  }
}
