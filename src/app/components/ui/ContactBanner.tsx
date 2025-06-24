'use client';

import { Box, Button } from '@mantine/core';
import { motion, useInView } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRef } from 'react';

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
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
      }}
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
          transition={{ duration: 0.5, ease: 'easeOut' }}
        >
          <Image
            src="/images/home/contact.jpg"
            alt="Contact Background"
            fill
            style={{ objectFit: 'cover' }}
            quality={100}
          />
        </MotionDiv>
      </MotionDiv>

      {/* 中央ボタン */}
      <MotionDiv
        style={{
          position: 'relative',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          zIndex: 1,
          height: '100%',
        }}
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.8, delay: 0.5, ease: 'easeOut' }}
      >
        <Link href="/contact" passHref>
          <Button
            size="lg"
            radius="xl"
            variant="white"
            fw={700}
            fz={{ base: 'lg', md: 'xl' }}
            style={{ boxShadow: '0 4px 12px rgba(0,0,0,0.15)' }}
          >
            Contact Us!
          </Button>
        </Link>
      </MotionDiv>
    </Box>
  );
};
