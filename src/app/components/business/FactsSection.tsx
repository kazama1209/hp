'use client';

import { Box, SimpleGrid, Title, Text, Card, ThemeIcon, Stack } from '@mantine/core';
import { motion } from 'framer-motion';
import {
  FaUsers,
  FaRocket,
  FaYenSign,
  FaRegCheckCircle,
  FaUserFriends,
  FaPencilAlt,
  FaSlack,
  FaChartLine,
 } from 'react-icons/fa';

const MotionDiv = motion.div;

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: {
    opacity: 0,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 60,
      damping: 15,
    },
  },
};

const facts = [
  {
    label: '在籍数',
    icon: FaUsers,
    value: '70名'
  },
  {
    label: '起業者輩出',
    icon: FaRocket,
    value: '4社',
  },
  {
    label: '最高個人委託費',
    icon: FaYenSign,
    value: '月/100万円越',
  },
  {
    label: '内定率',
    icon: FaRegCheckCircle,
    value: '100%（就活支援利用者）',
  },
  {
    label: '男女比率',
    icon: FaUserFriends,
    value: '男性65％ / 女性35％',
  },
  {
    label: '学生比率',
    icon: FaPencilAlt,
    value: '3~4年生:75％, 他25％',
  },
  {
    label: 'Slack導入企業',
    icon: FaSlack,
    value: '5社以上',
  },
  {
    label: '面談満足度',
    icon: FaChartLine,
    value: '92%（内部アンケート）',
  },
];

export default function FactsSection() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Box component="section" mt="3rem" px="md">
        <Title order={2} size="h1" mb="md" className="text-[24px] sm:text-[36px]">
          05｜数字で見るDot.A経済圏：信頼のファクトベース
        </Title>
        <Text size="lg" fw={700} mb="lg">
          数字ではなく「構造」で語れる組織へ。
        </Text>

        <MotionDiv
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SimpleGrid cols={{ base: 1, sm: 2, md: 4 }} spacing="xl">
            {facts.map((fact, index) => (
              <MotionDiv key={index} variants={itemVariants} style={{ display: 'flex' }}>
                <Card
                  shadow="sm"
                  padding="md"
                  radius="md"
                  withBorder
                  h="100%"
                  className="flex-1 transition-transform duration-200 ease-in-out hover:scale-[1.03] hover:shadow-lg"
                >
                  <Stack align="center" gap={6}>
                    <Text size="lg" fw={700}>
                      {fact.label}
                    </Text>
                    <ThemeIcon variant="light" color="blue" size="lg" radius="xl">
                      <fact.icon size={16} />
                    </ThemeIcon>
                    <Text size="md" fw={500} c="gray.6" lh={1}>
                      {fact.value}
                    </Text>
                  </Stack>
                </Card>
              </MotionDiv>
            ))}
          </SimpleGrid>
        </MotionDiv>
      </Box>
    </MotionDiv>
  );
}
