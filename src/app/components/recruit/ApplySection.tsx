'use client';

import { Box, Group, Text, Anchor, Stack } from '@mantine/core';
import { motion } from 'framer-motion';
import Image from 'next/image';

const MotionDiv = motion.div;

export default function ApplySection() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Box component="section" mt="lg" px="md">
        <Stack align="center" gap="md">
          <Text>ご興味のある方は LINE もしくは Instagram からご連絡ください。</Text>
          <Group justify="center" gap="sm">
            <Anchor
              href="https://line.me/your_line_account"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/recruit/line-logo.png"
                alt="LINE"
                width={48}
                height={48}
              />
            </Anchor>

            <Anchor
              href="https://instagram.com/your_instagram_account"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Image
                src="/images/recruit/instagram-logo.png"
                alt="Instagram"
                width={48}
                height={48}
                style={{ borderRadius: '12px' }}
              />
            </Anchor>
          </Group>
        </Stack>
      </Box>
    </MotionDiv>
  );
}
