import type { Metadata } from "next";
import PageHero from "@/components/site/PageHero";
import UmrahPackages from "@/components/site/UmrahPackages";

export const metadata: Metadata = {
  title: "Umrah Packages",
  description:
    "Ramadan Umrah 2027 group packages from Karachi: last Ashra and Eid in Madinah, with flights, visa, hotels, transport and ziyarat.",
};

export default function UmrahPackagesPage() {
  return (
    <>
      <PageHero
        title="Umrah Packages"
        eyebrow="All-inclusive packages"
        parent={{ label: "Services", href: "/services" }}
        subtitle="Ramadan 2027 group packages: the last Ashra and Eid in Madinah, with flights, visa, hotels, transport and ziyarat in one price."
      />
      <UmrahPackages />
    </>
  );
}
