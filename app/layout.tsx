import type { Metadata, Viewport } from 'next';
import { globalStyles } from './styles';

export const metadata: Metadata = {
  title: 'ATPY. — Aditya Trias Putra Yanuar | Instrument & Control Engineer',
  description:
    'Neo-brutalist portfolio of Aditya Trias Putra Yanuar, an Instrument & Control Engineer specialising in PLC/SCADA automation, embedded systems, PCB design, instrumentation, and computer vision.'
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Press+Start+2P&family=Silkscreen:wght@400;700&family=VT323&display=swap"
          rel="stylesheet"
        />
        <style dangerouslySetInnerHTML={{ __html: globalStyles }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
