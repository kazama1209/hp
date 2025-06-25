'use client';

import { Box } from '@mantine/core';

export default function HeroSection() {
  return (
    <Box pos="relative" h="100vh">
      {/* 背景動画 */}
      <video
        autoPlay
        muted
        loop
        playsInline
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          zIndex: -1,
        }}
      >
        <source src="/videos/home/hero.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>
    </Box>
  );
}
