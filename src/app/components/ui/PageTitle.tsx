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
        marginBottom: rem(8),
        display: 'flex',
        alignItems: 'flex-end',
        gap: '0.5rem',
      }}
      className="flex-nowrap justify-center"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
    >
      <Title
        order={1}
        fw={900}
        className="text-[40px] sm:text-[80px]"
        style={{ display: 'flex', gap: '0.05em' }}
      >
        {characters.map((char, index) => (
          <MotionSpan key={index} variants={charVariants}>
            {char}
          </MotionSpan>
        ))}
      </Title>

      {subtitle && (
        <MotionSpan variants={charVariants} className="pb-[4px] sm:pb-[8px]">
          <Text
            size="xs"
            c="dimmed"
            className="sm:text-sm"
          >
            {subtitle}
          </Text>
        </MotionSpan>
      )}
    </MotionDiv>
  );
}
