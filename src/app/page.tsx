import HeroSection from './components/home/HeroSection';
import CompanySection from './components/home/CompanySection';
import BusinessSection from './components/home/BusinessSection';
import NewsSection from './components/home/NewsSection';
import JobHuntingSection from './components/home/JobHuntingSection';
import ContactBanner from './components/ui/ContactBanner';
import { fetchPosts } from '@/app/apis/post';
import { Post } from '@/app/shared/types/post';

const page = 1
const POSTS_PER_PAGE = 3;

export default async function Home() {
  const response = await fetchPosts(page, POSTS_PER_PAGE);
  const posts = response.contents as Post[];
  console.log('Fetched posts:', posts);

  return (
    <main>
      <HeroSection />
      <CompanySection />
      <BusinessSection />
      <NewsSection posts={posts} />
      <JobHuntingSection />
      <ContactBanner />
    </main>
  );
}
