'use client';

import { ReactNode } from 'react';
import { Box, Container, Group, Text, Title } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { motion } from 'framer-motion';
import { FaChartPie, FaBriefcase, FaUsers, FaLightbulb, FaFlag } from 'react-icons/fa';

const MotionDiv = motion.div;

type Step = { label: string; icon: ReactNode };
const steps: Step[] = [
  { label: 'インターン', icon: <FaBriefcase size={32} color="#545454" /> },
  { label: '育成プログラム', icon: <FaUsers size={32} color="#545454" /> },
  { label: '起業支援', icon: <FaLightbulb size={32} color="#545454" /> },
  { label: '事業責任者就任', icon: <FaFlag size={32} color="#545454" /> },
];

/* ------------ 形状定数 ------------ */
const B = 28; // 右（PC）/下（SP）の「とがり」の深さ
const N = 28; // 左（PC）/上（SP）の「くぼみ」の深さ

/* PC（横並び・右向き） */
const pcFirst = `polygon(0 0, calc(100% - ${B}px) 0, 100% 50%, calc(100% - ${B}px) 100%, 0 100%)`;
const pcNotched = `polygon(0 0, calc(100% - ${B}px) 0, 100% 50%, calc(100% - ${B}px) 100%, 0 100%, ${N}px 50%)`;

/* SP（縦並び・下向き） */
const spFirst = `polygon(0 0, 100% 0, 100% calc(100% - ${B}px), 50% 100%, 0 calc(100% - ${B}px))`; // ━▼
const spNext = `polygon(0 0, 50% ${N}px, 100% 0, 100% calc(100% - ${B}px), 50% 100%, 0 calc(100% - ${B}px))`; // ∧▼

/* index/ブレークポイントに応じて clip-path を返す */
function polygonFor(index: number, total: number, isMobile: boolean) {
  if (!isMobile) {
    return index === 0 ? pcFirst : pcNotched;
  }
  if (index === 0) return spFirst;

  return spNext;
}

function StepCard({
  index,
  total,
  label,
  icon,
  isMobile,
}: {
  index: number;
  total: number;
  label: string;
  icon: ReactNode;
  isMobile: boolean;
}) {
  const clip = polygonFor(index, total, isMobile);
  return (
    <Box
      className="relative shadow-[0_6px_24px_rgba(0,0,0,0.08)] ring-1 ring-[#ececec] bg-blue-100"
      style={{
        clipPath: clip,
        width: isMobile ? '50%' : '100%',
        maxWidth: isMobile ? 280 : 'none',
        margin: isMobile ? '0 auto' : undefined,
        height: isMobile ? 140 : 150,
      }}
    >
      <Box className="h-full flex flex-col items-center justify-center">
        <Text
          size={isMobile ? 'xs' : 'sm'}
          c="#9a9a9a"
          fw={700}
          mt="xs"
          className="tracking-[0.08em] mb-1"
        >
          Step{index + 1}
        </Text>

        <span aria-hidden className="leading-none">{icon}</span>

        <Box
          className="mt-3 px-4 py-1 rounded-full"
          style={{
            background: 'var(--mantine-color-blue-0)',
            boxShadow: 'inset 0 0 0 1px var(--mantine-color-blue-3)',
          }}
        >
          <Text
            fw={800}
            className="tracking-wide text-[10px] sm:text-[14px]"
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
  const isMobile = useMediaQuery('(max-width: 640px)');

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
            <Title order={2} size="h1" className="text-[24px] sm:text-[36px]">
              キャリアステップ図解：育成の見える化
            </Title>
          </Group>

          {/* PC: 4 カラム / SP: 1 カラム */}
          <Box className="grid grid-cols-1 sm:grid-cols-4 gap-8">
            {steps.map((s, i) => (
              <StepCard
                key={s.label}
                index={i}
                total={steps.length}
                label={s.label}
                icon={s.icon}
                isMobile={!!isMobile}
              />
            ))}
          </Box>
        </Container>
      </Box>
    </MotionDiv>
  );
}
