import type { Metadata } from "next";
import PageHero from "@/components/shared/PageHero";
import { Firms, Leaders, Story, Timeline, Upcoming } from "@/components/shared/AboutSections";

export const metadata: Metadata = {
  title: "About - Gold Gums",
  description:
    "Founded in 1999, Gold Gums is Central India's premier manufacturer of industrial adhesives, based in Sagar, Madhya Pradesh.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        index="C"
        eyebrow="About Gold Gums"
        title="Welcome to Gold Gums, Sagar's adhesive house."
        italic={["adhesive"]}
        description="Founded in 1999, Gold Gums has established itself as Central India's premier manufacturer of industrial adhesives. Our mission: innovative, reliable bonding solutions, backed by quality and commitment to our customers."
        image="/images/process-plant.jpg"
        crumbs={[{ href: "/about", label: "About" }]}
      />
      <Story />
      <Timeline />
      <Leaders />
      <Firms />
      <Upcoming />
    </>
  );
}
