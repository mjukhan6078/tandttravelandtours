import HomeHero from "@/components/site/HomeHero";
import { HomeStays, HomeTransport, HomeZiaraat } from "@/components/site/HomeShowcase";
import HomeTestimonials from "@/components/site/HomeTestimonials";
import HomeUmrahPackages from "@/components/site/HomeUmrahPackages";
import HomeWhatsApp from "@/components/site/HomeWhatsApp";
import VideoReviews from "@/components/site/VideoReviews";

/** Section order follows the reference site: search hero, stays, experiences, cars, Umrah packages, then the app promo. */
export default function HomePage() {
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
