'use client';

import { Container } from '@mantine/core';
import ParticlesBackground from '../components/ui/ParticlesBackground';
import PageTitle from '../components/ui/PageTitle';
import FirstMessageSection from '../components/recruit/FirstMessageSection';
import HeroSection from '../components/recruit/HeroSection';
import CareerSection from '../components/recruit/CareerSection';
import MemberVoicesSection from '../components/recruit/MemberVoicesSection';
import CareerStepSection from '../components/recruit/CareerStepSection';
import QASection from '../components/recruit/QASection';
import ApplySection from '../components/recruit/ApplySection';
import LastMessageSection from '../components/recruit/LastMessageSection';

export default function BusinessPage() {
  return (
    <>
      <ParticlesBackground />
      <Container pos="relative" size="lg" py="xl">
        <PageTitle title="Recruit" subtitle="採用" />
        <FirstMessageSection />
        <HeroSection />
        <CareerSection />
        <MemberVoicesSection />
        <CareerStepSection />
        <QASection />
        <ApplySection />
        <LastMessageSection />
      </Container>
    </>
  );
}
