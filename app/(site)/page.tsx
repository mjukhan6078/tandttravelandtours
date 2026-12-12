import HomeHero from "@/components/site/HomeHero";
import { HomeStays, HomeTransport, HomeZiaraat } from "@/components/site/HomeShowcase";
import HomeTestimonials from "@/components/site/HomeTestimonials";
import HomeUmrahPackages from "@/components/site/HomeUmrahPackages";
import HomeWhatsApp from "@/components/site/HomeWhatsApp";
import { syncCatalog } from "@/lib/portal/catalog-store";
import VideoReviews from "@/components/site/VideoReviews";

/** Section order follows the reference site: search hero, stays, experiences, cars, Umrah packages, then the app promo. */
export default async function HomePage() {
  // The layout does this too, but it isn't re-run when a visitor navigates here from another page.
  await syncCatalog();
  return (
    <>
      <HomeHero />
      <HomeStays />
      <HomeZiaraat />
      <HomeTransport />
      <HomeUmrahPackages />
      <HomeTestimonials />
      <VideoReviews />
      <HomeWhatsApp />
    </>
  );
}
