'use client';

import {
  Box,
  Grid,
  Text,
  Title,
  rem,
} from '@mantine/core';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

export default function AddressSection() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Box component="section" mt="lg" py="2rem" px="md">
        <Grid gutter="xl" align="start">
          <Grid.Col span={{ base: 12, md: 4 }}>
            <Box>
              <Title order={2} size="h1" c="black" mb="xs">
                ACCSESS
              </Title>
              <Text c="dimmed" mb={8}>アクセス</Text>
              <Text size="xs">
                東京都新宿区西新宿3-9-7-318
                <br />
                フロンティア新宿タワーオフィス
              </Text>
            </Box>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 8 }}>
            <Box
              component="iframe"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.7005058132786!2d139.68775147578785!3d35.68437577258618!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6018f32d38f909a3%3A0x4045fea25220f66c!2z44OV44Ot44Oz44OG44Kj44Ki5paw5a6_44K_44Ov44O844Kq44OV44Kj44K5!5e0!3m2!1sja!2sjp!4v1759337219661!5m2!1sja!2sjp"
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              style={{
                width: '100%',
                height: rem(400),
                borderRadius: rem(8),
                boxShadow: '0 4px 14px rgba(0, 0, 0, 0.1)',
                border: 'none',
              }}
            />
          </Grid.Col>
        </Grid>
      </Box>
    </MotionDiv>
  );
}
