'use client';

import { Container, Stack, Text } from '@mantine/core';
import { motion } from 'framer-motion';
import ParticlesBackground from '../components/ui/ParticlesBackground';
import PageTitle from '../components/ui/PageTitle';
import FormSection from '../components/contact/FormSection';
import { sendContactForm } from '@/app/apis/contact';
import { ContactFormValues } from '@/app/shared/types/contact';
import { useToast } from '@/app/hooks/useToast';

const MotionDiv = motion.div;

export default function ContactPage() {
  const { showToast, ToastContainer } = useToast();

  const handleSubmit = async (values: ContactFormValues) => {
    try {
      await sendContactForm(values);
      showToast('お問い合わせを受け付けました。担当者より折り返しご連絡いたしますので、しばらくお待ちください。', 'success');
    } catch {
      showToast('送信に失敗しました。時間をおいて再度お試しください。', 'error');
    }
  };

  return (
    <>
      <ParticlesBackground />
      {ToastContainer}
      <Container pos="relative" size="sm" py="xl" mb="xl">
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
        <FormSection onSubmit={handleSubmit} />
      </Container>
    </>
  );
}
