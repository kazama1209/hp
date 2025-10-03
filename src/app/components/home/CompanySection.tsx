'use client';

import Image from 'next/image';
import Link from 'next/link';
import {
  useMantineTheme,
  Box,
  Container,
  Group,
  Stack,
  Text,
  Title,
} from '@mantine/core';
import { useMediaQuery } from '@mantine/hooks';
import { motion } from 'framer-motion';
import { IoIosArrowForward } from 'react-icons/io';

const MotionDiv = motion.div;

const CompanySection = () => {
  const theme = useMantineTheme();
  const isDesktop = useMediaQuery(`(min-width: ${theme.breakpoints.md})`);

  return (
    <Box
      component="section"
      pt="4rem"
      pb="7rem"
      pos="relative"
      style={{ overflow: 'hidden' }}
      bg="gray.0"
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
          Company
        </Text>
      )}

      <Container
        size="lg"
        style={{
          position: 'relative',
          zIndex: 1,
          marginTop: isDesktop ? '6rem' : undefined,
        }}
      >
        <Group
          align="start"
          justify="space-between"
          wrap="wrap"
          gap="xl"
          px="md"
        >
          {/* Motion Image Area */}
          <MotionDiv
            style={{ width: isDesktop ? '50%' : '100%' }}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
          >
            <Box
              pos="relative"
              w="100%"
              h={{ base: 300, md: 400 }}
              style={{ overflow: 'hidden' }}
              className="group"
            >
              <Box
                component="div"
                style={{
                  position: 'absolute',
                  inset: 0,
                  transition: 'transform 0.4s ease',
                }}
                className="group-hover:scale-105"
              >
                <Image
                  src="/images/home/company.jpg"
                  alt="Company Image"
                  fill
                  className="object-cover"
                  style={{
                    boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
                  }}
                />
              </Box>
            </Box>
          </MotionDiv>

          {/* Motion Text Area */}
          <MotionDiv
            style={{ width: isDesktop ? '45%' : '100%', textAlign: isDesktop ? 'center' : 'center' }}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: 'easeOut', delay: 0.2 }}
          >
            <Stack gap="xs">
              <Title order={1} fz={{ base: 32, md: 48 }}>
                Company
              </Title>
              <Title order={3} fz="md" c="gray.6">
                会社概要
              </Title>
              <Text fw="bold" fz={{ base: 24, md: 32 }} lh="1.6" c="red">
                選ぶ。つながる。ひろがる。
              </Text>
              <Text fz={{ base: 14, md: 16 }} lh="1.6">
                Dot.A が目指すのは、ひとりの挑戦が誰かの道しるべとなり、やがて“支援する側”へと循環していく経済圏。
              </Text>
              <Text fz={{ base: 14, md: 16 }} lh="1.6">
                自分の “Want” を選び取れる時代にこそ、仲間と仕組みで未来を創る必要がある。Dot.A は、自立・共創・拡張をテーマに若者たちの選択を支えるプラットフォームであり続けます。
              </Text>

              <Box mt="lg">
                <Text
                  component={Link}
                  href="/company"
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
            </Stack>
          </MotionDiv>
        </Group>
      </Container>
    </Box>
  );
};

export default CompanySection;
