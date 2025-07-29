'use client';

import { Box, Flex, Image } from '@mantine/core';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

const images = [
  {
    src: '/images/recruit/hero1.jpg',
    alt: 'Hero 1',
    delay: 0,
    mt: '6rem',
  },
  {
    src: '/images/recruit/hero2.jpg',
    alt: 'Hero 2',
    delay: 0.3,
    mt: '3em',
  },
  {
    src: '/images/recruit/hero3.jpg',
    alt: 'Hero 3',
    delay: 0.6,
    mt: 0,
  },
];

export default function HeroSection() {
  return (
    <Box component="section" mt="xl" px="md">
      <Flex
        justify="center"
        gap="lg"
        direction={{ base: 'column', sm: 'row' }}
      >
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
              component="div"
              className="flex-1 transition-transform duration-200 ease-in-out hover:scale-[1.03] hover:shadow-lg"
              mt={image.mt}
              style={{
                overflow: 'hidden',
                borderRadius: 12,
              }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                width="100%"
                height="auto"
                fit="contain"
              />
            </Box>
          </MotionDiv>
        ))}
      </Flex>
    </Box>
  );
}
