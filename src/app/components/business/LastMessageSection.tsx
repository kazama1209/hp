'use client';

import { Box, Title, Text, Stack } from '@mantine/core';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

export default function LastMessageSection() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Box component="section" mt="3rem" mb="2rem" px="md">
        <Title order={2} size="h1" mb="lg">
          06｜ラストメッセージ：思想の締めくくり
        </Title>
        <Stack gap="md" align="center">
          <Text size="2rem" fw={700} ta="center" c="red">
            挑戦は、才能じゃない。仕組みだ。
          </Text>
          <Text size="xl" c="gray.8" ta="center">
            Dot.Aは、誰かの”やりたい”を構造で支え、次の誰かが”できる”ように循環させていく。
          </Text>
          <Text size="xl" c="gray.8" ta="center">
            私たちは、挑戦が文化になる経済圏を作っていきます。
          </Text>
        </Stack>
      </Box>
    </MotionDiv>
  );
}
