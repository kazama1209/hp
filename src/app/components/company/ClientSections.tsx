'use client';

import { Box, Image, SimpleGrid, Text, Title } from '@mantine/core';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

const clients = [
  { src: '/images/company/dmm.png', alt: 'dmm' },
  { src: '/images/company/softbank.png', alt: 'softbank' },
  { src: '/images/company/biglobe.png', alt: 'biglobe' },
  { src: '/images/company/kansai-denryoku.png', alt: 'kansai-denryoku' },
  { src: '/images/company/charion.png', alt: 'charion' },
  { src: '/images/company/anca.png', alt: 'anca' },
  { src: '/images/company/sumishin-sbi.png', alt: 'sumishin-sbi' },
  { src: '/images/company/gmo-aozora.png', alt: 'gmo-aozora' },
];

// アニメーション設定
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
    scale: 0.8,
    y: 30,
    rotate: -5,
  },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    rotate: 0,
    transition: {
      type: "spring" as const,
      stiffness: 100,
      damping: 10,
    },
  },
};

export default function ClientSection() {
  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
    >
      <Box component="section" mt="lg" px="md">
        <Title order={2} size="h1" mb="xs">
          Client
        </Title>
        <Text c="dimmed" mb="lg">
          取引先
        </Text>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <SimpleGrid cols={{ base: 2, sm: 3, md: 4 }} spacing="lg" verticalSpacing="xl">
            {clients.map((client, i) => (
              <MotionDiv
                key={i}
                variants={itemVariants}
                style={{
                  padding: 16,
                  border: '1px solid #ccc',
                  borderRadius: 8,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  backgroundColor: '#fff',
                  height: 150,
                }}
              >
                <Image src={client.src} alt={client.alt} fit="contain" h={60} />
              </MotionDiv>
            ))}
          </SimpleGrid>
        </motion.div>
      </Box>
    </MotionDiv>
  );
}
