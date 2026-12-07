import FaqSection from "@/components/site/FaqSection";
import HomeAbout, { ProcessSteps } from "@/components/site/HomeAbout";
import HomeHero from "@/components/site/HomeHero";
import HomeTestimonials from "@/components/site/HomeTestimonials";
import VideoReviews from "@/components/site/VideoReviews";
import JourneyGrid from "@/components/site/JourneyGrid";
import PackageFlyers from "@/components/site/PackageFlyers";

export default function HomePage() {
  return (
    <>
      <HomeHero />
      <JourneyGrid />
      <PackageFlyers />
      <HomeAbout />
      <ProcessSteps />
      <HomeTestimonials />
      <VideoReviews />
      <FaqSection limit={4} showViewAll />
    </>
  );
}
