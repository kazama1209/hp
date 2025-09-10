"use client";

import { useRef } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import Slider from "react-slick";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import {
  Box,
  Paper,
  Title,
  Text,
  Stack,
  rem,
  ActionIcon,
} from "@mantine/core";

import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const MotionDiv = motion.div;

const members = [
  {
    id: 1,
    company: "Road.A",
    name: "Atsuhiro Kobayashi",
    position: "教育支援事業",
    catchphrase: "「フリーターに選択肢を」",
    imageSrc: "/images/business/member1.jpg",
  },
  {
    id: 2,
    company: "Run Free",
    name: "Kotaro Makita",
    position: "育成✖️️表現支援",
    catchphrase: "「やりたいを仕事に」",
    imageSrc: "/images/business/member2.jpg",
  },
  {
    id: 3,
    company: "CB",
    name: "Ryota Murakami",
    position: "タイ進出支援・現地事業開発",
    catchphrase: "「海外で挑戦する足場を」",
    imageSrc: "/images/business/member3.jpg",
  },
  {
    id: 4,
    company: "R.D",
    name: "Yuuta Kiyohara",
    position: "SNS教育",
    catchphrase: "「当たり前からの脱却」",
    imageSrc: "/images/business/member4.jpg",
  }
];

const MembersSection = () => {
  const sliderRef = useRef<Slider | null>(null);
  const ref = useRef(null);

  const settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
        },
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Box ref={ref} pos="relative" component="section" mt="3rem" px="md">
        <Title order={2} size="h1" mb="md" className="text-[24px] sm:text-[36px]">
          04｜循環の証明：起業者たち
        </Title>
        <Text size="lg" fw={700} mb="xl">
          ”挑戦”が”支援者”に変わる。<br />
          Dot.A経済圏から、既に４社の起業が生まれています。
        </Text>
        <ActionIcon
          variant="light"
          size="lg"
          onClick={() => sliderRef.current?.slickPrev()}
          style={{ position: "absolute", left: rem(-20), top: "50%", transform: "translateY(-50%)", zIndex: 10 }}
        >
          <IoIosArrowBack size={24} />
        </ActionIcon>
        <Slider ref={sliderRef} {...settings}>
          {members.map((member) => (
            <Box key={member.id} px="md">
              <Stack align="center">
                <Paper bg="white" shadow="sm" w="100%" style={{ overflow: "hidden" }}>
                  <Box pos="relative" h={400}>
                    <Image
                      src={member.imageSrc}
                      alt={member.name}
                      fill
                      style={{ objectFit: "cover" }}
                    />
                  </Box>
                </Paper>
                <Text size="sm" fw={500} c="gray.6" ta="center">
                  {member.name}
                </Text>
                <Text size="sm" ta="center">
                  {member.company}（{member.position}）
                </Text>
                <Text size="md" fw={700} c="gray.9" ta="center">
                  {member.catchphrase}
                </Text>
              </Stack>
            </Box>
          ))}
        </Slider>

        <ActionIcon
          variant="light"
          size="lg"
          onClick={() => sliderRef.current?.slickNext()}
          style={{ position: "absolute", right: rem(-20), top: "50%", transform: "translateY(-50%)", zIndex: 10 }}
        >
          <IoIosArrowForward size={24} />
        </ActionIcon>
      </Box>
    </MotionDiv>
  );
};

export default MembersSection;
