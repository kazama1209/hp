'use client';

import { Box, rem } from '@mantine/core';

type SmartphoneVideoProps = {
  videoSrc: string;
  alt?: string;
};

export default function SmartphoneVideo({ videoSrc, alt = 'Video preview' }: SmartphoneVideoProps) {
  return (
    <Box
      style={{
        width: rem(320),
        height: rem(640),
        backgroundColor: '#000',
        borderRadius: rem(48),
        padding: rem(16),
        position: 'relative',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.4)',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
      }}
    >
      {/* ノッチ・スピーカー・カメラ */}
      <Box
        style={{
          position: 'absolute',
          top: rem(12),
          left: '50%',
          transform: 'translateX(-50%)',
          width: rem(100),
          height: rem(20),
          backgroundColor: '#111',
          borderRadius: rem(10),
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: rem(6),
          zIndex: 2,
        }}
      >
        {/* カメラ */}
        <Box
          style={{
            width: rem(8),
            height: rem(8),
            borderRadius: '50%',
            backgroundColor: '#222',
          }}
        />
        {/* スピーカー */}
        <Box
          style={{
            width: rem(40),
            height: rem(4),
            borderRadius: rem(2),
            backgroundColor: '#222',
          }}
        />
      </Box>

      {/* ディスプレイ領域 */}
      <Box
        style={{
          flex: 1,
          borderRadius: rem(28),
          overflow: 'hidden',
          position: 'relative',
          marginTop: rem(24),
          marginBottom: rem(20),
        }}
      >
        <video
          src={videoSrc}
          autoPlay
          muted
          loop
          playsInline
          aria-label={alt}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
          }}
        />
      </Box>

      {/* ホームバー */}
      <Box
        style={{
          width: rem(80),
          height: rem(6),
          backgroundColor: '#333',
          borderRadius: rem(3),
          alignSelf: 'center',
          marginBottom: rem(8),
        }}
      />
    </Box>
  );
}
