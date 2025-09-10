'use client';

import { Box, Text, Title, Grid, Stack, Divider } from '@mantine/core';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

const items = [
  { label: '会社名', value: '株式会社Dot.A' },
  { label: '設立', value: '2018年6月8日' },
  { label: '資本金', value: '20,000,000 JPY' },
  { label: '代表者', value: '代表取締役社長CEO 柴崎 航貴' },
  {
    label: '事業内容',
    value:
      '人材育成事業、人材紹介事業、人材派遣事業、通信事業、メーカー事業、メディア事業',
  },
  { label: '取引銀行', value: '三井住友銀行' },
  { label: '人材派遣許可番号', value: '004-180517131-4053' },
  { label: '職業紹介許可番号', value: '003-180525131-0021' },
  { label: 'お問い合わせ', value: 'koki.shibasaki@dota.business' },
];

export default function InformationSection() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <Box component="section" mt="lg" px="md">
        <Grid gutter="xl" mt="xl">
          <Grid.Col span={{ base: 12, md: 4 }}>
            <Title order={2} size="h1">
              Information
            </Title>
            <Text c="dimmed" size="sm" mt="xs">
              情報
            </Text>
          </Grid.Col>

          <Grid.Col span={{ base: 12, md: 8 }}>
            <Stack gap={0}>
              {items.map((item, i) => (
                <Box key={item.label}>
                  <Box py={ i === 0 ? '' : 'md' } pb={ i === 0 ? 'md' : '' }>
                    <Grid>
                      <Grid.Col span={{ base: 12, md: 4 }}>
                        <Text c="gray.6" fw={500}>
                          {item.label}
                        </Text>
                      </Grid.Col>
                      <Grid.Col span={{ base: 12, md: 8 }}>
                        <Text>{item.value}</Text>
                      </Grid.Col>
                    </Grid>
                  </Box>
                  {i !== items.length - 1 && <Divider color="gray.3" />}
                </Box>
              ))}
              <Divider color="gray.3" />
              <Box py="md">
                <Grid>
                  <Grid.Col span={{ base: 12, md: 4 }}>
                    <Text c="gray.6" fw={500}>
                      電話番号
                    </Text>
                  </Grid.Col>
                  <Grid.Col span={{ base: 12, md: 8 }}>
                    <Stack gap={4}>
                      <Text>
                        大阪本社
                        <br />
                        06–7709–2890
                      </Text>
                      <Text>
                        東京支社
                        <br />
                        03–5770–2250（10:00 – 19:00）
                      </Text>
                    </Stack>
                  </Grid.Col>
                </Grid>
              </Box>
            </Stack>
          </Grid.Col>
        </Grid>
      </Box>
    </MotionDiv>
  );
}
