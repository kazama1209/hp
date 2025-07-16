'use client';

import { FaBuilding, FaRocket, FaUsers, FaGlobeAsia } from 'react-icons/fa';
import {
  Box,
  Text,
  Title,
  Timeline,
  Image,
} from '@mantine/core';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

export default function CompanyHistorySection() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <Box component="section" px="md">
        <Title order={2} size="h1" mb="xs">
          History
        </Title>
        <Text c="dimmed" mb="md">沿革</Text>

        <Box
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            flexWrap: 'wrap',
            gap: '2rem',
            marginTop: '1rem',
          }}
        >
          {/* Timeline 左側 */}
          <MotionDiv
            style={{ flex: '1 1 45%' }}
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <Timeline active={4} bulletSize={40} lineWidth={6}>
              <Timeline.Item
                title={<Text fw={700} size="xl">設立</Text>}
                bullet={
                  <Box
                    w="100%"
                    h="100%"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 6,
                    }}
                  >
                    <FaBuilding size={24} />
                  </Box>
                }
                lineVariant="solid"
              >
                <Text size="lg" mt={6}>
                  2018年 株式会社Dot.A 設立
                </Text>
              </Timeline.Item>

              <Timeline.Item
                title={<Text fw={700} size="xl">サービスA開始</Text>}
                bullet={
                  <Box
                    w="100%"
                    h="100%"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 6,
                    }}
                  >
                    <FaRocket size={24} />
                  </Box>
                }
                lineVariant="solid"
              >
                <Text size="lg" mt={6}>
                  2019年 自社サービスAをローンチ
                </Text>
              </Timeline.Item>

              <Timeline.Item
                title={<Text fw={700} size="xl">社員数10名突破</Text>}
                bullet={
                  <Box
                    w="100%"
                    h="100%"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 6,
                    }}
                  >
                    <FaUsers size={24} />
                  </Box>
                }
                lineVariant="solid"
              >
                <Text size="lg" mt={6}>
                  2020年 チームが拡大
                </Text>
              </Timeline.Item>

              <Timeline.Item
                title={<Text fw={700} size="xl">海外展開</Text>}
                bullet={
                  <Box
                    w="100%"
                    h="100%"
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 6,
                    }}
                  >
                    <FaGlobeAsia size={24} />
                  </Box>
                }
                lineVariant="solid"
              >
                <Text size="lg" mt={6}>
                  2022年 アジア圏にサービスを展開
                </Text>
              </Timeline.Item>
            </Timeline>
          </MotionDiv>

          {/* 画像 右側 */}
          <MotionDiv
            style={{ flex: '1 1 50%' }}
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Image
              src="/images/company/office.jpg"
              alt="Company office"
              fit="cover"
            />
          </MotionDiv>
        </Box>
      </Box>
    </MotionDiv>
  );
}
