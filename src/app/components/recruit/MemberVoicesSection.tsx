'use client';

import { useEffect, useState, useRef } from 'react';
import { FaComments } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';
import Image from 'next/image';
import { Box, Group, Card, Title, Text } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { motion } from 'framer-motion';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';

const MotionDiv = motion.div;

const memberVoices = [
  {
    image: '/images/recruit/member1.jpg',
    role: 'S.S（23年卒）',
    message:
      '「フリーターの頃より、今は毎日がちょっと楽しい。挑戦するのも悪くないと思えるようになった。」',
  },
  {
    image: '/images/recruit/member2.jpg',
    role: 'H.W（経済学部2年）',
    message: '「営業も、マーケも。どんな形でも挑戦できる場所がここにある。」',
  },
  {
    image: '/images/recruit/member3.jpg',
    role: 'N.K（理工学部3年）',
    message:
      '「“理系だから院に進む”と決めつけていた自分に、選択肢と経験の広さを教えてくれた。」',
  },
  {
    image: '/images/recruit/member4.jpg',
    role: 'S.K(教育学部2年）',
    message:
      '「人の成長に関わりたい。その気持ちは変わらない。インターンで学んでる経験が、将来にもつながっている。」',
  },
  {
    image: '/images/recruit/member5.jpg',
    role: 'M.A（2部国際学部3年）',
    message: '「“夜間”という言葉に負い目を感じていた。でも、自分がどう動くかで道は変わる。」',
  },
  {
    image: '/images/recruit/member6.jpg',
    role: 'R.T（経済学部3年）',
    message: '「誰にも負けない圧倒的なガクチカ。」',
  },
  {
    image: '/images/recruit/member7.jpg',
    role: 'R.O（経営学部3年）',
    message:
      '「女性が自分らしく挑戦できる。学歴や肩書きよりも、姿勢を見てくれる場所。」',
  },
];

export default function MemberVoicesSection() {
  const isMobile = useMediaQuery('(max-width: 640px)');
  const [maxHeight, setMaxHeight] = useState<number>(0);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const heights = cardRefs.current
      .map((el) => el?.offsetHeight ?? 0)
      .filter((h) => h > 0);
    const max = Math.max(...heights);
    if (max > 0) setMaxHeight(max);
  }, []);

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      viewport={{ once: true, amount: 0.2 }}
    >
      <Box component="section" py="lg" px="md">
        <Group justify="center" gap="xs" mb="xs">
          {!isMobile && <FaComments size={28} />}
          <Title order={2} size="h1" className="text-[24px] sm:text-[36px]">
            リアルボイス：在籍メンバーの声
          </Title>
        </Group>

        <Swiper
          loop
          effect="coverflow"
          grabCursor
          centeredSlides
          slidesPerView="auto"
          spaceBetween={10}
          autoplay={{
            delay: 3000,
            disableOnInteraction: false,
          }}
          coverflowEffect={{
            rotate: 20,
            stretch: 0,
            depth: 150,
            modifier: 1,
            slideShadows: false,
          }}
          modules={[EffectCoverflow, Pagination, Autoplay]}
          className="mySwiper"
          style={{
            overflow: 'hidden',
            padding: '1rem 0',
          }}
        >
          {memberVoices.map((memberVoice, index) => (
            <SwiperSlide
              key={index}
              style={{
                width: '300px',
                padding: '0.5rem',
                overflow: 'hidden',
                borderRadius: '12px',
              }}
            >
              <Card
                ref={(el) => {
                  cardRefs.current[index] = el;
                }}
                shadow="sm"
                radius="md"
                withBorder
                style={{
                  backgroundColor: 'white',
                  color: 'black',
                  height: maxHeight ? `${maxHeight}px` : 'auto',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden',
                }}
              >
                <Card.Section>
                  <Image
                    src={memberVoice.image}
                    alt={memberVoice.role}
                    width={300}
                    height={360}
                    style={{
                      objectFit: 'cover',
                      width: '100%',
                      height: 360,
                    }}
                  />
                </Card.Section>

                <Box p="sm" style={{ flexGrow: 1 }}>
                  <Text size="sm" c="dimmed" ta="center">
                    {memberVoice.role}
                  </Text>
                  <Text size="md" fw={500} ta="center" mt="0.3rem">
                    {memberVoice.message}
                  </Text>
                </Box>
              </Card>
            </SwiperSlide>
          ))}
        </Swiper>
      </Box>
    </MotionDiv>
  );
}
