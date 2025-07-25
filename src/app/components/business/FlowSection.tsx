'use client';

import { Box, Card, Image, Stack, Text, Title, Flex } from '@mantine/core';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

export default function FlowSection() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Box component="section" mt="3rem" px="md">
        <Title order={2} size="h1" mb="md">
          03｜Dot.Aは経済圏の可視化
        </Title>
        <Flex
          gap="xl"
          direction={{ base: 'column', md: 'row' }}
          align="center"
          justify="center"
        >
          <Box w={{ base: '100%', md: 400 }}>
            <Image
              src="/images/business/flow.png"
              alt="Flow image"
              radius="md"
              fit="cover"
            />
          </Box>

          <Card
            shadow="sm"
            padding="lg"
            radius="md"
            withBorder
            style={{ maxWidth: 480, flex: 1 }}
          >
            <Stack gap="xs" align="center">
              <Text size="xl" fw={700}>【人材フロー】</Text>
              <Text>インターン生</Text>
              <Text>↓</Text>
              <Text>営業・SNS部隊</Text>
              <Text>↓</Text>
              <Text>育成・制度参加</Text>
              <Text>↓</Text>
              <Text>起業支援／グループ経営参画</Text>
            </Stack>
          </Card>
        </Flex>
      </Box>
    </MotionDiv>
  );
}
