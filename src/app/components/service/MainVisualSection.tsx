'use client';

import { Grid, Stack, Text, Title } from '@mantine/core';
import SmartphoneVideo from '../ui/SmartphoneVideo';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

export default function MainVisualSection() {
  return (
    <Grid gutter="xl" align="center" className='md:mt-10'>
      <Grid.Col span={{ base: 12, md: 7 }} order={{ base: 1, md: 2 }}>
        <MotionDiv
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut', delay: 0.1 }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <Stack
            p={{ base: 'sm', md: 'lg' }}
            gap="sm"
            className="items-center md:items-start"
          >
            <Title
              order={2}
              className="text-[28px] sm:text-[36px] md:text-[56px] lg:text-[66px] font-bold text-center md:text-left"
            >
              “働く”を、自分で決められるように。
            </Title>
            <Text size="lg" c="dimmed" ta={{ base: 'center', md: 'left' }}>
              Dot.Aは、就活・副業・起業まで、あなたの“WANT”に沿ったキャリアの<br />
              選び方をひとつずつ支援しています。
            </Text>
          </Stack>
        </MotionDiv>
      </Grid.Col>

      <Grid.Col
        span={{ base: 12, md: 5 }}
        order={{ base: 2, md: 1 }}
        className="flex justify-center md:block" // ← SP時は中央寄せ、PC時は通常
      >
        <MotionDiv
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          viewport={{ once: true, amount: 0.3 }}
        >
          <SmartphoneVideo videoSrc="/videos/service/smart-phone-video.mp4" />
        </MotionDiv>
      </Grid.Col>
    </Grid>
  );
}
