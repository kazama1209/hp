'use client';

import { Box, Title, Text, Stack } from '@mantine/core';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

export default function IntroductionSection() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Box component="section" mt="lg" px="md">
        <Stack gap="sm">
          <Title
            order={2}
            className="text-[24px] sm:text-[36px]"
          >
            01｜Introduction：仕組みで挑戦を循環させる
          </Title>
          <Text size="lg" fw={700}>
            挑戦は、点では終わらせない。
          </Text>
          <Text c="gray.7" mt="sm">
            Dot.Aが築いてきたのは、<br />
            ”自立した若者が、自立した若者を支援する”経済圏
          </Text>
          <Text c="gray.7" mt="sm">
            起業・教育・営業・就活・組織支援ー<br />
            ６つの事業を軸に、挑戦の循環構造を仕組み化しています。
          </Text>
        </Stack>
      </Box>
    </MotionDiv>
  );
}
