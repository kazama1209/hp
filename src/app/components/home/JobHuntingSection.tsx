'use client';

import Image from "next/image";
import Link from "next/link";
import {
  useMantineTheme,
  Box,
  Container,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { useMediaQuery } from "@mantine/hooks";
import { IoIosArrowForward } from "react-icons/io";
import { motion } from "framer-motion";

const MotionDiv = motion.div;

const images = [
  "/images/home/recruit1.jpg",
  "/images/home/recruit2.jpg",
  "/images/home/recruit3.jpg",
  "/images/home/recruit4.jpg",
  "/images/home/recruit5.jpg",
  "/images/home/recruit6.jpg",
];

export default function JobHuntingSection() {
  const theme = useMantineTheme();
  const isDesktop = useMediaQuery(`(min-width: ${theme.breakpoints.md})`);

  return (
    <Box
      component="section"
      px="4rem"
      pt="4rem"
      pb="5rem"
      pos="relative"
      style={{ overflow: "hidden" }}
    >
      {/* 背景テキスト */}
      {isDesktop && (
        <MotionDiv
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 0.1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Text
            fw={900}
            fz={{ base: 80, sm: 240 }}
            c="gray.5"
            style={{
              position: "absolute",
              top: "0.5rem",
              left: "0.5rem",
              whiteSpace: "nowrap",
              pointerEvents: "none",
              zIndex: 0,
              lineHeight: 1,
            }}
          >
            Job Hunting
          </Text>
        </MotionDiv>
      )}

      {/* タイトル */}
      <MotionDiv
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Stack align="center" gap="xs" mb="lg">
          <Title order={1} fz={{ base: 32, md: 48 }} ta="center">
            Job Hunting
          </Title>
          <Title order={3} fz="md" c="gray.6">
            自力就活ムリゲーサポート「ムリサポ」
          </Title>
        </Stack>
      </MotionDiv>

      {/* 無限スクロールベルト */}
      <Box
        className="overflow-hidden relative"
        mb="xl"
        style={{
          maskImage:
            "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        <motion.div
          className="flex"
          animate={{ x: ["0%", `-${images.length * 300}px`] }}
          transition={{ repeat: Infinity, duration: 50, ease: "linear" }}
        >
          {[...images, ...images].map((src, index) => (
            <Box
              key={index}
              w={300}
              h={200}
              pos="relative"
              mr="md"
              style={{ flexShrink: 0 }}
            >
              <Image
                src={src}
                alt={`job-${index}`}
                fill
                className="object-cover"
                style={{ borderRadius: 8 }}
              />
            </Box>
          ))}
        </motion.div>
      </Box>

      {/* テキスト本文 */}
      <MotionDiv
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Container ta="center">
          <Text fw="bold" fz={{ base: 14, md: 16 }} lh="1.6" c="red">
            「自己分析って、なにから始めればいいの？」
          </Text>
          <Text fw="bold" fz={{ base: 14, md: 16 }} lh="1.6" c="red">
            「就活したくない。でも何したらいいか分かんない。」
          </Text>
          <Text fw="bold" mb="md" fz={{ base: 14, md: 16 }} lh="1.6" c="red">
            「起業？フリーランス？就職？マジで全部ムリゲー。」
          </Text>
          <Text fz={{ base: 14, md: 16 }} lh="1.6">
            そんな“詰んだ感”を、笑って話せる場所がここにある。ムリサポでは、就活対策はもちろん、キャリア相談・副業設計・起業支援まで、あなただけの道”を一緒に見つけていきます。
          </Text>
          <Text fz={{ base: 14, md: 16 }} lh="1.6">
            ひとりで抱えないで。その“ムリ”から、未来は始まる。
          </Text>
        </Container>
      </MotionDiv>

      {/* View More ボタン */}
      <MotionDiv
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <Box mt="sm" ta="center">
          <Text
            component={Link}
            href="/recruit"
            fw="bold"
            fz="lg"
            c="black"
            className="group no-underline focus:outline-none"
            style={{
              position: "relative",
              display: "inline-flex",
              alignItems: "center",
              gap: "0.5rem",
              textDecoration: "none",
            }}
          >
            <span className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all after:duration-300 group-hover:after:w-full">
              View More
            </span>
            <IoIosArrowForward className="text-lg" />
          </Text>
        </Box>
      </MotionDiv>
    </Box>
  );
};

