import { PageHero } from "@/components/layout/PageHero";

import { getNewsNotices } from "@/lib/api";
import { NewsNoticesContent } from "./_components/NewsNoticesContent";
import { Suspense } from "react";

export const metadata = {
  title: "News & Notices | CNI Koshi Province",
  description: "Latest news and official notices from CNI Koshi Province.",
};

export default async function NewsNoticesPage() {
  const items = await getNewsNotices();

  return (
    <>
      {/* <span
        className="inline-block mb-4 text-3xl text-primary iconify"
        data-icon={"mdi:email"}
      ></span>
      hello */}
      <PageHero
        eyebrow="Stay Informed"
        title="News & Notices"
        description="Latest news and official notices from CNI Koshi Province."
        breadcrumbs={[{ label: "News & Notices" }]}
      />
      <Suspense
        fallback={
          <>
            <div className="flex items-center justify-center h-64">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            </div>
          </>
        }
      >
        <NewsNoticesContent items={items} />
      </Suspense>
    </>
  );
}
