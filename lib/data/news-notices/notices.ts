import type { Notice } from "@/lib/types";
import api from "@/lib/axios";

// API Response types
interface NoticeApiItem {
  id: number;
  title: string;
  description: string;
  image: string | null; // Add image field
  attachment: string | null;
  priority: "high" | "medium" | "low";
  date: string;
  slug: string;
}

interface NoticeApiResponse {
  data: NoticeApiItem[];
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  start: number;
  offset: number;
  count: number;
}

// Static fallback data
export const notices: Notice[] = [
  {
    id: 1,
    title: "Annual General Meeting scheduled for March 15, 2025",
    date: "February 28, 2025",
    isNew: true,
  },
  {
    id: 2,
    title: "Call for nominations: Executive Committee Members 2025-2027",
    date: "February 20, 2025",
    isNew: true,
  },
  {
    id: 3,
    title: "Industrial Exhibition & Trade Fair – Registration Now Open",
    date: "February 15, 2025",
    isNew: false,
  },
  {
    id: 4,
    title: "Workshop on Export Promotion Strategies for SMEs",
    date: "February 10, 2025",
    isNew: false,
  },
  {
    id: 5,
    title: "New membership benefits and discount programs announced",
    date: "February 5, 2025",
    isNew: false,
  },
];

/**
 * Transform API notice data to Notice format
 */
function transformNoticeApiToNotice(apiNotices: NoticeApiItem[]): Notice[] {
  // Consider notices from the last 7 days as "new"
  const sevenDaysAgo = new Date();
  sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);

  return apiNotices.map((item) => {
    // Try to parse the date safely
    let noticeDate = new Date(item.date);
    if (isNaN(noticeDate.getTime())) {
      // Handle "16 Feb, 2026" format manually if needed, or fallback
      noticeDate = new Date();
    }

    const isNew = noticeDate > sevenDaysAgo;

    return {
      id: item.id,
      title: item.title,
      description: item.description,
      image: item.image, // Map image from API
      attachment: item.attachment,
      priority: item.priority,
      date: item.date,
      slug: item.slug,
      isNew,
    };
  });
}

/**
 * Fetch CNI notices from API (organization_id = 1)
 */
export async function fetchCNINotices(): Promise<Notice[]> {
  try {
    const url = "/notices/1";
    console.log(`[fetchCNINotices] Fetching from: ${api.getUri() + url}`);

    const response = await api.get<NoticeApiResponse>(url);
    console.log(
      `[fetchCNINotices] Status: ${response.status}, Data length: ${response.data.data?.length}`,
    );

    return transformNoticeApiToNotice(response.data.data);
  } catch (error: any) {
    console.error("[fetchCNINotices] Failed:", {
      message: error.message,
      status: error.response?.status,
      data: error.response?.data,
    });
    return notices;
  }
}

/**
 * Fetch notices for any organization
 */
export async function fetchNoticesByOrgId(
  organizationId: number,
): Promise<Notice[]> {
  try {
    const url = `/notices/${organizationId}`;
    console.log(`[fetchNoticesByOrgId] Fetching from: ${api.getUri() + url}`);

    const response = await api.get<NoticeApiResponse>(url);
    return transformNoticeApiToNotice(response.data.data);
  } catch (error: any) {
    console.error(
      `[fetchNoticesByOrgId] Failed for org ${organizationId}:`,
      error.message,
    );
    return [];
  }
}

/**
 * Fetch notices with pagination
 */
export async function fetchNoticesPaginated(
  organizationId: number = 1,
  page: number = 1,
  perPage: number = 10,
): Promise<NoticeApiResponse> {
  try {
    const response = await api.get<NoticeApiResponse>(
      `/notices/${organizationId}`,
      {
        params: { page, per_page: perPage },
      },
    );
    return response.data;
  } catch (error) {
    console.error("Failed to fetch notices from API:", error);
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
