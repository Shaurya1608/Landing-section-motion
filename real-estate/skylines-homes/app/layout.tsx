import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Verane — Invest in Skyline',
  description:
    'Discover remarkable homes and towers set over a calm lit harbor, from quiet garden villas to lofty sky suites with sweeping views.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://images.higgs.ai" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://d8j0ntlcm91z4.cloudfront.net" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>{children}</body>
    </html>
  );
}
