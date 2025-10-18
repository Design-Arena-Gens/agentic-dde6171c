import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { CategorySection } from '@/components/CategorySection';
import { ProductShowcase } from '@/components/ProductShowcase';
import { Testimonials } from '@/components/Testimonials';
import { TrustSignals } from '@/components/TrustSignals';
import { SocialFeed } from '@/components/SocialFeed';
import { BlogSection } from '@/components/BlogSection';
import { ContactSection } from '@/components/ContactSection';
import { DeliveryMap } from '@/components/DeliveryMap';
import { Footer } from '@/components/Footer';

export default function Page() {
  return (
    <div className="bg-accent text-dark">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-primary"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <CategorySection />
        <TrustSignals />
        <ProductShowcase />
        <Testimonials />
        <SocialFeed />
        <BlogSection />
        <DeliveryMap />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
