'use client';

import { Grid, Stack, Text, Title } from '@mantine/core';
import SmartphoneVideo from '../ui/SmartphoneVideo';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

export default function MainVisualSection() {
  return (
    <Grid gutter="xl" align="center" px="md" py="lg">
      {/* スマホ：左からスライドイン */}
      <Grid.Col span="content">
        <MotionDiv
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <SmartphoneVideo videoSrc="/videos/service/smart-phone-video.mp4" />
        </MotionDiv>
      </Grid.Col>

      {/* カード：右からスライドイン */}
      <Grid.Col span="auto">
        <MotionDiv
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <Stack p="xl" gap="xs" align="center">
            <Title order={2} size={72} mb="sm">
              “働く”を、自分で決められるように。
            </Title>
            <Text size="lg" c="dimmed">
              Dot.Aは、就活・副業・起業まで、あなたの“WANT”に沿ったキャリアの<br />
              選び方をひとつずつ支援しています。
            </Text>
          </Stack>
        </MotionDiv>
      </Grid.Col>
    </Grid>
  );
}
