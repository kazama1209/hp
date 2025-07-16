'use client';

import {
  Container,
  Stack,
  Text,
} from '@mantine/core';
import { motion } from 'framer-motion';
import ParticlesBackground from '../components/ui/ParticlesBackground';
import PageTitle from '../components/ui/PageTitle';
import PostsSection from '../components/news/PostsSection';

const MotionDiv = motion.div;

export default function ContactForm() {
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
      <PostsSection />
    </>
  );
}
