import type { Metadata } from "next";
import { ProcessSteps } from "@/components/site/HomeAbout";
import PackageFlyers from "@/components/site/PackageFlyers";
import PageHero from "@/components/site/PageHero";
import ServiceCards from "@/components/site/ServiceCards";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Umrah packages, tickets, visa, hotels, ziaraat, and transport from T&T Travel and Tours.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        title="Services"
        eyebrow="What we offer"
        subtitle="Book one service, or let us arrange your whole pilgrimage or holiday."
      />
      <ServiceCards withHeading={false} />
      <PackageFlyers />
      <ProcessSteps />
    </>
  );
}
