'use client';

import { Container } from '@mantine/core';
import ParticlesBackground from '../components/ui/ParticlesBackground';
import PageTitle from '../components/ui/PageTitle';
import FirstMessageSection from '../components/business/FirstMessageSection';
import IntroductionSection from '../components/business/IntroductionSection';
import DomainsSection from '../components/business/DomainsSection';
import FlowSection from '../components/business/FlowSection';
import MembersSection from '../components/business/MembersSection';
import FactsSection from '../components/business/FactsSection';
import LastMessageSection from '../components/business/LastMessageSection';
import ContactBanner from '../components/ui/ContactBanner';

export default function BusinessPage() {
  return (
    <>
      <ParticlesBackground />
      <Container pos="relative" size="lg" py="xl">
        <PageTitle title="Business" subtitle="ビジネス" />
        <FirstMessageSection />
        <IntroductionSection />
        <DomainsSection />
        <FlowSection />
        <MembersSection />
        <FactsSection />
        <LastMessageSection />
      </Container>
      <ContactBanner />
    </>
  );
}
