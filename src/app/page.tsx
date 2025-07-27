import { HeroSection } from '@/components/sections/hero-section';
import { FeaturedCollections } from '@/components/sections/featured-collections';
import { ProductCarousel } from '@/components/sections/product-carousel';
import { WhySoleRush } from '@/components/sections/why-solerush';
import { Testimonials } from '@/components/sections/testimonials';
import { LimitedDrop } from '@/components/sections/limited-drop';
import { InstagramGallery } from '@/components/sections/instagram-gallery';
import { NewsletterSignup } from '@/components/sections/newsletter-signup';

export default function Home() {
  return (
    <>
      <HeroSection />
      <FeaturedCollections />
      <ProductCarousel />
      <WhySoleRush />
      <LimitedDrop />
      <Testimonials />
      <InstagramGallery />
      <NewsletterSignup />
    </>
  );
}
