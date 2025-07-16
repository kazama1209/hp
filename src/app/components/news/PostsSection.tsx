import Image from 'next/image';
import { useState } from 'react';
import { Box, Grid, Stack, Title, Text, Card, Tooltip, Pagination } from '@mantine/core';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

const posts = [
  {
    id: 1,
    title: '事業拡大に伴い、東京オフィスを移転',
    date: '2025.01.08',
    image: '/images/news/post1.jpg',
  },
  {
    id: 2,
    title: '事務所移転・代表番号変更のお知らせ',
    date: '2024.12.05',
    image: '/images/news/post2.jpg',
  },
  {
    id: 3,
    title: '新卒人材紹介イベント新規ご契約キャンペーン実施！新しい契約プランの詳細も公開',
    date: '2024.07.02',
    image: '/images/news/post3.jpg',
  },
];

export default function PostsSection() {
  const [page, setPage] = useState(1);
  const postsPerPage = 3;

  const paginatedPosts = posts.slice(
    (page - 1) * postsPerPage,
    page * postsPerPage
  );

  return (
    <Box component="section" pos="relative" px="7rem" pb="3rem" ta="center">
      <Grid gutter="xl" mb="lg" display={{ base: 'none', md: 'flex' }}>
        {paginatedPosts.map((post, index) => (
          <Grid.Col span={4} key={post.id}>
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
              >
                <Card.Section>
                  <Box pos="relative" h={250}>
                    <Image
                      src={post.image}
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
                    {post.date}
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
          total={Math.ceil(posts.length / postsPerPage)}
          value={page}
          onChange={setPage}
          withControls
          size="sm"
          radius="md"
          className="mt-4 flex justify-end"
        />
      </MotionDiv>
    </Box>
  );
}
