export const dynamic = "force-dynamic";
import { PageHero } from "@/components/layout/PageHero";
import {
  getMissions,
  getTeamMembers,
  getAboutStats,
  getAboutHero,
  getCNIJourneyData, // Updated import
} from "@/lib/api";

import { AboutContent } from "./_components/AboutContent";

export const metadata = {
  title: "About Us | CNI Koshi Province",
  description:
    "Learn about the Confederation of Nepalese Industries, Koshi Province — our mission, history, team, and impact.",
};

export default async function AboutPage() {
  const [aboutHero, missions, team, stats, journey] = await Promise.all([
    getAboutHero(),
    getMissions(1),
    getTeamMembers(),
    getAboutStats(),
    getCNIJourneyData(),
  ]);

  return (
    <>
      <PageHero
        eyebrow="Who We Are"
        title={aboutHero.data[0].title}
        description={aboutHero.data[0].content}
        breadcrumbs={[{ label: "About" }]}
      />
      <AboutContent
        missions={missions}
        team={team}
        stats={stats}
        journey={journey}
      />
    </>
  );
}
