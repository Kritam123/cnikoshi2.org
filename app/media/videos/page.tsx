export const dynamic = "force-dynamic";
import { PageHero } from "@/components/layout/PageHero";
import { VideoGalleryContent } from "./_components/VideoGalleryContent";
import { getVideos } from "@/lib/api";

export const metadata = {
  title: "Video Gallery | CNI Koshi Province",
  description:
    "Watch videos from CNI Koshi Province events, workshops, and interviews.",
};

export default async function VideoGalleryPage() {
  const videos = await getVideos();

  return (
    <>
      <PageHero
        eyebrow="Media Center"
        title="Video Gallery"
        description="Event highlights, interviews, and video resources"
        breadcrumbs={[{ label: "Media", href: "/media" }, { label: "Videos" }]}
      />
      <VideoGalleryContent videos={videos} />
    </>
  );
}
