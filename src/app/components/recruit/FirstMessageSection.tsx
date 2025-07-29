'use_strict';

import { Box, Title, Text } from '@mantine/core';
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
        <Title order={2} size="h1">選べ、”Want”から始まるキャリア。</Title>
        <Text size="md" c="dimmed" mt="xs">
          自分の可能性を、誰かをの挑戦を、Dot.Aで広げる。
        </Text>
      </Box>
    </MotionDiv>
  );
}
