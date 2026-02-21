import { messages } from "./data/cni/messages";
import { missions } from "./data/cni/missions";
import { teamMembers, staff } from "./data/cni/team";
import { stats, aboutStats } from "./data/cni/stats";
import { faqs, fetchFaqs } from "./data/cni/faqs";
import { cniJourney, fetchCNIJourney } from "./data/cni/journey";

import {
  news,
  notices,
  newsNotices,
  fetchCNINews,
  fetchCNINotices,
} from "./data/news-notices"; // Updated import

import { videos } from "./data/media";

import {
  sisterOrganizations,
  sisterOrgNews,
  sisterOrgNotices,
  sisterOrgFaqs,
} from "./data/organizations/sister";

import { otherOrganizations } from "./data/organizations/other";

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
  PhotoAlbum,
  Video,
  Photo,
  Staff,
  OrgNews,
  OrgNotice,
  OrgFaq,
  JourneyMilestone,
  OtherOrganization,
} from "./types";

// ── CNI Data ──
export async function getHeroSlides(): Promise<HeroSlide[]> {
  return [];
}

export async function getMessages(): Promise<Message[]> {
  return messages;
}

export async function getMessageById(id: number): Promise<Message | undefined> {
  return messages.find((m) => m.id === id);
}

export async function getMissions(): Promise<Mission[]> {
  return missions;
}

export async function getNotices(): Promise<Notice[]> {
  return fetchCNINotices(); // Updated to fetch from API
}

export async function getFaqs(): Promise<Faq[]> {
  return fetchFaqs();
}

export async function getStats(): Promise<Stat[]> {
  return stats;
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  return teamMembers;
}

export async function getAboutStats(): Promise<AboutStat[]> {
  return aboutStats;
}

export async function getStaff(): Promise<Staff[]> {
  return staff.sort((a, b) => a.order - b.order);
}

export async function getCNIJourney(): Promise<JourneyMilestone[]> {
  return fetchCNIJourney();
}

// ── News & Notices ──
export async function getNews(): Promise<NewsItem[]> {
  return fetchCNINews(); // Updated to fetch from API
}

export async function getNewsNotices(
  category?: NewsNoticeCategory | "All",
): Promise<NewsNoticeItem[]> {
  // Fetch both news and notices from API
  const [newsData, noticesData] = await Promise.all([
    fetchCNINews(),
    fetchCNINotices(),
  ]);

  // Combine them into unified format
  const combined: NewsNoticeItem[] = [
    ...newsData.map((item) => ({ ...item, category: "News" as const })),
    // Add other categories if needed
  ];

  if (!category || category === "All") return combined;
  return combined.filter((item) => item.category === category);
}

export async function getNewsNoticeById(
  idOrSlug: string,
): Promise<NewsNoticeItem | undefined> {
  const allItems = await getNewsNotices();
  return allItems.find(
    (item) => item.id === idOrSlug || item.slug === idOrSlug,
  );
}

// ── Media ──

export async function getVideos(): Promise<Video[]> {
  return videos;
}

// ── Sister Organizations ──
export async function getOrganizations(): Promise<Organization[]> {
  return sisterOrganizations;
}

export async function getOrganizationBySlug(
  slug: string,
): Promise<Organization | undefined> {
  return sisterOrganizations.find((org) => org.slug === slug);
}

export async function getOrganizationById(
  id: number,
): Promise<Organization | undefined> {
  return sisterOrganizations.find((org) => org.id === id);
}

export async function getOrganizationNews(orgId: number): Promise<OrgNews[]> {
  return sisterOrgNews.filter((news) => news.organizationId === orgId);
}

export async function getOrgNewsById(
  orgId: number,
  newsSlug: string,
): Promise<OrgNews | undefined> {
  return sisterOrgNews.find(
    (news) => news.organizationId === orgId && news.slug === newsSlug,
  );
}

export async function getOrganizationNotices(
  orgId: number,
): Promise<OrgNotice[]> {
  return sisterOrgNotices.filter((notice) => notice.organizationId === orgId);
}

export async function getOrgNoticeById(
  orgId: number,
  noticeSlug: string,
): Promise<OrgNotice | undefined> {
  return sisterOrgNotices.find(
    (notice) => notice.organizationId === orgId && notice.slug === noticeSlug,
  );
}

export async function getOrganizationFaqs(orgId: number): Promise<OrgFaq[]> {
  return sisterOrgFaqs.filter((faq) => faq.organizationId === orgId);
}

// ── Other Organizations ──
export async function getOtherOrganizations(): Promise<OtherOrganization[]> {
  return otherOrganizations;
}

export async function getOtherOrganizationBySlug(
  slug: string,
): Promise<OtherOrganization | undefined> {
  return otherOrganizations.find((org) => org.slug === slug);
}

export async function getOtherOrganizationById(
  id: number,
): Promise<OtherOrganization | undefined> {
  return otherOrganizations.find((org) => org.id === id);
}

// // Import from organized data structure
// import { heroSlides } from "./data/cni/hero";
// import { messages } from "./data/cni/messages";
// import { missions } from "./data/cni/missions";
// import { teamMembers, staff } from "./data/cni/team";
// import { stats, aboutStats } from "./data/cni/stats";
// import { faqs } from "./data/cni/faqs";
// import { cniJourney } from "./data/cni/journey";

// import { news, notices, newsNotices } from "./data/news-notices";

// import { photoAlbums, getAlbumPhotos, videos } from "./data/media";

// import {
//   sisterOrganizations,
//   sisterOrgNews,
//   sisterOrgNotices,
//   sisterOrgFaqs,
// } from "./data/organizations/sister";

// import {
//   otherOrganizations,
//   otherOrgNews,
//   otherOrgNotices,
//   otherOrgFaqs,
// } from "./data/organizations/other";

// import type {
//   HeroSlide,
//   Message,
//   Mission,
//   Notice,
//   Organization,
//   NewsItem,
//   Faq,
//   Stat,
//   TeamMember,
//   AboutStat,
//   NewsNoticeItem,
//   NewsNoticeCategory,
//   PhotoAlbum,
//   Video,
//   Photo,
//   Staff,
//   OrgNews,
//   OrgNotice,
//   OrgFaq,
//   JourneyMilestone,
//   OtherOrganization,
// } from "./types";

// const API_BASE = process.env.NEXT_PUBLIC_API_URL ?? "";

// // ── CNI Data ──
// export async function getHeroSlides(): Promise<HeroSlide[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/hero-slides`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return heroSlides;
//     return res.json();
//   }
//   return heroSlides;
// }

// export async function getMessages(): Promise<Message[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/messages`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return messages;
//     return res.json();
//   }
//   return messages;
// }

// export async function getMessageById(id: number): Promise<Message | undefined> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/messages/${id}`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return messages.find((m) => m.id === id);
//     return res.json();
//   }
//   return messages.find((m) => m.id === id);
// }

// export async function getMissions(): Promise<Mission[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/missions`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return missions;
//     return res.json();
//   }
//   return missions;
// }

// export async function getNotices(): Promise<Notice[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/notices`, {
//       next: { revalidate: 300 },
//     });
//     if (!res.ok) return notices;
//     return res.json();
//   }
//   return notices;
// }

// export async function getFaqs(): Promise<Faq[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/faqs`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return faqs;
//     return res.json();
//   }
//   return faqs;
// }

// export async function getStats(): Promise<Stat[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/stats`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return stats;
//     return res.json();
//   }
//   return stats;
// }

// export async function getTeamMembers(): Promise<TeamMember[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/team`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return teamMembers;
//     return res.json();
//   }
//   return teamMembers;
// }

// export async function getAboutStats(): Promise<AboutStat[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/about-stats`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return aboutStats;
//     return res.json();
//   }
//   return aboutStats;
// }

// export async function getStaff(): Promise<Staff[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/staff`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return staff.sort((a, b) => a.order - b.order);
//     return res.json();
//   }
//   return staff.sort((a, b) => a.order - b.order);
// }

// export async function getCNIJourney(): Promise<JourneyMilestone[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/journey`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return cniJourney;
//     return res.json();
//   }
//   return cniJourney;
// }

// // ── News & Notices ──
// export async function getNews(): Promise<NewsItem[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/news`, {
//       next: { revalidate: 300 },
//     });
//     if (!res.ok) return news;
//     return res.json();
//   }
//   return news;
// }

// export async function getNewsNotices(
//   category?: NewsNoticeCategory | "All",
// ): Promise<NewsNoticeItem[]> {
//   if (API_BASE) {
//     const url =
//       category && category !== "All"
//         ? `${API_BASE}/api/news-notices?category=${category}`
//         : `${API_BASE}/api/news-notices`;
//     const res = await fetch(url, { next: { revalidate: 300 } });
//     if (!res.ok) {
//       if (!category || category === "All") return newsNotices;
//       return newsNotices.filter((item) => item.category === category);
//     }
//     return res.json();
//   }
//   if (!category || category === "All") return newsNotices;
//   return newsNotices.filter((item) => item.category === category);
// }

// export async function getNewsNoticeById(
//   idOrSlug: string,
// ): Promise<NewsNoticeItem | undefined> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/news-notices/${idOrSlug}`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) {
//       return newsNotices.find(
//         (item) => item.id === idOrSlug || item.slug === idOrSlug,
//       );
//     }
//     return res.json();
//   }
//   return newsNotices.find(
//     (item) => item.id === idOrSlug || item.slug === idOrSlug,
//   );
// }

// // ── Media ──
// export async function getPhotoAlbums(): Promise<PhotoAlbum[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/albums`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return photoAlbums;
//     return res.json();
//   }
//   return photoAlbums;
// }

// export async function getAlbumBySlug(
//   slug: string,
// ): Promise<PhotoAlbum | undefined> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/albums/${slug}`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return photoAlbums.find((album) => album.slug === slug);
//     return res.json();
//   }
//   return photoAlbums.find((album) => album.slug === slug);
// }

// export async function getPhotosForAlbum(albumId: string): Promise<Photo[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/albums/${albumId}/photos`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return getAlbumPhotos(albumId);
//     return res.json();
//   }
//   return getAlbumPhotos(albumId);
// }

// export async function getVideos(): Promise<Video[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/videos`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return videos;
//     return res.json();
//   }
//   return videos;
// }

// // ── Sister Organizations ──
// export async function getOrganizations(): Promise<Organization[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/organizations/sister`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return sisterOrganizations;
//     return res.json();
//   }
//   return sisterOrganizations;
// }

// export async function getOrganizationBySlug(
//   slug: string,
// ): Promise<Organization | undefined> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/organizations/sister/${slug}`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return sisterOrganizations.find((org) => org.slug === slug);
//     return res.json();
//   }
//   return sisterOrganizations.find((org) => org.slug === slug);
// }

// export async function getOrganizationById(
//   id: number,
// ): Promise<Organization | undefined> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/organizations/${id}`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return sisterOrganizations.find((org) => org.id === id);
//     return res.json();
//   }
//   return sisterOrganizations.find((org) => org.id === id);
// }

// export async function getOrganizationNews(orgId: number): Promise<OrgNews[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/organizations/${orgId}/news`, {
//       next: { revalidate: 300 },
//     });
//     if (!res.ok)
//       return sisterOrgNews.filter((news) => news.organizationId === orgId);
//     return res.json();
//   }
//   return sisterOrgNews.filter((news) => news.organizationId === orgId);
// }

// export async function getOrgNewsById(
//   orgId: number,
//   newsSlug: string,
// ): Promise<OrgNews | undefined> {
//   if (API_BASE) {
//     const res = await fetch(
//       `${API_BASE}/api/organizations/${orgId}/news/${newsSlug}`,
//       { next: { revalidate: 3600 } },
//     );
//     if (!res.ok) {
//       return sisterOrgNews.find(
//         (news) => news.organizationId === orgId && news.slug === newsSlug,
//       );
//     }
//     return res.json();
//   }
//   return sisterOrgNews.find(
//     (news) => news.organizationId === orgId && news.slug === newsSlug,
//   );
// }

// export async function getOrganizationNotices(
//   orgId: number,
// ): Promise<OrgNotice[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/organizations/${orgId}/notices`, {
//       next: { revalidate: 300 },
//     });
//     if (!res.ok) {
//       return sisterOrgNotices.filter(
//         (notice) => notice.organizationId === orgId,
//       );
//     }
//     return res.json();
//   }
//   return sisterOrgNotices.filter((notice) => notice.organizationId === orgId);
// }

// export async function getOrgNoticeById(
//   orgId: number,
//   noticeSlug: string,
// ): Promise<OrgNotice | undefined> {
//   if (API_BASE) {
//     const res = await fetch(
//       `${API_BASE}/api/organizations/${orgId}/notices/${noticeSlug}`,
//       { next: { revalidate: 3600 } },
//     );
//     if (!res.ok) {
//       return sisterOrgNotices.find(
//         (notice) =>
//           notice.organizationId === orgId && notice.slug === noticeSlug,
//       );
//     }
//     return res.json();
//   }
//   return sisterOrgNotices.find(
//     (notice) => notice.organizationId === orgId && notice.slug === noticeSlug,
//   );
// }

// export async function getOrganizationFaqs(orgId: number): Promise<OrgFaq[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/organizations/${orgId}/faqs`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok)
//       return sisterOrgFaqs.filter((faq) => faq.organizationId === orgId);
//     return res.json();
//   }
//   return sisterOrgFaqs.filter((faq) => faq.organizationId === orgId);
// }

// // ── Other Organizations ──
// export async function getOtherOrganizations(): Promise<OtherOrganization[]> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/organizations/other`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return otherOrganizations;
//     return res.json();
//   }
//   return otherOrganizations;
// }

// export async function getOtherOrganizationBySlug(
//   slug: string,
// ): Promise<OtherOrganization | undefined> {
//   if (API_BASE) {
//     const res = await fetch(`${API_BASE}/api/organizations/other/${slug}`, {
//       next: { revalidate: 3600 },
//     });
//     if (!res.ok) return otherOrganizations.find((org) => org.slug === slug);
//     return res.json();
//   }
//   return otherOrganizations.find((org) => org.slug === slug);
// }

// export async function getOtherOrgNews(orgId: number): Promise<OrgNews[]> {
//   if (API_BASE) {
//     const res = await fetch(
//       `${API_BASE}/api/organizations/other/${orgId}/news`,
//       {
//         next: { revalidate: 300 },
//       },
//     );
//     if (!res.ok)
//       return otherOrgNews.filter((news) => news.organizationId === orgId);
//     return res.json();
//   }
//   return otherOrgNews.filter((news) => news.organizationId === orgId);
// }

// export async function getOtherOrgNotices(orgId: number): Promise<OrgNotice[]> {
//   if (API_BASE) {
//     const res = await fetch(
//       `${API_BASE}/api/organizations/other/${orgId}/notices`,
//       { next: { revalidate: 300 } },
//     );
//     if (!res.ok) {
//       return otherOrgNotices.filter(
//         (notice) => notice.organizationId === orgId,
//       );
//     }
//     return res.json();
//   }
//   return otherOrgNotices.filter((notice) => notice.organizationId === orgId);
// }

// export async function getOtherOrgFaqs(orgId: number): Promise<OrgFaq[]> {
//   if (API_BASE) {
//     const res = await fetch(
//       `${API_BASE}/api/organizations/other/${orgId}/faqs`,
//       {
//         next: { revalidate: 3600 },
//       },
//     );
//     if (!res.ok)
//       return otherOrgFaqs.filter((faq) => faq.organizationId === orgId);
//     return res.json();
//   }
//   return otherOrgFaqs.filter((faq) => faq.organizationId === orgId);
// }
