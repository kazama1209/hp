'use client';

import { useRef, useState, useEffect } from 'react';
import { Box, ActionIcon, Slider, Group } from '@mantine/core';
import { FaVolumeUp, FaVolumeMute } from 'react-icons/fa';

export default function HeroSection() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [volume, setVolume] = useState(0);

  useEffect(() => {
    if (videoRef.current) {
      videoRef.current.volume = volume;
      videoRef.current.muted = volume === 0;
    }
  }, [volume]);

  const toggleMute = () => {
    setVolume((prev) => (prev === 0 ? 0.5 : 0));
  };

  const handleVolumeChange = (val: number) => {
    setVolume(val / 100);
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
        <source src="/videos/home/hero-sp.mp4" type="video/mp4" media="(max-width: 767px)" />
        <source src="/videos/home/hero-pc.mp4" type="video/mp4" media="(min-width: 768px)" />
      </video>

      {/* 音量コントロール */}
      <Box pos="absolute" bottom={24} right={24} style={{ zIndex: 2 }}>
        <Group gap="xs">
          <ActionIcon
            onClick={toggleMute}
            variant="filled"
            color="gray"
            radius="xl"
            size="lg"
          >
            {volume === 0 ? <FaVolumeMute size={18} /> : <FaVolumeUp size={18} />}
          </ActionIcon>

          <Slider
            value={volume * 100}
            onChange={handleVolumeChange}
            min={0}
            max={100}
            w={100}
            step={1}
            styles={{ thumb: { display: 'none' } }}
          />
        </Group>
      </Box>
    </Box>
  );
}
