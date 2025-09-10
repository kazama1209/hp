'use client';

import { Box, Title } from '@mantine/core';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

export default function FirstMessageSection() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Box component="section" mt="lg" px="md">
        <Title
          order={2}
          c="dimmed"
          className="text-[24px] sm:text-[36px]"
        >
          6本柱×循環型経済圏×実績ファクトの構造的信頼
        </Title>
      </Box>
    </MotionDiv>
  );
}
