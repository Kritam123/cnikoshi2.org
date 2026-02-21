export const dynamic = "force-dynamic";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { getNewsNotices, getNewsNoticeById } from "@/lib/api";
import { NewsDetailContent } from "./_components/NewsDetailContent";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const items = await getNewsNotices();
  const newsItems = items.filter((item) => item.category === "News");
  return newsItems.map((item) => ({ slug: item.slug ?? item.id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = await getNewsNoticeById(slug);
  if (!item || item.category !== "News") return {};
  return {
    title: `${item.title} | CNI Koshi Province`,
    description: item.summary,
  };
}

export default async function NewsDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = await getNewsNoticeById(slug);

  if (!item || item.category !== "News") notFound();

  const allItems = await getNewsNotices();
  const recentNews = allItems.filter((i) => i.category === "News");

  return (
    <>
      <PageHero
        eyebrow="News"
        title={item.title}
        description={item.date}
        breadcrumbs={[
          { label: "News & Notices", href: "/news-notices" },
          { label: "News" },
        ]}
      />
      <NewsDetailContent item={item} recentItems={recentNews} />
    </>
  );
}
