'use client';

import React from 'react';
import { NAV_LINKS } from '@/config/veraneConfig';

export interface NavHeaderProps {
  headerRef: React.RefObject<HTMLElement>;
  logoRef: React.RefObject<HTMLAnchorElement>;
  pillRef: React.RefObject<HTMLElement>;
  langRef: React.RefObject<HTMLSpanElement>;
  signupRef: React.RefObject<HTMLAnchorElement>;
}

export default function NavHeader({
  headerRef,
  logoRef,
  pillRef,
  langRef,
  signupRef,
}: NavHeaderProps) {
  return (
    <header className="nav" id="navHeader" ref={headerRef}>
      <a href="#story" className="nav-logo" id="navLogo" ref={logoRef}>
        AURELIA
      </a>
      <nav className="pill" id="navPill" ref={pillRef} aria-label="Primary">
        {NAV_LINKS.map((item) => (
          <a key={item.label} href={item.href} className={item.active ? 'active' : undefined}>
            {item.label}
          </a>
        ))}
      </nav>
      <span className="nav-lang" id="navLang" ref={langRef}>
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" stroke="#ffffff" strokeWidth="1.3" />
          <ellipse cx="12" cy="12" rx="4.2" ry="9.5" stroke="#ffffff" strokeWidth="1.3" />
          <line x1="3.4" y1="8.5" x2="20.6" y2="8.5" stroke="#ffffff" strokeWidth="1.3" />
          <line x1="2.5" y1="12" x2="21.5" y2="12" stroke="#ffffff" strokeWidth="1.3" />
          <line x1="3.4" y1="15.5" x2="20.6" y2="15.5" stroke="#ffffff" strokeWidth="1.3" />
        </svg>
        Eng
      </span>
      <a href="#inquire" className="nav-signup" id="navSignup" ref={signupRef}>
        Private Access
      </a>
    </header>
  );
}
