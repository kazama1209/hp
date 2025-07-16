import HeroSection from './components/home/HeroSection';
import CompanySection from './components/home/CompanySection';
import BusinessSection from './components/home/BusinessSection';
import NewsSection from './components/home/NewsSection';
import JobHuntingSection from './components/home/JobHuntingSection';
import ContactBanner from './components/ui/ContactBanner';

export default function Home() {
  return (
    <main>
      <HeroSection />
      <CompanySection />
      <BusinessSection />
      <NewsSection />
      <JobHuntingSection />
      <ContactBanner />
    </main>
  );
}
