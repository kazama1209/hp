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
                TOKYO
              </Title>
              <Text size="sm" c="gray.6">
                東京都新宿区西新宿3-9-7-318 フロンティア新宿タワーオフィス
              </Text>
            </Box>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 8 }}>
            <Box
              component="iframe"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3240.3821913965685!2d139.68605427578822!3d35.692211472583665!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6018f2d59d6ee517%3A0x1dbadf7952858094!2z44K744Oz44OI44Op44Or44OR44O844Kv44K_44Ov44O8IOODqeODu-ODiOOCpeODvOODq-aWsOWuvw!5e0!3m2!1sja!2sjp!4v1738496570604!5m2!1sja!2sjp"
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
