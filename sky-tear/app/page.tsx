'use client';

import React, { useEffect } from 'react';
import HeroSection from '@/components/HeroSection';
import IntroLogosSection from '@/components/IntroLogosSection';
import FeaturesSection from '@/components/FeaturesSection';
import ComparisonSection from '@/components/ComparisonSection';
import NightBandFooter from '@/components/NightBandFooter';

export default function HomePage() {
  useEffect(() => {
    const targets = [
      document.getElementById('proofRow'),
      document.getElementById('introHeadline'),
      document.getElementById('featuresSection'),
      document.getElementById('architectureSection'),
      document.getElementById('nightHeadline'),
    ].filter((el): el is HTMLElement => Boolean(el));

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('in-view'));
      return;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in-view');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    targets.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <main className="page-sheet">
      <HeroSection />
      <IntroLogosSection />
      <FeaturesSection />
      <ComparisonSection />
      <NightBandFooter />
    </main>
  );
}
