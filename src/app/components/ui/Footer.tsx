'use client';

import Link from 'next/link';
import { FaTiktok, FaInstagram } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import {
  Box,
  Container,
  Text,
} from '@mantine/core';

const navLinks1 = [
  { href: '/service', label: 'Service' },
  { href: '/company', label: 'Company' },
  { href: '/business', label: 'Business' },
  { href: '/murisapo', label: 'ムリサポ™︎' },
];

const navLinks2 = [
  { href: '/news', label: 'News & Topics' },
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
        <div className="flex flex-col items-center text-center gap-8 sm:flex-row sm:items-start sm:justify-between sm:text-left">
          <div className="flex flex-col items-center text-center gap-2 sm:items-start sm:text-left">
            <Text size="sm" c="gray.3">
              株式会社Dot.A
              <br />
              〒160-0023 東京都新宿区西新宿6-15-1
              <br />
              セントラルパークタワー・ラ・トゥール新宿
            </Text>
          </div>

          <div className="flex flex-col items-center text-center gap-6 sm:items-end sm:text-right">
            <div className="flex flex-wrap justify-center sm:justify-end gap-6">
              {[navLinks1, navLinks2].map((group, i) => (
                <div key={i} className="flex gap-4 flex-wrap justify-center sm:justify-end">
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
                </div>
              ))}
            </div>

            <div className="flex gap-4 justify-center sm:justify-end">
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
            </div>

            <Text size="xs" c="gray.4">
              © Dot.A,Inc. {new Date().getFullYear()}
            </Text>
          </div>
        </div>
      </Container>
    </Box>
  );
}
