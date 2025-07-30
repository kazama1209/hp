// app/news/[id]/page.tsx
import { notFound } from 'next/navigation';
import Image from 'next/image';
import {
  Box,
  Title,
  Text,
  TypographyStylesProvider,
  Card,
} from '@mantine/core';
import { fetchPost, fetchPosts } from '@/app/apis/post';
import ParticlesBackground from '@/app/components/ui/ParticlesBackground';


export async function generateStaticParams() {
  const data = await fetchPosts(1, 100);
  return data.contents.map((post) => ({
    id: post.id,
  }));
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default async function PostPage({ params }: any) {
  const post = await fetchPost(params.id);

  if (!post) {
    notFound();
  }

  return (
    <>
      <ParticlesBackground />
      <Box pos="relative" p="lg" mb="xl" maw={800} mx="auto">
        <Card withBorder shadow="sm" radius="md" p="xl">
          <Title order={1} mb="sm">{post.title}</Title>
          <Text size="sm" c="gray.6" mb="lg">
            {new Date(post.publishedAt).toLocaleDateString('ja-JP')}
          </Text>
          <Box mb="lg" style={{ position: 'relative', height: 400 }}>
            <Image
              src={post.thumbnailImage.url}
              alt={post.title}
              fill
              className="object-cover rounded"
            />
          </Box>
          <TypographyStylesProvider>
            <Box dangerouslySetInnerHTML={{ __html: post.content }} />
          </TypographyStylesProvider>
        </Card>
      </Box>
    </>
  );
}
