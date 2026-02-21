import { PageHero } from "@/components/layout/PageHero";
import { getBlogs } from "@/lib/api";
import { BlogsContent } from "./_components/BlogsContent";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Blogs | CNI Koshi Province",
  description: "Read the latest blogs and insights from CNI Koshi Province.",
};

export default async function BlogsPage() {
  const blogs = await getBlogs();

  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Our Blogs"
        description="Read the latest blogs, articles, and insights from CNI Koshi Province."
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Blogs" }]}
      />
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        }
      >
        <BlogsContent items={blogs} />
      </Suspense>
    </>
  );
}
