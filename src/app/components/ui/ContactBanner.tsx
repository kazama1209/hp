'use client';

import { Anchor, Box, Group, Paper, Text } from '@mantine/core';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';
import PageTitle from './PageTitle';

const MotionDiv = motion.div;

export default function ContactBanner() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <Box
      component="section"
      ref={ref}
      pos="relative"
      w="100%"
      h={{ base: 400, md: 500 }}
      px={{ base: 32, md: 64 }}
      py={32}
      style={{ overflow: 'hidden' }}
    >
      {/* 背景画像 */}
      <MotionDiv
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.1 }}
        transition={{ duration: 1.0, ease: 'easeOut' }}
      >
        <MotionDiv className="w-full h-full" whileHover={{ scale: 1.1 }} transition={{ duration: 0.5, ease: 'easeOut' }}>
          <Image src="/images/home/contact.jpg" alt="Contact Background" fill style={{ objectFit: 'cover' }} quality={100} />
        </MotionDiv>
      </MotionDiv>

      {/* 中央オーバーレイ */}
      <MotionDiv
        className="centerOverlay"
        initial={{ opacity: 0, y: 12 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
        transition={{ duration: 0.6, delay: 0.35, ease: 'easeOut' }}
      >
        <Paper
          withBorder
          shadow="xl"
          radius="lg"
          p={{ base: 'md', md: 'xl' }}
          style={{
            maxWidth: 'min(92vw, 780px)',
            background: 'rgba(255,255,255,0.9)',
            backdropFilter: 'blur(6px)',
            WebkitBackdropFilter: 'blur(6px)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 20,
          }}
        >
          <PageTitle title="Contact" subtitle="お問い合わせ" />
          <Text ta="center">
            ご興味のある方は LINE もしくは Instagram からご連絡ください。
          </Text>
          <Group justify="center" gap="sm">
            <Anchor
              href="https://line.me/your_line_account"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/recruit/line-logo.png"
                alt="LINE"
                width={48}
                height={48}
              />
            </Anchor>
            <Anchor
              href="https://instagram.com/your_instagram_account"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/recruit/instagram-logo.png"
                alt="Instagram"
                width={48}
                height={48}
                style={{ borderRadius: '12px' }}
              />
            </Anchor>
          </Group>
        </Paper>
      </MotionDiv>

      {/* 中央固定用のCSS */}
      <style jsx global>{`
        .centerOverlay {
          position: absolute;
          inset: 0;                 /* 親の内側いっぱい（padding込み） */
          display: grid;
          place-items: center;      /* 完全中央寄せ */
          z-index: 2;
          pointer-events: none;     /* 背景へのクリックは通す… */
        }
        .centerOverlay > * {        /* …が、Paper（子）は操作可能に */
          pointer-events: auto;
        }
      `}</style>
    </Box>
  );
}
