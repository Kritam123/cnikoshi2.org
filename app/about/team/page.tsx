import { PageHero } from "@/components/layout/PageHero";
import { getStaff } from "@/lib/api";
import { TeamContent } from "../_components/TeamContent";

export const metadata = {
  title: "Our Team | CNI Koshi Province",
  description: "Meet the dedicated team behind CNI Koshi Province.",
};

export default async function TeamPage() {
  const staff = await getStaff();

  return (
    <>
      <PageHero
        eyebrow="Our Team"
        title="Staff"
        description="Meet the dedicated professionals working to support industrial growth in Koshi Province."
        breadcrumbs={[{ label: "About", href: "/about" }, { label: "Team" }]}
      />
      <TeamContent staff={staff} />
    </>
  );
}
