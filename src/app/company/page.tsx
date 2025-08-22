'use client';

import { Container } from '@mantine/core';
import ParticlesBackground from '../components/ui/ParticlesBackground';
import PageTitle from '../components/ui/PageTitle';
import HistroySection from '../components/company/HistorySection';
import InformationSection from '../components/company/InformationSection';
import ClientSection from '../components/company/ClientSections';
import AddressSection from '../components/company/AddressSection';
import ContactBanner from '../components/ui/ContactBanner';

export default function CompanyPage() {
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
      <ContactBanner />
    </>
  );
}
