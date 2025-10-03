'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  useMantineTheme,
  Box,
  Container,
  Stack,
  Text,
  Title,
  ScrollArea,
  Group,
  Divider,
} from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { motion } from 'framer-motion';
import { IoIosArrowForward } from 'react-icons/io';

const MotionDiv = motion.div;

const slides = [
  {
    number: '1',
    title: '起業支援・経営サポート事業',
    subtitle: '──「挑戦のハードルを下げる」ための、リアルな起業支援。アイデア・組織・CFまで、ゼロから伴走。',
    image: '/images/home/management-support.png',
  },
  {
    number: '2',
    title: '組織改革・社内コンサルティング事業',
    subtitle: '──経済圏を支える中小企業の“内側”に入り込み、経営者と共に育成・仕組み・戦略を再構築。',
    image: '/images/home/org-consulting.jpg',
  },
  {
    number: '3',
    title: 'キャリア支援・就活コンサルティング事業',
    subtitle: '──就活から逆算した、若者の“自己定義”支援。ムリサポで面接・ES・価値観までフルサポート。',
    image: '/images/home/career-consulting.png',
  },
  {
    number: '4',
    title: '営業支援 × 育成モデル推進事業',
    subtitle: '──“売る”を通じて“育てる”。商材を活かした営業育成プログラムで、成果と成長を両立。',
    image: '/images/home/sales-promotion.png',
  },
  {
    number: '5',
    title: 'SNSマーケティング × 若手教育事業',
    subtitle: '──DM部隊やインスタ運用を通じた、Z世代向け実践型教育。SNSを“売れる場”だけでなく“学べる場”に。',
    image: '/images/home/sns-marketing.png',
  },
  {
    number: '6',
    title: 'D2C・事業開発支援事業（過去事例含む）',
    subtitle: '──シャンプー・電子シーシャなどD2C事業の開発＆譲渡実績。ブランド設計から収益化まで、事業づくりのリアルを共有。',
    image: '/images/home/d2c.png',
  },
];

const BusinessSection = () => {
  const theme = useMantineTheme();
  const isDesktop = useMediaQuery(`(min-width: ${theme.breakpoints.md})`);

  return (
    <Box
      component="section"
      pt="4rem"
      pb="7rem"
      pos="relative"
      style={{ overflow: 'hidden' }}
    >
      {/* 背景テキスト */}
      {isDesktop && (
        <Text
          fw={900}
          fz={{ base: 80, sm: 240 }}
          c="gray.5"
          style={{
            position: 'absolute',
            top: '0.5rem',
            left: '0.5rem',
            whiteSpace: 'nowrap',
            pointerEvents: 'none',
            opacity: 0.1,
            zIndex: 0,
            lineHeight: 1,
          }}
        >
          Business
        </Text>
      )}

      <Container size="lg" style={{ position: 'relative', zIndex: 1, marginTop: isDesktop ? '6rem' : undefined }}>
        <Group align="start" justify="space-between" wrap="wrap" gap="xl" px="md">
          {/* Motion テキストエリア */}
          <MotionDiv
            style={{ width: isDesktop ? '45%' : '100%', textAlign: 'center' }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <Stack gap="xs">
              <Title order={1} fz={{ base: 32, md: 48 }}>
                Business
              </Title>
              <Title order={3} fz="md" c="gray.6">
                事業紹介
              </Title>
              <Text fw="bold" fz={{ base: 24, md: 32 }} lh="1.6" c="red">
                選ぶ、育つ、そして、つなげる。
              </Text>
              <Text fz={{ base: 14, md: 16 }} lh="1.6">
                “自分の人生を、自分でデザインする時代”に。Dot.A は挑戦と成長の伴走者であり、その先にある次の誰かの“支援者”を生み出す、土壌でもあります。
              </Text>
              <Text fz={{ base: 14, md: 16 }} lh="1.6">
                就活・採用・教育・キャリア── 若者の“最初の一歩”に、仕組みと仲間で寄り添う。それが Dot.A の支援型プラットフォームです。
              </Text>

              {isDesktop && (
                <Box>
                  <Text
                    component={Link}
                    href="/business"
                    fw="bold"
                    fz="lg"
                    c="black"
                    className="group no-underline focus:outline-none"
                    style={{
                      position: 'relative',
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.5rem',
                      textDecoration: 'none',
                    }}
                  >
                    <span className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all after:duration-300 group-hover:after:w-full">
                      View More
                    </span>
                    <IoIosArrowForward className="text-lg" />
                  </Text>
                </Box>
              )}
            </Stack>
          </MotionDiv>

          {/* Motion 画像エリア */}
          <MotionDiv
            style={{ width: isDesktop ? '50%' : '100%' }}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
          >
            <ScrollArea h={600} type="always" scrollbarSize={8} px="xs">
              <Stack gap="xl">
                {slides.map((slide, index) => (
                  <Box key={slide.number}>
                    <Group align="flex-end" gap="md" mb="md">
                      <Group gap="xs" align="flex-end">
                        <Text fz={32} fw={700} c="red.6" lh={1}>
                          {slide.number}.
                        </Text>
                        <Title order={3} m={0}>
                          {slide.title}
                        </Title>
                      </Group>
                      <Text fz="sm" c="gray.6">
                        {slide.subtitle}
                      </Text>
                    </Group>

                    <Box pos="relative" w="100%" h={300}>
                      <Image src={slide.image} alt={slide.title} fill className="object-cover" />
                    </Box>

                    {index < slides.length - 1 && <Divider my="lg" />}
                  </Box>
                ))}
              </Stack>
            </ScrollArea>

            {!isDesktop && (
              <Box mt="lg" ta="center">
                <Text
                  component={Link}
                  href="/business"
                  fw="bold"
                  fz="lg"
                  c="black"
                  className="group no-underline focus:outline-none"
                  style={{
                    position: 'relative',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '0.5rem',
                    textDecoration: 'none',
                  }}
                >
                  <span className="relative after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[2px] after:w-0 after:bg-black after:transition-all after:duration-300 group-hover:after:w-full">
                    View More
                  </span>
                  <IoIosArrowForward className="text-lg" />
                </Text>
              </Box>
            )}
          </MotionDiv>
        </Group>
      </Container>
    </Box>
  );
};

export default BusinessSection;
