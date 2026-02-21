import type { NewsNoticeItem } from "@/lib/types";

// Combined news and notices for the merged page
export const newsNotices: NewsNoticeItem[] = [
  // News items
  {
    id: "1",
    title: "CNI Koshi Province Hosts Regional Industrial Summit 2025",
    summary:
      "Over 500 industry leaders gathered for the annual summit focusing on sustainable industrial development and cross-border trade opportunities in Koshi Province.",
    image:
      "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=600&q=80",
    date: "February 25, 2025",
    category: "News",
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
    category: "News",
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
    category: "News",
    slug: "digital-transformation-workshop-smes",
  },

  // Notice items
  {
    id: "4",
    title: "Annual General Meeting scheduled for March 15, 2025",
    summary:
      "All members are cordially invited to attend the Annual General Meeting. Agenda includes financial reports, committee elections, and strategic planning for 2025-26.",
    image:
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
    date: "February 28, 2025",
    category: "Notice",
    isNew: true,
    slug: "annual-general-meeting-2025",
  },
  {
    id: "5",
    title: "Call for nominations: Executive Committee Members 2025-2027",
    summary:
      "Nominations are now open for the upcoming Executive Committee elections. Interested members can submit their applications by March 10, 2025.",
    image:
      "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?w=600&q=80",
    date: "February 20, 2025",
    category: "Notice",
    isNew: true,
    slug: "executive-committee-nominations",
  },
  {
    id: "6",
    title: "Industrial Exhibition & Trade Fair — Registration Now Open",
    summary:
      "The annual Industrial Exhibition will be held from April 5-8, 2025. Early bird registration available until March 5th with special discount rates.",
    image:
      "https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600&q=80",
    date: "February 15, 2025",
    category: "Notice",
    slug: "industrial-exhibition-trade-fair-2025",
  },
];
