'use client';

import { Container } from '@mantine/core';
import ParticlesBackground from '../components/ui/ParticlesBackground';
import HistroySection from '../components/company/HistorySection';
import InformationSection from '../components/company/InformationSection';
import ClientSection from '../components/company/ClientSections';
import AddressSection from '../components/company/AddressSection';

export default function CompanyHistoryTimeline() {
  return (
    <>
      <ParticlesBackground />
      <Container pos="relative" size="lg" py="xl">
        <HistroySection />
        <InformationSection />
        <ClientSection />
        <AddressSection />
      </Container>
    </>
  );
}
