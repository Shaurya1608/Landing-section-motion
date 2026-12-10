'use client';

import React, { useCallback, useState } from 'react';
import TearCanvas from './TearCanvas';
import { SITE_ASSETS } from '@/config/siteConfig';

export default function HeroSection() {
  const [hintHidden, setHintHidden] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const handleFirstInteract = useCallback(() => {
    setHintHidden(true);
  }, []);

  return (
    <section
      className="hero"
      id="heroSection"
      style={{ backgroundImage: `url('${SITE_ASSETS.heroPlaceholder}')` }}
    >
      <TearCanvas
        topImageUrl={SITE_ASSETS.heroTopImage}
        revealImageUrl={SITE_ASSETS.heroRevealImage}
        overlayCutoutUrl={SITE_ASSETS.heroOverlayCutout}
        mode="center-hole"
        tearLife={2.8}
        onFirstInteract={handleFirstInteract}
        ariaLabel="Interactive torn paper sky revealing Lumen Nexora OS"
      />

      <header className="hero-nav">
        <div className="brand-bar-wrap">
          <div className="brand-bar">
            <a href="#heroSection" className="brand-link">
              <svg className="brand-glyph" viewBox="0 0 22 22" fill="none" aria-hidden="true">
                <rect x="2.5" y="2.5" width="17" height="17" stroke="#1f1b16" strokeWidth="1.8" />
                <path
                  d="M6.5 15.5L11 6.5L15.5 15.5"
                  stroke="#246bce"
                  strokeWidth="2.4"
                  strokeLinecap="butt"
                />
                <circle cx="11" cy="13.5" r="1.6" fill="#1f1b16" />
              </svg>
              <span className="brand-name">Lumen Nexora</span>
            </a>
            <button
              type="button"
              className={`menu-btn${menuOpen ? ' is-open' : ''}`}
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((v) => !v)}
            >
              <span />
              <span />
            </button>
          </div>

          {menuOpen && (
            <nav className="brand-dropdown" aria-label="Section navigation">
              <a href="#lifecycleSection" onClick={() => setMenuOpen(false)}>
                <span>01</span> Lifecycle Flow
              </a>
              <a href="#featuresSection" onClick={() => setMenuOpen(false)}>
                <span>02</span> Platform Modules
              </a>
              <a href="#architectureSection" onClick={() => setMenuOpen(false)}>
                <span>03</span> Unified Architecture
              </a>
              <a href="#nightSection" onClick={() => setMenuOpen(false)}>
                <span>04</span> Launch Workspace
              </a>
            </nav>
          )}
        </div>

        <div className="nav-actions">
          <a href="#architectureSection" className="signin-link">
            Architecture
          </a>
          <a href="#featuresSection" className="signin-link">
            Workspace Login
          </a>
          <a href="#nightSection" className="btn-primary">
            Launch Nexora
          </a>
        </div>
      </header>

      <div className={`tear-hint${hintHidden ? ' is-hidden' : ''}`} id="tearHint">
        Move cursor to tear into Nexora OS
      </div>
    </section>
  );
}
