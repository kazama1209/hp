'use client';

import { FaComments } from 'react-icons/fa';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCoverflow, Pagination, Autoplay } from 'swiper/modules';
import Image from 'next/image';
import { Box, Group, Card, Title, Text } from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import 'swiper/css';
import 'swiper/css/effect-coverflow';
import 'swiper/css/pagination';
import { motion } from 'framer-motion';

const MotionDiv = motion.div;

const memberVoices = [
  {
    image: '/images/recruit/member1.jpg',
    role: 'インターン生の声（実名）',
    message: '営業やったら自分の変化に気づけた',
  },
  {
    image: '/images/recruit/member2.jpg',
    role: '起業者の声（子会社代表）',
    message: '1人で挑む怖さより、支えてくれる環境があった',
  },
  {
    image: '/images/recruit/member3.jpg',
    role: '正社員の声',
    message: '挑戦が日常にある。決裁スピードも早い',
  },
  {
    image: '/images/recruit/member4.jpg',
    role: '新卒の声',
    message: '自分の成長を実感できる環境がここにある',
  },
  {
    image: '/images/recruit/member5.jpg',
    role: '中途社員の声',
    message: '前職では得られなかった裁量とスピード感がある',
  },
  {
    image: '/images/recruit/member6.jpg',
    role: 'エンジニアの声',
    message: '技術的な挑戦を歓迎してくれる文化が魅力です',
  },
  {
    image: '/images/recruit/member7.jpg',
    role: 'マネージャーの声',
    message: 'メンバーの成長が組織の成長につながる実感がある',
  },
];

export default function MemberVoicesSection() {
  const isMobile = useMediaQuery('(max-width: 640px)');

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
          <Title order={2} size="h1" className="text-[24px] sm:text-[36px]">リアルボイス：在籍メンバーの声</Title>
        </Group>

        <Swiper
          loop={true}
          effect="coverflow"
          grabCursor={true}
          centeredSlides={true}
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
                overflow: 'hidden', // ★個別スライドもはみ出し防止
                borderRadius: '12px', // ★角丸を効かせるとさらに自然
              }}
            >
              <Card
                shadow="sm"
                radius="md"
                withBorder
                style={{
                  backgroundColor: 'white',
                  color: 'black',
                  height: '100%',
                  display: 'flex',
                  flexDirection: 'column',
                  overflow: 'hidden', // ★カード自体でも切り落とし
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
