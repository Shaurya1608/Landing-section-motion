'use client';

import React from 'react';
import { ARCHITECTURE_PILLARS } from '@/config/siteConfig';

const DETERMINISTIC_SIGNALS = [
  'NO_ONLINE_BOOKING',
  'NO_ANALYTICS',
  'RUNNING_ADS',
  'NO_WHATSAPP_WIDGET',
  'HAS_CAREERS_PAGE',
  'NO_MOBILE_VIEWPORT',
  'TECH_STACK',
];

export default function ComparisonSection() {
  return (
    <section className="arch-section" id="architectureSection">
      <div className="arch-header reveal-up d1">
        <div>
          <span className="arch-eyebrow">WHY LUMEN NEXORA · UNIFIED OPERATING SYSTEM</span>
          <h2 className="arch-heading serif-display">
            Five SaaS tools replaced by one deterministic core
          </h2>
        </div>
        <p className="arch-lead">
          Instead of paying $250–$500/month across separate outbound, verification, CRM, project
          management, and client portal tools glued together with Zapier, Nexora runs every stage
          natively on a single 35-model multi-tenant workspace.
        </p>
      </div>

      <div className="signal-ribbon reveal-up d2" aria-label="Detected website buying signals">
        <span className="signal-ribbon-label">Zero-AI HTML Buying Signals:</span>
        <div className="signal-tags">
          {DETERMINISTIC_SIGNALS.map((sig) => (
            <code key={sig} className="signal-tag">
              {sig}
            </code>
          ))}
        </div>
      </div>

      <div className="arch-grid">
        {ARCHITECTURE_PILLARS.map((pillar, idx) => (
          <article key={pillar.eyebrow} className={`arch-card reveal-up d${idx + 2}`}>
            <span className="arch-card-eyebrow">{pillar.eyebrow}</span>
            <h3 className="arch-card-title serif-display">{pillar.title}</h3>
            <p className="arch-card-body">{pillar.body}</p>
            <div className="arch-card-footer">{pillar.replaces}</div>
          </article>
        ))}
      </div>
    </section>
  );
}
