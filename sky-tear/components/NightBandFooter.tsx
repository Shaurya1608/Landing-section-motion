'use client';

import React from 'react';
import TearCanvas from './TearCanvas';
import { SITE_ASSETS } from '@/config/siteConfig';

export default function NightBandFooter() {
  return (
    <>
      <section
        className="night-band"
        id="nightSection"
        style={{ backgroundImage: `url('${SITE_ASSETS.nightTopImage}')` }}
      >
        <TearCanvas
          topImageUrl={SITE_ASSETS.nightTopImage}
          revealImageUrl={SITE_ASSETS.nightRevealImage}
          overlayCutoutUrl={null}
          mode="vertical-split"
          tearLife={3.6}
          ariaLabel="Interactive torn day to midnight horizon"
        />

        <div className="night-overlay">
          <h2 className="night-headline serif-display mask-trigger" id="nightHeadline">
            <span className="line-mask">
              <span className="line-mask-inner">One Operating System.</span>
            </span>
            <span className="line-mask">
              <span className="line-mask-inner">Zero SaaS Glue.</span>
            </span>
          </h2>

          <div className="night-bottom">
            <p className="night-copy">
              Discover businesses, scrape real buying signals, pitch with safety-gated AI, and
              deliver client projects inside Lumen Nexora.
            </p>
            <a href="#heroSection" className="btn-white-cta">
              Start Your Workspace
            </a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <div>&copy; 2026 Lumen Nexora &middot; Unified Business OS &amp; Outbound Growth Platform</div>
        <div className="footer-links">
          <a href="#lifecycleSection">Outbound</a>
          <span>&middot;</span>
          <a href="#featuresSection">Lead CRM</a>
          <span>&middot;</span>
          <a href="#featuresSection">Client Portal</a>
          <span>&middot;</span>
          <a href="#architectureSection">Architecture</a>
        </div>
      </footer>
    </>
  );
}
