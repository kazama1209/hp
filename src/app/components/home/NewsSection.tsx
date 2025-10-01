'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  Box,
  Grid,
  Stack,
  Text,
  Title,
  Card,
  useMantineTheme,
} from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { IoIosArrowForward } from 'react-icons/io';
import { Carousel } from '@mantine/carousel';
import { motion } from 'framer-motion';
import '@mantine/carousel/styles.css';
import { Post } from '@/app/shared/types/post';

const MotionDiv = motion.div;

type NewsSectionProps = {
  posts: Post[];
};

const NewsSection = ({ posts }: NewsSectionProps) => {
  const theme = useMantineTheme();
  const isDesktop = useMediaQuery(`(min-width: ${theme.breakpoints.md})`);

  return (
    <Box
      component="section"
      px={isDesktop ? '4rem' : '2rem'}
      pt="4rem"
      pb="5rem"
      pos="relative"
      bg="gray.0"
      style={{ overflow: 'hidden' }}>
      {/* 背景テキスト */}
      {isDesktop && (
        <MotionDiv
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 0.1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Text
            fw={900}
            fz={{ base: 80, sm: 240 }}
            c="gray.5"
            style={{
              position: 'absolute',
              top: '0.5rem',
              left: '0.5rem',
              whiteSpace: 'nowrap',
              pointerEvents: 'none',
              zIndex: 0,
              lineHeight: 1,
            }}
          >
            News
          </Text>
        </MotionDiv>
      )}

      {/* Heading */}
      <MotionDiv
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Stack align="center" gap="xs" mb="lg">
          <Title order={1} fz={{ base: 32, md: 48 }} ta="center">
            News
          </Title>
          <Title order={3} fz="md" c="gray.6">
            ニュース
          </Title>
        </Stack>
      </MotionDiv>

      {/* PC Grid View */}
      <Grid gutter="xl" mb="lg" display={{ base: 'none', md: 'flex' }}>
        {posts.map((post, index) => (
          <Grid.Col span={4} key={post.id}>
            <MotionDiv
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
            >
              <Card
                component="a"
                href={`/news/${post.id}`}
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
                      src={post.thumbnailImage.url}
                      alt={post.title}
                      fill
                      className="object-cover"
                    />
                  </Box>
                </Card.Section>
                <Stack justify="space-between" h="100%" p="md">
                  <Title order={4} fz="md" fw={600} lineClamp={1}>
                    {post.title}
                  </Title>
                  <Text fz="xs" c="gray.6">
                    {new Date(post.publishedAt).toLocaleDateString('ja-JP')}
                  </Text>
                </Stack>
              </Card>
            </MotionDiv>
          </Grid.Col>
        ))}
      </Grid>

      {/* Mobile Slider View */}
      <Box display={{ base: 'block', md: 'none' }} mb="lg">
        <MotionDiv
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Carousel withIndicators slideSize="100%" height={400} slideGap="md">
            {posts.map((post) => (
              <Carousel.Slide key={post.id}>
                <Card
                  component="a"
                  href={`/news/${post.id}`}
                  withBorder
                  shadow="sm"
                  radius="md"
                  p={0}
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
                    <Title order={4} fz="md" fw={600} lineClamp={1}>
                      {post.title}
                    </Title>
                    <Text fz="xs" c="gray.6">
                      {new Date(post.publishedAt).toLocaleDateString('ja-JP')}
                    </Text>
                  </Stack>
                </Card>
              </Carousel.Slide>
            ))}
          </Carousel>
        </MotionDiv>
      </Box>

      {/* View More */}
      <MotionDiv
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <Box ta="center">
          <Text
            component={Link}
            href="/news"
            fw="bold"
            fz="lg"
            c="black"
            className="group no-underline focus:outline-none"
            style={{
              position: 'relative',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.5rem',
              textDecoration: 'none',
            }}
          >
            <span className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all after:duration-300 group-hover:after:w-full">
              View More
            </span>
            <IoIosArrowForward className="text-lg" />
          </Text>
        </Box>
      </MotionDiv>
    </Box>
  );
};

export default NewsSection;
