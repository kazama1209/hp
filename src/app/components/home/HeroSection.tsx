'use client';

import { Box, Text, Container, Image as MantineImage } from '@mantine/core';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const MotionDiv = motion.div;

export default function HeroSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <Box
      pos="relative"
      h={{ base: 500, md: 600 }}
      style={{
        backgroundImage: 'url("/images/home/hero.jpg")',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      {/* 左側グラデーション */}
      <Box
        pos="absolute"
        top={0}
        left={0}
        w="50%"
        h="100%"
        style={{
          background: 'linear-gradient(to right, #e0f7fa 0%, rgba(224, 247, 250, 0.3) 100%)',
        }}
      />

      <Container size="lg" h="100%" style={{ position: 'relative', zIndex: 1 }}>
        <div
          ref={ref}
          style={{
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 32,
          }}
        >
          {/* 左テキスト */}
          <MotionDiv
            style={{ flex: '1 1 300px' }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          >
            <Text
              fw={900}
              fz={{ base: 48, sm: 64 }}
              lh={1.1}
              c="white"
              style={{ textShadow: '0 2px 4px rgba(0, 0, 0, 0.3)' }}
            >
              Want のために
            </Text>
            <Text
              mt="md"
              fz="lg"
              c="white"
              style={{ textShadow: '0 1px 2px rgba(0, 0, 0, 0.2)' }}
            >
              依存性のない働き方を体現し創出する
            </Text>
          </MotionDiv>

          {/* 右スマホ画像 */}
          <MotionDiv
            style={{
              flex: '0 0 auto',
              height: '100%',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.0, ease: 'easeOut', delay: 0.2 }}
          >
            <MantineImage
              src="/images/home/mockup-phone.png"
              alt="App Mockup"
              h={500}
              w="auto"
              fit="contain"
              style={{ maxHeight: '100%' }}
            />
          </MotionDiv>
        </div>
      </Container>
    </Box>
  );
}
