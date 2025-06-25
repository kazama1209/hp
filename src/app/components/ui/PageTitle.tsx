'use client';

import { Title, Text, rem } from '@mantine/core';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;
const MotionSpan = motion.span;

type PageTitleProps = {
  title: string;
  subtitle?: string;
};

export default function PageTitle({ title, subtitle }: PageTitleProps) {
  const characters = title.split('');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const charVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 },
  };

  return (
    <MotionDiv
      style={{
        marginBottom: rem(32),
        display: 'flex',
        alignItems: 'flex-end',
        gap: '0.5rem',
      }}
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <Title order={1} size={80} fw={900} style={{ display: 'flex', gap: '0.05em' }}>
        {characters.map((char, index) => (
          <MotionSpan key={index} variants={charVariants}>
            {char}
          </MotionSpan>
        ))}
      </Title>

      {subtitle && (
        <MotionSpan variants={charVariants} style={{ paddingBottom: rem(8) }}>
          <Text size="sm" c="dimmed">
            {subtitle}
          </Text>
        </MotionSpan>
      )}
    </MotionDiv>
  );
}
