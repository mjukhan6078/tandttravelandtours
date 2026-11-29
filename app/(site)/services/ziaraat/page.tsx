import type { Metadata } from "next";
import PageHero from "@/components/site/PageHero";
import ZiaraatBrowser from "@/components/site/ZiaraatBrowser";

export const metadata: Metadata = {
  title: "Ziaraat Tours",
  description:
    "Guided ziaraat tours of the sacred sites of Makkah and Madinah, plus Taif and Badr day trips, arranged by T&T Travel and Tours.",
};

export default function ZiaraatPage() {
  return (
    <>
      <PageHero
        title="Ziaraat Tours"
        eyebrow="Guided tours"
        parent={{ label: "Services", href: "/services" }}
        subtitle="Visit the holy sites of Makkah and Madinah with a guide who knows their history. Each tour lists every stop, and you can book for your whole group."
      />
      <ZiaraatBrowser />
    </>
  );
}
