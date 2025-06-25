'use client';

import { useCallback } from 'react';
import type { Container, Engine } from 'tsparticles-engine';
import Particles from 'react-tsparticles';
import { loadSlim } from 'tsparticles-slim';
import { BUBBLE_COLORS } from '../../constants/colors';

export default function ParticlesBackground() {
  const particlesInit = useCallback(async (engine: Engine) => {
    await loadSlim(engine);
  }, []);

  const particlesLoaded = useCallback(async (container: Container | undefined) => {
    console.log(container);
  }, []);

  return (
    <Particles
      id="tsparticles"
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        zIndex: -1,
        pointerEvents: 'none',
        transform: 'translate3d(0, 0, 0)', 
        WebkitTransform: 'translate3d(0, 0, 0)',
        willChange: 'transform',
      }}
      init={particlesInit}
      loaded={particlesLoaded}
      options={{
        fullScreen: { enable: true },
        background: { color: { value: '#ffffff' } },
        particles: {
          number: {
            value: 2,
            density: { enable: true, area: 800 },
          },
          color: {
            value: Object.values(BUBBLE_COLORS),
          },
          shape: {
            type: 'circle',
          },
          size: {
            value: { min: 80, max: 160 },
            animation: {
              enable: true,
              speed: 2,
              minimumValue: 5,
              sync: false,
            },
          },
          opacity: {
            value: 0.5,
            animation: {
              enable: true,
              speed: 0.5,
              minimumValue: 0.2,
              sync: false,
            },
          },
          move: {
            enable: true,
            speed: 0.6,
            direction: 'none',
            random: true,
            straight: false,
            outModes: {
              default: 'out',
            },
          },
        },
        detectRetina: true,
      }}
    />

  );
}
