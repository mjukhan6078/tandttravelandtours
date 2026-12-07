import type { Metadata } from "next";
import PageHero from "@/components/site/PageHero";
import VisaBrowser from "@/components/site/VisaBrowser";

export const metadata: Metadata = {
  title: "Visa Assistance",
  description:
    "Umrah visas processed in 24 hours, and visit, tourist and business visas for other countries, with T&T Travel and Tours handling the application.",
};

export default function VisaPage() {
  return (
    <>
      <PageHero
        title="Visa Assistance"
        eyebrow="Umrah & international"
        parent={{ label: "Services", href: "/services" }}
        subtitle="Umrah visas in 24 hours, and visas for other countries. Check your documents and we handle the application."
      />
      <VisaBrowser />
    </>
  );
}
