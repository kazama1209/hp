'use client';

import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import {
  Container,
  Stack,
  Text,
} from '@mantine/core';
import { motion } from 'framer-motion';
import ParticlesBackground from '../components/ui/ParticlesBackground';
import PageTitle from '../components/ui/PageTitle';
import ContactBanner from '../components/ui/ContactBanner';
import PostsSection from '../components/news/PostsSection';
import { fetchPosts } from '@/app/apis/post';
import { Post } from '@/app/shared/types/post';

const MotionDiv = motion.div;
const POSTS_PER_PAGE = 6;

function NewsPageClient() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const page = Number(searchParams.get('page')) || 1;

  const [posts, setPosts] = useState<Post[]>([]);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadPosts = async () => {
      setLoading(true);
      const data = await fetchPosts(page, POSTS_PER_PAGE);
      setPosts(data.contents);
      setTotalCount(data.totalCount);
      setLoading(false);
    };

    loadPosts();
  }, [page]);

  const handlePageChange = (newPage: number) => {
    router.push(`?page=${newPage}`);
  };

  return (
    <>
      <ParticlesBackground />
      <Container pos="relative" size="sm" py="xl">
        <Stack gap="xs" align="center">
          <PageTitle title="News" subtitle="ニュース" />
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <Text c="dimmed" ta="center" maw={480}>
              進化するDot.Aの最新の「今」を、あなたへ。
            </Text>
          </MotionDiv>
        </Stack>
      </Container>
      <PostsSection
        loading={loading}
        posts={posts}
        totalCount={totalCount}
        page={page}
        onPageChange={handlePageChange}
      />
      <ContactBanner />
    </>
  );
}

export default function NewsPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <NewsPageClient />
    </Suspense>
  );
}
