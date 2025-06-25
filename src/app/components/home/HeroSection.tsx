'use client';

import { useRef, useState } from 'react';
import { Box, ActionIcon } from '@mantine/core';
import { FaVolumeUp, FaVolumeMute } from 'react-icons/fa';

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isMuted, setIsMuted] = useState(true);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  return (
    <Box pos="relative" h="100vh">
      {/* 背景動画 */}
      <video
        ref={videoRef}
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

      {/* 音量ボタン */}
      <ActionIcon
        onClick={toggleMute}
        variant="filled"
        color="gray"
        radius="xl"
        size="lg"
        style={{
          position: 'absolute',
          bottom: 24,
          right: 24,
          zIndex: 2,
          opacity: 0.85,
        }}
      >
        {isMuted ? <FaVolumeMute size={18} /> : <FaVolumeUp size={18} />}
      </ActionIcon>
    </Box>
  );
}
