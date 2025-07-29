'use client';

import { Box, Card, Title, Text, Stack } from '@mantine/core';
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
      <style>
        {`
          @keyframes neonFlicker {
            0%, 100% {
              text-shadow:
                0 0 5px #00f0ff,
                0 0 10px #00f0ff,
                0 0 20px #00f0ff,
                0 0 40px #00f0ff;
            }
            50% {
              text-shadow:
                0 0 2px #00f0ff,
                0 0 4px #00f0ff,
                0 0 8px #00f0ff,
                0 0 16px #00f0ff;
            }
          }

          .neon-text {
            animation: neonFlicker 3s infinite ease-in-out;
          }
        `}
      </style>

      <Box component="section" mt="xs" py="xl" px="md">
        <Card
          padding="xl"
          radius="md"
          withBorder
          style={{
            backgroundColor: '#000',
            textAlign: 'center',
            maxWidth: 600,
            margin: '0 auto',
          }}
        >
          <Stack gap="md" align="center">
            <Title
              order={2}
              className="neon-text"
              style={{
                fontSize: '2.2rem',
                color: '#00f0ff',
                fontWeight: 700,
                whiteSpace: 'pre-line',
                lineHeight: 1.8,
              }}
            >
              才能なんかより、{'\n'}“選んだかどうか。”
            </Title>

            <Text
              size="lg"
              className="neon-text"
              style={{
                color: '#00f0ff',
                fontWeight: 500,
              }}
            >
              Dot.Aは、あなたのWantに本気です
            </Text>
          </Stack>
        </Card>
      </Box>
    </MotionDiv>
  );
}
