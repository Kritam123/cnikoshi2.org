import { HeroCarousel } from "@/components/sections/HeroCarousel";
import { StatsBar } from "@/components/sections/StatsBar";
import { MessageSection } from "@/components/sections/MessageSection";
import { MissionSection } from "@/components/sections/MissionSection";
import { NoticesSection } from "@/components/sections/NoticesSection";
import { OrganizationsSection } from "@/components/sections/OrganizationsSection";
import { NewsSection } from "@/components/sections/NewsSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { getFaqs, getHeroSlides, getHomeMission, getMessages, getMissions, getNews, getNotices, getOrganizations, getStats } from "@/lib/api";
export default async  function HomePage() {
  const [
    slides,
    stats,
    messages,
    mission,
    notices,
    organizations,
    news,
    faqs
  ] = await Promise.all([
        getHeroSlides(),
        getStats(),
        getMessages(),
        getHomeMission(),
        getNotices(),
        getOrganizations(),
        getNews(),
        getFaqs(),
  ])

  return (
    <main>
      <HeroCarousel heroSlides={slides}/>
      <StatsBar stats={stats}/>
      <MessageSection  messages={messages}/>
      <MissionSection  homeMissions={mission}/>
      <NoticesSection  notices={notices}/>
      <OrganizationsSection  organizations={organizations} />
      <NewsSection  news={news} />
      <FaqSection  faqs={faqs} />
    </main>
  );
}
