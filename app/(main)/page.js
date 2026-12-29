import HeroSlider from "@/components/home/HeroSlider";
import TopFunded from "@/components/home/TopFunded";
import HowItWorks from "@/components/home/HowItWorks";
import CategoryGrid from "@/components/home/CategoryGrid";
import ImpactNumbers from "@/components/home/ImpactNumbers";
import Testimonials from "@/components/home/Testimonials";
import CreatorCta from "@/components/home/CreatorCta";

export default function HomePage() {
  return (
    <>
      <HeroSlider />
      <TopFunded />
      <HowItWorks />
      <CategoryGrid />
      <ImpactNumbers />
      <Testimonials />
      <CreatorCta />
    </>
  );
}
