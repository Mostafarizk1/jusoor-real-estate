import Hero from '@/components/sections/Hero';
import StatsBar from '@/components/sections/StatsBar';
import WhyUs from '@/components/sections/WhyUs';
import FeaturedProjects from '@/components/sections/FeaturedProjects';
import CTABanner from '@/components/sections/CTABanner';

export default function Home() {
  return (
    <>
      <Hero />
      <StatsBar />
      <WhyUs />
      <FeaturedProjects />
      <CTABanner />
    </>
  );
}
