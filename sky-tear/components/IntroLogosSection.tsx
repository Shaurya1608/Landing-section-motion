'use client';

import React from 'react';
import { LIFECYCLE_STAGES, SITE_ASSETS } from '@/config/siteConfig';

function StackTickerSet() {
  return (
    <>
      <div className="logo-cell">
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="9" cy="9" r="2.2" fill="currentColor" />
        </svg>
        <span className="wm-orbita">Google Places · Serper</span>
      </div>
      <div className="logo-cell">
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <polygon points="9,2.5 11.4,7.4 16.5,9 11.4,10.6 9,15.5 6.6,10.6 1.5,9 6.6,7.4" stroke="currentColor" strokeWidth="1.3" />
        </svg>
        <span className="wm-quillhub">Gemini 2.5 Flash</span>
      </div>
      <div className="logo-cell">
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <path d="M3.5 9.5L7.2 13L14.5 5.5" stroke="currentColor" strokeWidth="1.6" />
        </svg>
        <span className="wm-bascule">Reoon &amp; ZeroBounce</span>
      </div>
      <div className="logo-cell">
        <span className="wm-tessera">Google Sheets 2-Way</span>
      </div>
      <div className="logo-cell">
        <span className="wm-monorow">15M IMAP HEARTBEAT</span>
      </div>
      <div className="logo-cell">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <rect x="1.5" y="1.5" width="13" height="13" stroke="currentColor" strokeWidth="1.3" />
          <path d="M4.5 4V12M8 4V12M11.5 4V12" stroke="currentColor" strokeWidth="1.2" />
        </svg>
        <span className="wm-interlock">35 MONGOOSE MODELS</span>
      </div>
      <div className="logo-cell">
        <svg viewBox="0 0 18 18" fill="none" aria-hidden="true">
          <circle cx="6" cy="9" r="3.2" stroke="currentColor" strokeWidth="1.4" />
          <circle cx="12" cy="9" r="3.2" stroke="currentColor" strokeWidth="1.4" />
        </svg>
        <span className="wm-clove">Socket.IO Live</span>
      </div>
    </>
  );
}

export default function IntroLogosSection() {
  const avatarBg = { backgroundImage: `url('${SITE_ASSETS.avatarSheet}')` };

  return (
    <>
      <section className="intro-section" id="lifecycleSection">
        <div className="proof-row" id="proofRow">
          <span className="proof-line left" aria-hidden="true" />
          <div className="proof-pill">
            <div className="avatar-stack" aria-hidden="true">
              <span className="mini-avatar a0" style={avatarBg} />
              <span className="mini-avatar a1" style={avatarBg} />
              <span className="mini-avatar a2" style={avatarBg} />
              <span className="mini-avatar a3" style={avatarBg} />
            </div>
            <span className="proof-divider" aria-hidden="true" />
            <span className="proof-text">
              Unified Business OS for Agencies, Consultancies &amp; B2B Teams
            </span>
          </div>
          <span className="proof-line right" aria-hidden="true" />
        </div>

        <h1 className="intro-headline serif-display mask-trigger" id="introHeadline">
          <span className="line-mask">
            <span className="line-mask-inner">From Cold Signal</span>
          </span>
          <span className="line-mask">
            <span className="line-mask-inner">to Paid Client Delivery</span>
          </span>
        </h1>

        <p className="intro-subcopy">
          Stop stitching five disconnected subscriptions together. <strong>Lumen Nexora</strong>{' '}
          connects multi-source business discovery, deterministic website signal scraping, AI
          outbound sequences, Lead CRM, token client portals, and team project execution in one
          workspace.
        </p>

        <div className="lifecycle-grid" aria-label="Lumen Nexora 5-step lifecycle">
          {LIFECYCLE_STAGES.map((stage) => (
            <div key={stage.step} className="lifecycle-card">
              <div className="lifecycle-step-row">
                <span className="lifecycle-step">{stage.step}</span>
                <span className="lifecycle-arrow" aria-hidden="true">
                  &rarr;
                </span>
              </div>
              <h2 className="lifecycle-title">{stage.title}</h2>
              <p className="lifecycle-detail">{stage.detail}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="logo-strip" aria-label="Lumen Nexora integrated capabilities">
        <div className="logo-track" id="logoTrack">
          <StackTickerSet />
          <StackTickerSet />
          <StackTickerSet />
        </div>
      </div>
    </>
  );
}
