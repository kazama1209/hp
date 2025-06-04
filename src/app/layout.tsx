'use client';

import '@mantine/core/styles.css';
import { MantineProvider } from '@mantine/core';
import '../styles/globals.css';
import Header from './components/ui/Header';
import Footer from './components/ui/Footer';

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <MantineProvider defaultColorScheme="light">
          <Header />
          {children}
          <Footer />
        </MantineProvider>
      </body>
    </html>
  );
}
