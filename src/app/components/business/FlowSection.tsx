'use client';

import { Box, Card, Image, Stack, Text, Title, Flex, Group } from '@mantine/core';
import { motion } from 'framer-motion';
import { FaCircle } from 'react-icons/fa';

const MotionDiv = motion.div;

const steps = ['インターン生', '営業・SNS部隊', '育成・制度参加', '起業支援／グループ経営参画'];

const pad2 = (n: number) => n.toString().padStart(2, '0');

function StepBlock({ idx, title, isLast }: { idx: number; title: string; isLast: boolean }) {
  return (
    <Box w="100%">
      <Box style={{ background: 'var(--mantine-color-indigo-9)' }}>
        <Group justify="center" gap="xs" py="md">
          <FaCircle size={6} color="white" />
          <Text fw={900} c="white" className="tracking-[0.2em]">
            STEP {pad2(idx + 1)}
          </Text>
        </Group>
      </Box>

      <Box
        className="text-center"
        style={{
          background: 'white',
          padding: '18px 16px',
          boxShadow: 'inset 0 0 0 1px var(--mantine-color-gray-2)',
        }}
      >
        <Text size="lg">{title}</Text>
      </Box>

      {!isLast && (
        <Box className="flex justify-center">
          <span
            className="mt-4 mb-2 block"
            style={{
              width: 0,
              height: 0,
              borderLeft: '14px solid transparent',
              borderRight: '14px solid transparent',
              borderTop: '18px solid var(--mantine-color-gray-4)',
            }}
          />
        </Box>
      )}
    </Box>
  );
}

export default function FlowSection() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Box component="section" mt="3rem" px="md">
        <Title order={2} size="h1" mb="md" className="text-[24px] sm:text-[36px]">
          03｜Dot.Aは経済圏の可視化
        </Title>

        <Flex gap="xl" direction={{ base: 'column', md: 'row' }} align="center" justify="center">
          <Box w={{ base: '100%', md: 400 }}>
            <Image src="/images/business/flow.png" alt="Flow image" radius="md" fit="cover" />
          </Box>

          <Card shadow="sm" padding="lg" radius="md" withBorder style={{ maxWidth: 480, flex: 1, width: '100%' }}>
            <Stack gap="sm" align="stretch" w="100%">
              <Stack gap="xs" w="100%">
                {steps.map((title, i) => (
                  <StepBlock key={title} idx={i} title={title} isLast={i === steps.length - 1} />
                ))}
              </Stack>
            </Stack>
          </Card>
        </Flex>
      </Box>
    </MotionDiv>
  );
}
