// Import from organized data structure
import api from "./axios";
import { messages } from "./data/cni/messages";
import { fetchMessages } from "./data/cni/fetch-messages";
import { teamMembers, staff } from "./data/cni/team";
import {
  fetchCNITeamMembers,
  fetchCNIStaff,
  fetchOrgTeamMembers,
} from "./data/cni/fetch-teams";
import { stats, aboutStats } from "./data/cni/stats";
import { faqs, fetchFaqs } from "./data/cni/faqs";
import { fetchCNIJourney, fetchJourneyByOrgId } from "./data/cni/journey";
import { StaticImageData } from "next/image";
import defaultNewsImg from "@/public/news.png";
import defaultNoticeImg from "@/public/notice.png";

type ImageType = string | StaticImageData;

import {
  news,
  notices,
  newsNotices,
  fetchCNINews,
  fetchCNINotices,
} from "./data/news-notices";
import { fetchNewsByOrgId } from "./data/news-notices/news";
import { fetchNoticesByOrgId } from "./data/news-notices/notices";

import { videos } from "./data/media";

import {
  sisterOrganizations,
  fetchSisterOrganizations,
} from "./data/organizations/sister";

import { otherOrganizations } from "./data/organizations/other";
import { fetchOtherOrganizations } from "./data/organizations/other/fetch-other-orgs";

import type {
  HeroSlide,
  Message,
  Mission,
  Notice,
  Organization,
  NewsItem,
  Faq,
  Stat,
  TeamMember,
  AboutStat,
  NewsNoticeItem,
  NewsNoticeCategory,
  AlbumApiResponse,
  Video,
  Photo,
  Staff,
  OrgNews,
  OrgNotice,
  OrgFaq,
  OrgTeamMember,
  JourneyMilestone,
  OtherOrganization,
  BlogItem,
  EventItem,
  HomeMission,
  HomeArrayMission,
  ArrayMission,
} from "./types";
import { fetchSisterOrganizationBySlug } from "./data/organizations/sister/organizations";

// ── CNI Data ──
export async function getHeroSlides(): Promise<HeroSlide[]> {
  const data = await api.get("/heros");
  return data.data.data;
}

export async function getMessages(): Promise<Message[]> {
  return fetchMessages();
}

export async function getMessageById(id: number): Promise<Message | undefined> {
  const allMessages = await fetchMessages();
  return allMessages.find((m) => m.id === id);
}
export async function getMediaHero(): Promise<HeroSlide> {
  const data = await api.get("/media-hero");
  return data.data.data;
}
export async function getMessageHero(): Promise<HeroSlide> {
  const data = await api.get("/message-hero");
  return data.data.data;
}
// Updated to fetch from API
export async function getMissions(organizationId:number): Promise<ArrayMission[]> {
   try {
    const response = await api.get<ArrayMission[]>(
      `/missions/${organizationId}`,
    );
    return response.data;
  } catch (error) {
    console.error("Failed to fetch missions from API:", error);
    // return missionsFallback;
    return []
  }
}
export async function getOrganizationMissions(
  organizationId: number,
): Promise<Mission[]> {
  try {
    const response = await api.get<Mission[]>(
      `/missions/${organizationId}`,
    );
    return response.data;
  } catch (error) {
    console.error("Failed to fetch missions from API:", error);
    // return missionsFallback;
    return []
  } 
}
export async function getHomeMission(): Promise<HomeArrayMission> {
  const data = await api.get("/homemissions");
  return data.data;
}
// For other organizations' missions
export async function getOrganizationMissionsData(
  organizationId: number,
): Promise<Mission[]> {
  return getOrganizationMissions(organizationId);
}

export async function getNotices(): Promise<Notice[]> {
  const data = await fetchCNINotices();
  return data.map((item) => ({
    ...item,
    image: item.image || defaultNoticeImg,
  }));
}

export async function getFaqs(): Promise<Faq[]> {
  return fetchFaqs();
}

export async function getStats(): Promise<Stat[]> {
  const response = await api.get("/stats");
  return response.data.data
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  const apiTeam = await fetchCNITeamMembers();
  return apiTeam.length > 0 ? apiTeam : teamMembers;
}
// about stats
export async function getAboutStats(): Promise<AboutStat[]> {
  return aboutStats;
}

export async function getStaff(): Promise<Staff[]> {
  const apiStaff = await fetchCNIStaff();
  return apiStaff.length > 0
    ? apiStaff.sort((a, b) => a.order - b.order)
    : staff.sort((a, b) => a.order - b.order);
}

export async function getOrganizationTeamMembers(
  orgId: number,
): Promise<OrgTeamMember[]> {
  return fetchOrgTeamMembers(orgId);
}

// Fetch from API
export async function getCNIJourneyData(): Promise<JourneyMilestone[]> {
  return fetchCNIJourney();
}

// For other organizations' journey data
export async function getOrganizationJourneyData(
  organizationId: number,
): Promise<JourneyMilestone[]> {
  return fetchJourneyByOrgId(organizationId);
}

// ── News & Notices ──
export async function getNews(): Promise<NewsItem[]> {
  const data = await fetchCNINews();
  return data.map((item) => ({
    ...item,
    image: item.image || defaultNewsImg,
  }));
}

export async function getNewsNotices(
  category?: NewsNoticeCategory | "All",
): Promise<NewsNoticeItem[]> {
  const [newsData, noticesData] = await Promise.all([
    fetchCNINews(),
    fetchCNINotices(),
  ]);

  const combined: (NewsNoticeItem & { image: ImageType })[] = [
    ...newsData.map((item) => ({
      ...item,
      id: `news-${item.id}`,
      category: "News" as const,
      image: item.image || defaultNewsImg,
    })),
    ...noticesData.map((item) => ({
      ...item,
      id: `notice-${item.id}`,
      summary: item.description || "",
      category: "Notice" as const,
      image: item.image || defaultNoticeImg,
    })),
  ];

  if (!category || category === "All") return combined;
  return combined.filter((item) => item.category === category);
}

export async function getNewsNoticeById(
  idOrSlug: string,
): Promise<NewsNoticeItem | undefined> {
  const allItems = await getNewsNotices();
  return allItems.find(
    (item) => item.id === idOrSlug.toString() || item.slug === idOrSlug,
  );
}

// ── Media ──
export async function getPhotoAlbums(): Promise<AlbumApiResponse> {
  const response = await api.get("/collections");
  return response.data;
}

//
interface Props {
  data: Photo[];
  details: {
    id: number;
    organization_id: string;
    title: string;
    description: string;
    cover_image: string;
    order_index: string;
    is_active: boolean;
    created_by: string;
    updated_by: string;
    created_at: string;
    updated_at: string;
  };
}
// get photoAlbums
export async function getPhotosForAlbum(albumId: string): Promise<Props> {
  const response = await api.get(`/gallery-items/${albumId}`);
  return response.data;
}

export async function getVideos(): Promise<Video[]> {
  return videos;
}

// ── Sister Organizations ──
export async function getOrganizations(): Promise<Organization[]> {
  return fetchSisterOrganizations();
}
export async function getAboutHero(): Promise<{
  data: [
    {
      id: number;
      title: string;
      content: string;
      is_home: boolean;
    },
  ];
}> {
  const response = await api.get("/about-hero");
  return response.data;
}
export async function getOrganizationBySlug(
  slug: string,
): Promise<Organization | undefined> {
  return fetchSisterOrganizationBySlug(slug);
}

export async function getOrganizationById(
  id: number,
): Promise<Organization | undefined> {
  const orgs = await fetchSisterOrganizations();
  return orgs.find((org) => org.id === id);
}

export async function getOrganizationNews(orgId: number): Promise<OrgNews[]> {
  // Fetch news from API using the org's ID
  const newsItems = await fetchNewsByOrgId(orgId);
  return newsItems.map((item) => ({
    id: item.id,
    organizationId: orgId,
    title: item.title,
    summary: item.summary,
    content: item.content || "",
    image: typeof item.image === "string" ? item.image : undefined,
    date: item.date,
    slug: item.slug,
  }));
}

export async function getOrgNewsById(
  orgId: number,
  newsSlug: string,
): Promise<OrgNews | undefined> {
  const allNews = await getOrganizationNews(orgId);
  return allNews.find((news) => news.slug === newsSlug);
}

export async function getOrganizationNotices(
  orgId: number,
): Promise<OrgNotice[]> {
  // Fetch notices from API using the org's ID
  const noticeItems = await fetchNoticesByOrgId(orgId);
  return noticeItems.map((item) => ({
    id: item.id.toString(),
    organizationId: orgId,
    title: item.title,
    summary: item.description || "",
    content: item.description || "",
    date: item.date,
    isNew: item.isNew,
    slug: item.slug || item.id.toString(),
  }));
}

export async function getOrgNoticeById(
  orgId: number,
  noticeSlug: string,
): Promise<OrgNotice | undefined> {
  const allNotices = await getOrganizationNotices(orgId);
  return allNotices.find((notice) => notice.slug === noticeSlug);
}

export async function getOrganizationFaqs(orgId: number): Promise<OrgFaq[]> {
  // Fetch FAQs from API using the org's ID
  const faqItems = await fetchFaqs(orgId);
  return faqItems.map((item) => ({
    id: item.id,
    organizationId: orgId,
    question: item.question,
    answer: item.answer,
  }));
}

// ── Other Organizations ──
export async function getOtherOrganizations(): Promise<OtherOrganization[]> {
  return fetchOtherOrganizations();
}

export async function getOtherOrganizationBySlug(
  slug: string,
): Promise<OtherOrganization | undefined> {
  const orgs = await fetchOtherOrganizations();
  return orgs.find((org) => org.slug === slug);
}

export async function getOtherOrganizationById(
  id: number,
): Promise<OtherOrganization | undefined> {
  const orgs = await fetchOtherOrganizations();
  return orgs.find((org) => org.id === id);
}

// ── Blogs ──
export async function getBlogs(): Promise<BlogItem[]> {
  try {
    const response = await api.get("/blogs");
    const items = response.data.data;
    if (!Array.isArray(items)) return [];
    return items.map((item: any) => ({
      id: item.id,
      title: item.title || "",
      description: item.description || "",
      name: item.name || "",
      image: item.image || null,
      start_date: item.start_date || "",
    }));
  } catch {
    return [];
  }
}

// ── Events ──
export async function getEvents(): Promise<EventItem[]> {
  try {
    const response = await api.get("/events");
    const items = response.data.data;
    if (!Array.isArray(items)) return [];
    return items.map((item: any) => ({
      id: item.id,
      summary: item.description || item.summary || "",
      location: item.location || "",
      image: item.image || null,
      start_date: item.start_date || "",
      end_date: item.end_date || "",
      is_home: item.is_home || false,
      title: item.title || "",
    }));
  } catch {
    return [];
  }
}

export async function getBlogById(id: number): Promise<BlogItem | undefined> {
  const blogs = await getBlogs();
  return blogs.find((b) => b.id === id);
}

export async function getEventById(id: number): Promise<EventItem | undefined> {
  const events = await getEvents();
  return events.find((e) => e.id === id);
}
