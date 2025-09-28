'use client';

import { Box, Flex, Image, Grid } from '@mantine/core';
import { motion } from 'framer-motion';
import { useMediaQuery } from '@mantine/hooks';

const MotionDiv = motion.div;

const images = [
  { src: '/images/recruit/hero1.jpg', alt: 'Hero 1', delay: 0,   mt: '6rem' },
  { src: '/images/recruit/hero2.jpg', alt: 'Hero 2', delay: 0.3, mt: '3rem' },
  { src: '/images/recruit/hero3.jpg', alt: 'Hero 3', delay: 0.6, mt: 0 },
];

export default function HeroSection() {
  const isMobile = useMediaQuery('(max-width: 768px)');

  return (
    <Box component="section" mt="xl" px="md">
      {isMobile ? (
        // ===== SP版 =====
        <Grid gutter="md">
          {/* 上1枚 */}
          <Grid.Col span={12}>
            <MotionDiv
              initial={{ opacity: 0, y: 80, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.6, ease: 'easeOut', delay: images[0].delay }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <Box
                style={{
                  overflow: 'hidden',
                  borderRadius: 12,
                }}
              >
                <Image src={images[0].src} alt={images[0].alt} width="100%" height="auto" fit="contain" />
              </Box>
            </MotionDiv>
          </Grid.Col>

          {/* 下2枚 */}
          {images.slice(1).map((image, index) => (
            <Grid.Col span={6} key={index}>
              <MotionDiv
                initial={{ opacity: 0, y: 80, scale: 0.9 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.6, ease: 'easeOut', delay: image.delay }}
                viewport={{ once: true, amount: 0.3 }}
              >
                <Box
                  style={{
                    overflow: 'hidden',
                    borderRadius: 12,
                  }}
                >
                  <Image src={image.src} alt={image.alt} width="100%" height="auto" fit="contain" />
                </Box>
              </MotionDiv>
            </Grid.Col>
          ))}
        </Grid>
      ) : (
        // ===== PC版 =====
        <Flex justify="center" gap="lg">
          {images.map((image, index) => (
            <MotionDiv
              key={index}
              initial={{ opacity: 0, y: 80, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{
                duration: 0.6,
                ease: 'easeOut',
                delay: image.delay,
              }}
              viewport={{ once: true, amount: 0.3 }}
            >
              <Box
                className="transition-transform duration-200 ease-in-out hover:scale-[1.03] hover:shadow-lg"
                mt={image.mt}
                style={{
                  overflow: 'hidden',
                  borderRadius: 12,
                  maxWidth: '100%',
                }}
              >
                <Image src={image.src} alt={image.alt} width="100%" height="auto" fit="contain" />
              </Box>
            </MotionDiv>
          ))}
        </Flex>
      )}
    </Box>
  );
}
