export const dynamic = "force-dynamic";
import { notFound } from "next/navigation";
import { PageHero } from "@/components/layout/PageHero";
import { getNewsNotices, getNewsNoticeById } from "@/lib/api";
import { NoticeDetailContent } from "./_components/NoticeDetailContent";

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const items = await getNewsNotices();
  const notices = items.filter((item) => item.category === "Notice");
  return notices.map((item) => ({ slug: item.slug ?? item.id }));
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params;
  const item = await getNewsNoticeById(slug);
  if (!item || item.category !== "Notice") return {};
  return {
    title: `${item.title} | CNI Koshi Province`,
    description: item.summary,
  };
}

export default async function NoticeDetailPage({ params }: Props) {
  const { slug } = await params;
  const item = await getNewsNoticeById(slug);

  if (!item || item.category !== "Notice") notFound();

  const allItems = await getNewsNotices();
  const recentNotices = allItems.filter((i) => i.category === "Notice");

  return (
    <>
      <PageHero
        eyebrow="Notice"
        title={item.title}
        description={item.date}
        breadcrumbs={[
          { label: "News & Notices", href: "/news-notices" },
          { label: "Notice" },
        ]}
      />
      <NoticeDetailContent item={item} recentItems={recentNotices} />
    </>
  );
}
