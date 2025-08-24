'use client';

import { ReactNode } from 'react';
import { Box, Container, Group, Text, Title } from '@mantine/core';
import {
  FaChartPie,
  FaBriefcase,
  FaUsers,
  FaLightbulb,
  FaFlag,
} from 'react-icons/fa';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

type Step = { label: string; icon: ReactNode };

const steps: Step[] = [
  { label: 'インターン', icon: <FaBriefcase size={32} color="#545454" /> },
  { label: '育成プログラム',     icon: <FaUsers size={32} color="#545454" /> },
  { label: '起業支援',  icon: <FaLightbulb size={32} color="#545454" /> },
  { label: '事業責任者就任',     icon: <FaFlag size={32} color="#545454" /> },
];

const RIGHT_BEVEL = 28;
const NOTCH = RIGHT_BEVEL;

const clipFirst = (b = RIGHT_BEVEL) =>
  `polygon(0 0, calc(100% - ${b}px) 0, 100% 50%, calc(100% - ${b}px) 100%, 0 100%)`;

const clipNotchedGreater = (b = RIGHT_BEVEL, n = NOTCH) =>
  `polygon(0 0, calc(100% - ${b}px) 0, 100% 50%, calc(100% - ${b}px) 100%, 0 100%, ${n}px 50%)`;

function StepCard({
  index,
  label,
  icon,
  variant,
}: { index: number; label: string; icon: ReactNode; variant: 'first' | 'notched' }) {
  return (
    <Box
      className="relative shadow-[0_6px_24px_rgba(0,0,0,0.08)] ring-1 ring-[#ececec] bg-blue-100"
      style={{
        clipPath: variant === 'first' ? clipFirst() : clipNotchedGreater(),
        width: '100%',
        height: 150,
      }}
    >
      <Box className="h-full flex flex-col items-center justify-center">
        <Text size="sm" c="#9a9a9a" fw={700} className="tracking-[0.08em] mb-1">
          Step{index + 1}
        </Text>

        <span aria-hidden className="leading-none">{icon}</span>

        <Box
          className="mt-3 px-6 py-2 rounded-full"
          style={{
            background: 'var(--mantine-color-blue-0)',
            boxShadow: 'inset 0 0 0 1px var(--mantine-color-blue-3)',
          }}
        >
          <Text
            fw={800}
            size="sm"
            className="tracking-wide"
            style={{ color: 'var(--mantine-color-blue-7)' }}
          >
            {label}
          </Text>
        </Box>
      </Box>
    </Box>
  );
}

export default function CareerStepSection() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Box component="section" py="xl" px="md">
        <Container size="md">
          <Group justify="center" gap="xs" mb="xl">
            <FaChartPie size={28} />
            <Title order={2} size="h1">キャリアステップ図解：育成の見える化</Title>
          </Group>
          <Box className="grid grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <StepCard
                key={step.label}
                index={index}
                label={step.label}
                icon={step.icon}
                variant={index === 0 ? 'first' : 'notched'}
              />
            ))}
          </Box>
        </Container>
      </Box>
    </MotionDiv>
  );
}
