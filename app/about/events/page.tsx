import { PageHero } from "@/components/layout/PageHero";
import { getEvents } from "@/lib/api";
import { EventsContent } from "./_components/EventsContent";
import { Suspense } from "react";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Events | CNI Koshi Province",
  description: "Discover upcoming and past events from CNI Koshi Province.",
};

export default async function EventsPage() {
  const events = await getEvents();

  return (
    <>
      <PageHero
        eyebrow="What's Happening"
        title="Our Events"
        description="Discover upcoming and past events organized by CNI Koshi Province."
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Events" }]}
      />
      <Suspense
        fallback={
          <div className="flex items-center justify-center h-64">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
          </div>
        }
      >
        <EventsContent items={events} />
      </Suspense>
    </>
  );
}
