'use client';

import {
  Container,
  Stack,
  Text,
} from '@mantine/core';
import { motion } from 'framer-motion';
import ParticlesBackground from '../components/ui/ParticlesBackground';
import PageTitle from '../components/ui/PageTitle';
import LineContactButton from '../components/ui/LineContactButton';
import FormSection from '../components/contact/FormSection';

const MotionDiv = motion.div;

export default function ContactPage() {
  return (
    <>
      <ParticlesBackground />
      <Container pos="relative" size="sm" py="xl">
        <Stack gap="xs" align="center">
          <PageTitle title="Contact" subtitle="お問い合わせ" />

          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <Text c="dimmed" ta="center" maw={480}>
              興味を持ってくださったあなたと、話してみたい。どんな小さなきっかけでも、まずはご相談ください。
            </Text>
          </MotionDiv>
        </Stack>

        <FormSection />

        <Stack align="center" mt="xl">
          <MotionDiv
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <LineContactButton />
          </MotionDiv>
        </Stack>
      </Container>
    </>
  );
}
