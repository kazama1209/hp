'use client';

import { Box, SimpleGrid, Title, Text, Card, Stack } from '@mantine/core';
import { motion } from 'framer-motion';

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

const domains = [
  {
    title: '1.起業支援・経営サポート事業',
    body: [
      '若者に“挑戦の選択肢”を。',
      'ゼロからの起業・資金設計・M&AまでDot経済圏内で支援',
    ],
  },
  {
    title: '2.組織改革・社内コンサルティング事業',
    body: [
      'グループ企業や提携先の組織制度を共創',
      'Slack運用・人事設計・育成制度の内製化を支援',
    ],
  },
  {
    title: '3.キャリア支援・就活コンサルティング事業',
    body: [
      'Wantを軸にしたキャリア支援',
      '「ムリサポチーム」をはじめとする就活支援で内定率100%',
    ],
  },
  {
    title: '4.営業支援×育成モデル推進事業',
    body: [
      '成果を出しながら育つ、営業設計',
      'Wi-Fi／太陽光などの商材で学生でも10万超の実績多数',
    ],
  },
  {
    title: '5.SNSマーケティング×教育型インターン事業',
    body: [
      'インスタのDMなど“Z世代型マーケ”を支援と教育に両立',
      '未経験者が「稼ぎながら学べる」場',
    ],
  },
  {
    title: '6.D2C・事業開発支援事業',
    body: [
      'シャンプーや電子タバコなど、Dot.A起点のD2Cを実績あり。',
      '事業設計〜譲渡〜リブランディングまで一貫支援。',
    ],
  },
];

export default function DomainsSection() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Box component="section" mt="3rem" px="md">
        <Title order={2} size="h1" mb="lg">
          02｜Dot.Aを支える6本の事業領域
        </Title>
        <MotionDiv
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SimpleGrid cols={{ base: 1, sm: 2, md: 3 }} spacing="xl">
            {domains.map((domain, index) => (
              <MotionDiv key={index} variants={itemVariants} style={{ display: 'flex' }}>
                <Card
                  shadow="sm"
                  padding="md"
                  radius="md"
                  withBorder
                  h="100%"
                  className="flex-1 transition-transform duration-200 ease-in-out hover:scale-[1.03] hover:shadow-lg"
                >
                  <Stack gap={6}>
                    <Text fw={700}>{domain.title}</Text>
                    {domain.body.map((line, i) => (
                      <Text key={i} size="sm" c="gray.7">
                        {line}
                      </Text>
                    ))}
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
