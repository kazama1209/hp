'use client';

import {
  Box,
  Burger,
  Container,
  Drawer,
  Group,
  Stack,
  Text,
} from '@mantine/core';
import { useDisclosure } from '@mantine/hooks';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useState, useEffect } from 'react';

const links = [
  { href: '/service', label: 'Service' },
  { href: '/company', label: 'Company' },
  { href: '/business', label: 'Business' },
  { href: '/murisapo', label: 'ムリサポ™︎' },
  { href: '/news', label: 'News & Topics' },
  { href: '/recruit', label: 'Recruit' },
  { href: '/contact', label: 'Contact' },
];

export default function Header() {
  const [opened, { toggle, close }] = useDisclosure(false);
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const [hoveredHref, setHoveredHref] = useState<string | null>(null);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  const getUnderlineClass = (href: string) => {
    const isHovered = hoveredHref === href;
    const isCurrent = mounted && isActive(href);

    if (isHovered) return 'after:w-full';
    if (hoveredHref && !isHovered) return 'after:w-0';
    return isCurrent ? 'after:w-full' : 'after:w-0';
  };

  return (
    <Box component="header" bg="transparent" py="md" pos="relative" style={{ zIndex: 50 }}>
      <Container size="lg" px="md">
        <Group justify="space-between" align="center">
          <Link href="/" passHref>
            <Image src="/images/common/logo.png" alt="Dot.A,Inc. Logo" width={60} height={20} />
          </Link>

          <Group gap="lg" visibleFrom="md">
            {links.map((link) => (
              <Link key={link.href} href={link.href}>
                <Text
                  component="span"
                  fw={700}
                  size="lg"
                  c="black"
                  className={`relative cursor-pointer no-underline after:absolute after:left-0 after:bottom-[-2px] after:h-[2px] after:bg-black after:transition-all after:duration-300 ${getUnderlineClass(link.href)}`}
                  onMouseEnter={() => setHoveredHref(link.href)}
                  onMouseLeave={() => setHoveredHref(null)}
                >
                  {link.label}
                </Text>
              </Link>
            ))}
          </Group>

          <Box hiddenFrom="md">
            <Burger opened={opened} onClick={toggle} size="md" aria-label="Toggle navigation" />
          </Box>
        </Group>
      </Container>

      <Drawer
        opened={opened}
        onClose={close}
        padding="xl"
        size="100%"
        withCloseButton={false}
        zIndex={100}
      >
        <Box pos="absolute" top={20} right={20}>
          <button onClick={close} className="text-black text-2xl">
            ×
          </button>
        </Box>

        <Stack align="center" gap="xl" justify="center" h="100%">
          {links.map((link) => (
            <Link key={link.href} href={link.href} passHref>
              <Text
                fw={700}
                size="xl"
                c="black"
                onClick={close}
                className={`relative cursor-pointer after:absolute after:left-0 after:bottom-[-2px] after:h-[2px] after:bg-black after:transition-all after:duration-300 ${getUnderlineClass(link.href)}`}
                onMouseEnter={() => setHoveredHref(link.href)}
                onMouseLeave={() => setHoveredHref(null)}
                component="span"
              >
                {link.label}
              </Text>
            </Link>
          ))}
        </Stack>
      </Drawer>
    </Box>
  );
}
