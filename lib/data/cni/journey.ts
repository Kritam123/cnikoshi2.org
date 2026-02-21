import type { JourneyMilestone } from "@/lib/types";
import api from "@/lib/axios";

// API Response type
interface Journey {
  start_date: string;
  End_date: string | null;
  title: string;
  description: string;
  image: string | null;
}

interface JourneyApiResponse {
  data: Journey[];
  total: number;
  per_page: number;
  current_page: number;
  last_page: number;
  start: number;
  offset: number;
  count: number;
}

// Static fallback data
const fallbackJourneyData: JourneyMilestone[] = [
  {
    date: "02 Feb 2010",
    title: "Company Founded",
    description: "The organization was officially founded.",
    images: [
      "https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?w=600&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
    ],
  },
  {
    date: "02 Feb 2022",
    title: "First Major Project",
    description: "Successfully completed the first major project.",
    images: [
      "https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?w=600&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
    ],
  },
  {
    date: "02 Feb 2023",
    title: "Team Expansion",
    description: "Expanded the core team and departments.",
    images: [
      "https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?w=600&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
    ],
  },
  {
    date: "02 Feb 2024",
    title: "Regional Office Opened",
    description: "Opened a new regional office.",
    images: [
      "https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?w=600&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
    ],
  },
  {
    date: "02 Feb 2025",
    title: "International Expansion",
    description: "Expanded operations to international markets.",
    images: [
      "https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?w=600&q=80",
      "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
    ],
  },
];

/**
 * Transform API Journey data to Timeline format
 */
function transformJourneyToTimeline(journeys: Journey[]): JourneyMilestone[] {
  return journeys.map((journey) => ({
    date: journey.start_date,
    title: journey.title,
    description: journey.description,
    // If there's an image from API, use it; otherwise use default placeholder images
    images: journey.image
      ? [journey.image]
      : [
          "https://images.unsplash.com/photo-1479142506502-19b3a3b7ff33?w=600&q=80",
          "https://images.unsplash.com/photo-1511578314322-379afb476865?w=600&q=80",
        ],
  }));
}

/**
 * Fetch CNI Journey data from API (organization_id = 1)
 * Falls back to static data if API fails
 */
export async function fetchCNIJourney(): Promise<JourneyMilestone[]> {
  try {
    const response = await api.get<JourneyApiResponse>("/journeys/1");
    return transformJourneyToTimeline(response.data.data);
  } catch (error) {
    console.error(
      "Failed to fetch journey from API, using fallback data:",
      error,
    );
    return fallbackJourneyData;
  }
}

/**
 * Get journeys for any organization (if needed in the future)
 */
export async function fetchJourneyByOrgId(
  organizationId: number,
): Promise<JourneyMilestone[]> {
  try {
    const response = await api.get<JourneyApiResponse>(
      `/journeys/${organizationId}`,
    );
    return transformJourneyToTimeline(response.data.data);
  } catch (error) {
    console.error(`Failed to fetch journey for org ${organizationId}:`, error);
    return [];
  }
}

// Export static data for backward compatibility
export const cniJourney = fallbackJourneyData;
