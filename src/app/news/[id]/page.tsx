import { notFound } from 'next/navigation';
import Image from 'next/image';
import {
  Box,
  Title,
  Text,
  TypographyStylesProvider,
  Card,
} from '@mantine/core';
import { fetchPost } from '@/app/apis/post';
import ParticlesBackground from '@/app/components/ui/ParticlesBackground';
import BackLink from '@/app/components/ui/BackLink';
import ContactBanner from '../../components/ui/ContactBanner';

export const dynamic = 'force-dynamic';

type PostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function PostPage({ params }: PostPageProps) {
  const { id } = await params;
  const post = await fetchPost(id);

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
          <Box mt="3rem" ta="center">
            <BackLink label="一覧に戻る" />
          </Box>
        </Card>
      </Box>
      <ContactBanner />
    </>
  );
}
