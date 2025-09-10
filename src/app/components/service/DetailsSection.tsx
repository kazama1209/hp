"use client";

import { Box, Title, Text } from "@mantine/core";
import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import ImageCarousel from "../ui/ImageCarousel";

type DetailsSectionProps = {
  number: string;
  title: string;
  description: string;
  images: string[];
};

export default function DetailsSection({
  number,
  title,
  description,
  images,
}: DetailsSectionProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  return (
    <Box ref={ref} component="section" mt="4rem" px="md">
      <motion.div
        className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-4 items-start"
        initial={{ opacity: 0, y: 20 }}
        animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        {/* 左側テキスト */}
        <div className="md:col-span-4 self-start text-center md:text-left">
          <Title
            order={2}
            className="text-[24px] sm:text-[36px]"
            mb="xs"
          >
            {number}. {title}
          </Title>
          <Text c="dimmed">
            {description}
          </Text>
        </div>

        {/* 右側 Carousel */}
        <div className="md:col-span-8 flex justify-end">
          <ImageCarousel images={images} />
        </div>
      </motion.div>
    </Box>
  );
}
