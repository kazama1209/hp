'use client';

import {
  FaChartPie,
  FaBriefcase,
  FaUsers,
  FaLightbulb,
  FaFlag,
} from 'react-icons/fa';
import {
  Box,
  Container,
  Group,
  Title,
  Text,
  Card,
  Stack,
} from '@mantine/core';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

const careerSteps = [
  {
    icon: <FaBriefcase size={32} />,
    title: 'インターン',
    description: '（営業／SNSなどで実力蓄積）',
  },
  {
    icon: <FaUsers size={32} />,
    title: '育成プログラム',
    description: '（人事・マネジメント）',
  },
  {
    icon: <FaLightbulb size={32} />,
    title: '起業支援',
    description: '',
  },
  {
    icon: <FaFlag size={32} />,
    title: '事業責任者就任',
    description: '',
  },
];

export default function Careercareerection() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Box component="section" py="xl" px="md">
        <Container size="md">
          <Card shadow="sm" padding="lg" radius="md" withBorder mx="auto">
            <Group justify="center" gap="xs" mb="xl">
              <FaChartPie size={28} />
              <Title order={2} size="h1">キャリアステップ図解：育成の見える化</Title>
            </Group>
            <Stack align="center" gap="lg">
              {careerSteps.map((careerStep, index) => (
                <Stack key={index} align="center" gap="xs">
                  {careerStep.icon}
                  <Text fw={700}>{careerStep.title}</Text>
                  {careerStep.description && (
                    <Text size="sm" c="dimmed">
                      {careerStep.description}
                    </Text>
                  )}
                  {index < careerSteps.length - 1 && <Text>↓</Text>}
                </Stack>
              ))}
            </Stack>
          </Card>
        </Container>
      </Box>
    </MotionDiv>
  );
}
