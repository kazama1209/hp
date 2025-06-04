'use client';

import Link from 'next/link';
import { FaTiktok, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import {
  Box,
  Container,
  Group,
  Stack,
  Text
} from '@mantine/core';

const navLinks1 = [
  { href: '/about', label: 'About' },
  { href: '/service', label: 'Service' },
  { href: '/news', label: 'News' },
];

const navLinks2 = [
  { href: '/recruit', label: 'Reqruit' },
  { href: '/contact', label: 'Contact' },
];

const socialLinks = [
  { href: 'https://twitter.com/', icon: FaXTwitter, label: 'X（旧Twitter）' },
  { href: 'https://www.tiktok.com/', icon: FaTiktok, label: 'TikTok' },
  { href: 'https://www.instagram.com/', icon: FaInstagram, label: 'Instagram' },
];

export default function Footer() {
  return (
    <Box component="footer" bg="black" py="xl" pos="relative">
  <Container size="lg">
    <Group
      justify="space-between"
      align="flex-start"
      wrap="wrap"
      gap="xl"
    >
      <Stack align="flex-start" gap="sm">
        <Text size="sm" c="gray.3">
          株式会社Dot.A
          <br />
          〒160-0023 東京都新宿区西新宿6-15-1
          <br />
          セントラルパークタワー・ラ・トゥール新宿
        </Text>
      </Stack>

      <Stack align="flex-end" gap="lg">
        <Group gap="lg" wrap="wrap" justify="flex-end">
          {[navLinks1, navLinks2].map((group, i) => (
            <Group key={i} gap="lg">
              {group.map(({ href, label }) => (
                <Link key={href} href={href}>
                  <Text
                    size="lg"
                    fw={500}
                    className="relative cursor-pointer text-white hover:text-white after:absolute after:left-0 after:bottom-[-2px] after:h-[2px] after:w-0 after:bg-white after:transition-all after:duration-300 hover:after:w-full"
                  >
                    {label}
                  </Text>
                </Link>
              ))}
            </Group>
          ))}
        </Group>

        <Group gap="md" justify="flex-end">
          {socialLinks.map(({ href, icon: Icon, label }) => (
            <Link
              key={href}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-2 text-white hover:text-white"
            >
              <Icon className="text-2xl" />
              <Text size="sm" className="hidden md:block" c="white">
                {label}
              </Text>
            </Link>
          ))}
        </Group>

        <Text size="xs" c="gray.4" ta="right">
          © Dot.A,Inc. {new Date().getFullYear()}
        </Text>
      </Stack>
    </Group>
  </Container>
</Box>

  );
}
