'use client';

import {
  Box,
  Loader,
  Grid,
  Stack,
  Title,
  Text,
  Card,
  Tooltip,
  Pagination,
} from '@mantine/core';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Post } from '@/app/shared/types/post';

const MotionDiv = motion.div;
const POSTS_PER_PAGE = 6;

type Props = {
  loading: boolean;
  posts: Post[];
  totalCount: number;
  page: number;
  onPageChange: (page: number) => void;
};

export default function PostsSection({ loading, posts, totalCount, page, onPageChange }: Props) {
  return (
    <Box
      component="section"
      pos="relative"
      px={{ base: 'xl', sm: '4rem', md: '7rem' }}
      pb="3rem"
      ta="center"
      style={{ minHeight: '65vh' }}
    >
      {loading ? (
        <Box
          h="100%"
          display="flex"
          style={{ justifyContent: 'center', alignItems: 'center', height: '100%' }}
        >
          <Loader size="xl" style={{ color: '#228be6' }} />
        </Box>
      ) : (
        <>
          <Grid gutter="xl" mb="lg">
            {posts.map((post, index) => (
              <Grid.Col 
                key={post.id} 
                span={{ base: 12, sm: 6, md: 4 }}
              >
                <MotionDiv
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <Card
                    withBorder
                    shadow="sm"
                    radius="md"
                    p={0}
                    h="100%"
                    style={{ transition: 'transform 0.3s ease' }}
                    className="hover:shadow-md hover:scale-[1.02]"
                    component="a"
                    href={`/news/${post.id}`}
                  >
                    <Card.Section>
                      <Box pos="relative" h={250}>
                        <Image
                          src={post.thumbnailImage.url}
                          alt={post.title}
                          fill
                          className="object-cover"
                        />
                      </Box>
                    </Card.Section>
                    <Stack justify="space-between" h="100%" p="md">
                      <Tooltip label={post.title}>
                        <Title order={4} fz="md" fw={600} lineClamp={1}>
                          {post.title}
                        </Title>
                      </Tooltip>
                      <Text fz="xs" c="gray.6">
                        {new Date(post.publishedAt).toLocaleDateString('ja-JP')}
                      </Text>
                    </Stack>
                  </Card>
                </MotionDiv>
              </Grid.Col>
            ))}
          </Grid>

          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Pagination
              total={Math.ceil(totalCount / POSTS_PER_PAGE)}
              value={page}
              onChange={onPageChange}
              withControls
              size="sm"
              radius="md"
              className="mt-4 flex justify-end"
            />
          </MotionDiv>
        </>
      )}
    </Box>
  );
}
