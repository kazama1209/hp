'use client';

import { Button } from '@mantine/core';
import { FaLine } from 'react-icons/fa';
import { PiCursorClick } from 'react-icons/pi';

const LINE_GREEN = '#00C300';

export default function LineContactButton() {
  return (
    <Button
      component="a"
      href="https://line.me/R/ti/p/XXXXXXXX"
      target="_blank"
      rel="noopener noreferrer"
      leftSection={<FaLine size={16} />}
      rightSection={<PiCursorClick size={16} />}
      size="md"
      px="lg"
      style={{
        backgroundColor: LINE_GREEN,
        color: 'white',
        fontWeight: 700,
        boxShadow: '0 4px 12px rgba(0, 195, 0, 0.3)',
      }}
    >
      LINEで気軽に相談
    </Button>
  );
}
