'use client';

import { Container } from '@mantine/core';
import PageTitle from '../components/ui/PageTitle';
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
        <PageTitle title="Company" subtitle="会社概要" />
        <HistroySection />
        <InformationSection />
        <ClientSection />
        <AddressSection />
      </Container>
    </>
  );
}
