"use client";

import { Box, Card, Title, Text } from "@mantine/core";
import { motion } from "framer-motion";

export default function MessageSection() {
  return (
    <Box component="section" mt="3rem" mb="2rem" px="md" py="2rem" ta="center">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <Card shadow="md" padding={32} radius="md" withBorder>
          <Title
            order={2}
            className="text-[28px] sm:text-[36px] md:text-[48px] font-bold"
            mb="sm"
          >
            Dot.Aの支援は、あなたを管理しない。
          </Title>
          <Text c="dimmed">
            “やらされる”ではなく、“選べる”ようになるために──
          </Text>
          <Text c="dimmed">
            私たちは、スキルよりも、あなたの“WANT”に耳を傾けます。
          </Text>
        </Card>
      </motion.div>
    </Box>
  );
}
