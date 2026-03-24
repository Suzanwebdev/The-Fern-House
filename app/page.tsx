import type { Metadata } from "next";
import { Hero } from "@/components/Hero/Hero";
import { HomeAbout } from "@/components/HomeAbout/HomeAbout";
import { HomeServices } from "@/components/HomeServices/HomeServices";
import { StatsStrip } from "@/components/StatsStrip/StatsStrip";

export const metadata: Metadata = {
  title: "Home",
  description:
    "Discover The Fern House: pregnancy advocacy, material support, family stabilization, and residential care for children in Greater Accra, Ghana.",
  openGraph: {
    title: "The Fern House | Home",
    description:
      "Care that meets families where life feels heavy—programs, community, and a steady presence.",
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <HomeServices />
      <HomeAbout />
      <StatsStrip />
    </>
  );
}
