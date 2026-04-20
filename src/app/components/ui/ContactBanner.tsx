'use client';

import { Anchor, Box, Group, Paper, Title, Text } from '@mantine/core';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import { useRef } from 'react';
import { useMediaQuery } from '@mantine/hooks';

const MotionDiv = motion.div;

export default function ContactBanner() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const isMobile = useMediaQuery('(max-width: 640px)');

  return (
    <Box
      component="section"
      ref={ref}
      pos="relative"
      w="100%"
      h={{ base: 400, md: 650 }}
      style={{ overflow: 'hidden' }}
    >
      {/* 背景画像 */}
      <MotionDiv
        className="absolute inset-0"
        initial={{ opacity: 0, scale: 1.1 }}
        animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 1.1 }}
        transition={{ duration: 1.0, ease: 'easeOut' }}
      >
        <MotionDiv
          className="w-full h-full"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
        >
          <Image
            src="/images/common/contact-bg.jpg"
            alt="Contact Background"
            fill
            style={{ objectFit: 'cover', transition: 'transform 0.6s ease-out' }}
            quality={100}
          />
        </MotionDiv>
      </MotionDiv>

      {/* 薄暗いオーバーレイ */}
      <Box
        className="absolute inset-0 z-[1]"
        style={{
          background: 'rgba(0, 0, 0, 0.15)',
          pointerEvents: 'none',
        }}
      />

      {/* タイトル＆SNSまとめ（SP時は1つのブロックに） */}
      {isMobile ? (
        <MotionDiv
          className="absolute inset-0 z-[4] flex flex-col items-center justify-center text-center px-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          {/* タイトル */}
          <Title
            fw={900}
            order={1}
            c="white"
            lh={1}
            style={{
              textShadow: '0 2px 6px rgba(0,0,0,0.4)',
              fontSize: 'clamp(2.5rem, 6vw, 4rem)',
            }}
          >
            Contact
          </Title>
          <Text
            fw={600}
            size="xl"
            c="white"
            mt={8}
            mb={20}
            style={{ textShadow: '0 1px 4px rgba(0,0,0,0.3)' }}
          >
            お問い合わせ
          </Text>

          {/* SNSリンク */}
          <Paper
            radius="lg"
            shadow="xl"
            p={{ base: 'md', md: 'xl' }}
            style={{
              width: 'min(92vw, 420px)',
              background: 'rgba(255,255,255,0.9)',
              backdropFilter: 'blur(6px)',
              WebkitBackdropFilter: 'blur(6px)',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 20,
              border: '1px solid rgba(255,255,255,0.6)',
            }}
          >
            <Text ta="center" fw={600} size="md">
              ご興味のある方はこちらからご連絡ください
            </Text>
            <Group justify="center" gap="md" mt="xs">
              <Anchor
                href="https://line.me/R/ti/p/@340xpphw"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/images/common/line-logo.png"
                  alt="LINE"
                  width={56}
                  height={56}
                  style={{ borderRadius: '12px' }}
                />
              </Anchor>
              <Anchor
                href="https://www.instagram.com/__dot.a__?igsh=MThyeWVud2UycGd2Mg%3D%3D&utm_source=qr"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/images/common/instagram-logo.png"
                  alt="Instagram"
                  width={56}
                  height={56}
                  style={{ borderRadius: '12px' }}
                />
              </Anchor>
              <Anchor
                href="https://www.tiktok.com/@info_dot.a"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/images/common/tiktok-logo.png"
                  alt="TikTok"
                  width={56}
                  height={56}
                  style={{ borderRadius: '12px' }}
                />
              </Anchor>
              <Anchor
                href="https://x.com/intern_dota"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Image
                  src="/images/common/x-logo.png"
                  alt="Twitter"
                  width={56}
                  height={56}
                  style={{ borderRadius: '12px' }}
                />
              </Anchor>
            </Group>
          </Paper>
        </MotionDiv>
      ) : (
        <>
          {/* PC時は別々の位置 */}
          <MotionDiv
            className="absolute top-0 left-0 z-[4] flex flex-col items-start justify-center text-left p-8 md:p-12"
            initial={{ opacity: 0, x: -20 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
          >
            <Title
              fw={900}
              order={1}
              c="white"
              lh={1}
              style={{
                textShadow: '0 2px 6px rgba(0,0,0,0.4)',
                fontSize: 'clamp(2.5rem, 6vw, 4rem)',
              }}
            >
              Contact
            </Title>
            <Text
              fw={600}
              size="xl"
              c="white"
              mt={8}
              style={{ textShadow: '0 1px 4px rgba(0,0,0,0.3)' }}
            >
              お問い合わせ
            </Text>
          </MotionDiv>

          <MotionDiv
            className="absolute inset-0 z-[3] grid place-items-center"
            initial={{ opacity: 0, y: 12 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 12 }}
            transition={{ duration: 0.6, delay: 0.35, ease: 'easeOut' }}
          >
            <Paper
              radius="lg"
              shadow="xl"
              p={{ base: 'md', md: 'xl' }}
              style={{
                maxWidth: 'min(92vw, 820px)',
                background: 'rgba(255,255,255,0.9)',
                backdropFilter: 'blur(6px)',
                WebkitBackdropFilter: 'blur(6px)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 20,
                border: '1px solid rgba(255,255,255,0.6)',
              }}
            >
              <Text ta="center" fw={600} size="lg">
                ご興味のある方はこちらからご連絡ください
              </Text>
              <Group justify="center" gap="lg" mt="xs">
                <Anchor
                  href="https://line.me/R/ti/p/@340xpphw"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/images/common/line-logo.png"
                    alt="LINE"
                    width={64}
                    height={64}
                    style={{ borderRadius: '12px' }}
                  />
                </Anchor>
                <Anchor
                  href="https://www.instagram.com/__dot.a__?igsh=MThyeWVud2UycGd2Mg%3D%3D&utm_source=qr"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/images/common/instagram-logo.png"
                    alt="Instagram"
                    width={64}
                    height={64}
                    style={{ borderRadius: '12px' }}
                  />
                </Anchor>
                <Anchor
                  href="https://www.tiktok.com/@info_dot.a"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/images/common/tiktok-logo.png"
                    alt="TikTok"
                    width={64}
                    height={64}
                    style={{ borderRadius: '12px' }}
                  />
                </Anchor>
                <Anchor
                  href="https://x.com/intern_dota"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Image
                    src="/images/common/x-logo.png"
                    alt="Twitter"
                    width={64}
                    height={64}
                    style={{ borderRadius: '12px' }}
                  />
                </Anchor>
              </Group>
            </Paper>
          </MotionDiv>
        </>
      )}
    </Box>
  );
}
