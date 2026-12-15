'use client';

import React, { useMemo, useState } from 'react';
import {
  FEATURED_LISTINGS,
  type FeaturedListing,
} from '@/config/veraneConfig';

const CATEGORIES: Array<'All' | FeaturedListing['category']> = [
  'All',
  'Waterfront',
  'Sky Suites',
  'Estates',
];

type SortMode = 'featured' | 'price-desc' | 'price-asc';

function SpecIcons({ beds, baths, area }: { beds: number; baths: number; area: string }) {
  return (
    <div className="re-specs">
      <span className="re-spec">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M2 12V7.5C2 6.7 2.7 6 3.5 6H12.5C13.3 6 14 6.7 14 7.5V12M2 10H14M4 6V4.5C4 3.9 4.4 3.5 5 3.5H11C11.6 3.5 12 3.9 12 4.5V6"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {beds} Beds
      </span>
      <span className="re-spec">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M2.5 8.5H13.5V10C13.5 11.7 12.2 13 10.5 13H5.5C3.8 13 2.5 11.7 2.5 10V8.5ZM4 8.5V4.5C4 3.7 4.7 3 5.5 3C6.3 3 7 3.7 7 4.5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {baths} Baths
      </span>
      <span className="re-spec">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path
            d="M2.5 7.2L8 2.5L13.5 7.2V13C13.5 13.3 13.3 13.5 13 13.5H3C2.7 13.5 2.5 13.3 2.5 13V7.2Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
        {area}
      </span>
    </div>
  );
}

export default function RealEstateSections() {
  const [activeCategory, setActiveCategory] = useState<'All' | FeaturedListing['category']>('All');
  const [sortBy, setSortBy] = useState<SortMode>('featured');
  const [savedIds, setSavedIds] = useState<string[]>([]);
  const [previewItem, setPreviewItem] = useState<FeaturedListing | null>(null);

  const [selectedProperty, setSelectedProperty] = useState<string>(FEATURED_LISTINGS[0].title);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const visibleListings = useMemo(() => {
    const base =
      activeCategory === 'All'
        ? [...FEATURED_LISTINGS]
        : FEATURED_LISTINGS.filter((item) => item.category === activeCategory);
    if (sortBy === 'price-desc') base.sort((a, b) => b.priceNum - a.priceNum);
    if (sortBy === 'price-asc') base.sort((a, b) => a.priceNum - b.priceNum);
    return base;
  }, [activeCategory, sortBy]);

  const showSpotlight = activeCategory === 'All' && sortBy === 'featured' && visibleListings.length > 1;
  const spotlight = showSpotlight ? visibleListings[0] : null;
  const gridItems = showSpotlight ? visibleListings.slice(1) : visibleListings;

  const toggleSave = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  const handleRequestDossier = (title: string) => {
    setPreviewItem(null);
    setSelectedProperty(title);
    setSubmitted(false);
    const el = document.getElementById('inquire');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="re-wrap">
      {/* 1. FEATURED PORTFOLIO / LISTINGS */}
      <section id="collection" className="re-section re-collection">
        <div className="re-container">
          <div className="re-head">
            <div className="re-head-left">
              <p className="re-eyebrow">CURATED PORTFOLIO · 2026</p>
              <h2 className="re-h2">Featured Residences</h2>
              <p className="re-lead">
                Hand-selected architectural estates and private sky suites overlooking the harbor.
              </p>
            </div>
            <div className="re-controls">
              <div className="re-filters" role="tablist" aria-label="Filter residences by category">
                {CATEGORIES.map((cat) => {
                  const count =
                    cat === 'All'
                      ? FEATURED_LISTINGS.length
                      : FEATURED_LISTINGS.filter((i) => i.category === cat).length;
                  return (
                    <button
                      key={cat}
                      type="button"
                      role="tab"
                      aria-selected={activeCategory === cat}
                      className={`re-filter-btn ${activeCategory === cat ? 'is-active' : ''}`}
                      onClick={() => setActiveCategory(cat)}
                    >
                      <span>{cat === 'All' ? 'All Residences' : cat}</span>
                      <span className="re-filter-count">{count}</span>
                    </button>
                  );
                })}
              </div>
              <select
                className="re-sort"
                aria-label="Sort residences"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortMode)}
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="price-asc">Price: Low to High</option>
              </select>
            </div>
          </div>

          {/* Flagship Editorial Spotlight */}
          {spotlight && (
            <article
              className="re-spotlight"
              onClick={() => setPreviewItem(spotlight)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPreviewItem(spotlight);
                }
              }}
            >
              <div className="re-spotlight-media">
                <div
                  className="re-media-img is-full"
                  style={{ backgroundImage: `url('${spotlight.imageSrc}')` }}
                  role="img"
                  aria-label={spotlight.title}
                />
                <div className="re-media-vignette" />
                <span className="re-badge">{spotlight.badge}</span>
                <button
                  type="button"
                  className={`re-save-btn ${savedIds.includes(spotlight.id) ? 'is-saved' : ''}`}
                  aria-label={savedIds.includes(spotlight.id) ? 'Remove from saved' : 'Save residence'}
                  onClick={(e) => toggleSave(spotlight.id, e)}
                >
                  <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path
                      d="M10 17.2s-6.4-4-6.4-8.8A3.8 3.8 0 0 1 10 5.6a3.8 3.8 0 0 1 6.4 2.8c0 4.8-6.4 8.8-6.4 8.8Z"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      fill={savedIds.includes(spotlight.id) ? 'currentColor' : 'none'}
                    />
                  </svg>
                </button>
              </div>
              <div className="re-spotlight-body">
                <div className="re-loc">{spotlight.location}</div>
                <h3 className="re-spotlight-title">{spotlight.title}</h3>
                <div className="re-spotlight-price">{spotlight.price}</div>
                <p className="re-spotlight-desc">{spotlight.highlight}</p>

                <div className="re-meta-pills">
                  <span>{spotlight.exposure}</span>
                  <span>Completed {spotlight.yearBuilt}</span>
                </div>

                <SpecIcons beds={spotlight.beds} baths={spotlight.baths} area={spotlight.area} />

                <div className="re-spotlight-actions">
                  <button
                    type="button"
                    className="re-btn-primary"
                    onClick={(e) => {
                      e.stopPropagation();
                      handleRequestDossier(spotlight.title);
                    }}
                  >
                    Book Private Tour
                  </button>
                  <button
                    type="button"
                    className="re-btn-ghost"
                    onClick={(e) => {
                      e.stopPropagation();
                      setPreviewItem(spotlight);
                    }}
                  >
                    Quick Preview
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* 2-Column Luxury Architectural Gallery Grid */}
          <div className="re-grid-2">
            {gridItems.map((item) => {
              const isSaved = savedIds.includes(item.id);
              return (
                <article
                  key={item.id}
                  className="re-listing"
                  onClick={() => setPreviewItem(item)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setPreviewItem(item);
                    }
                  }}
                >
                  <div className="re-media">
                    <div
                      className={
                        item.imageType === 'sheet'
                          ? `re-media-img is-sheet ${item.quadrantClass ?? 'q0'}`
                          : 're-media-img is-full'
                      }
                      style={{ backgroundImage: `url('${item.imageSrc}')` }}
                      role="img"
                      aria-label={item.title}
                    />
                    <div className="re-media-vignette" />
                    <span className="re-badge">{item.badge}</span>
                    <button
                      type="button"
                      className={`re-save-btn ${isSaved ? 'is-saved' : ''}`}
                      aria-label={isSaved ? 'Remove from saved' : 'Save residence'}
                      onClick={(e) => toggleSave(item.id, e)}
                    >
                      <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                        <path
                          d="M10 17.2s-6.4-4-6.4-8.8A3.8 3.8 0 0 1 10 5.6a3.8 3.8 0 0 1 6.4 2.8c0 4.8-6.4 8.8-6.4 8.8Z"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          fill={isSaved ? 'currentColor' : 'none'}
                        />
                      </svg>
                    </button>
                    <div className="re-price-pill">{item.price}</div>
                  </div>
                  <div className="re-body">
                    <div className="re-loc-row">
                      <span className="re-loc">{item.location}</span>
                      <span className="re-year">{item.yearBuilt}</span>
                    </div>
                    <h3 className="re-title">{item.title}</h3>
                    <p className="re-desc">{item.highlight}</p>
                    <SpecIcons beds={item.beds} baths={item.baths} area={item.area} />
                    <div className="re-card-foot">
                      <button
                        type="button"
                        className="re-cta-subtle"
                        onClick={(e) => {
                          e.stopPropagation();
                          setPreviewItem(item);
                        }}
                      >
                        Quick View
                      </button>
                      <button
                        type="button"
                        className="re-cta-link"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleRequestDossier(item.title);
                        }}
                      >
                        Request Dossier <span aria-hidden="true">→</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2. ABOUT US / EDITORIAL ADVISORY + STAGGERED GALLERY */}
      <section id="advisory" className="re-section re-about">
        <div className="re-container">
          <div className="re-about-top">
            <div className="re-about-label">About Us</div>
            <div className="re-about-main">
              <h2 className="re-about-stmt">
                Our agency handles <em>all types</em> of architectural property transactions across
                the coast, offering each client a <em>seamless</em> and <em>personalized</em>{' '}
                experience.
              </h2>

              <div className="re-about-stats">
                <div className="re-about-stat">
                  <div className="re-about-num">2012</div>
                  <div className="re-about-sub">The year we were founded</div>
                </div>
                <div className="re-about-stat">
                  <div className="re-about-num">72</div>
                  <div className="re-about-sub">Communities covered</div>
                </div>
                <div className="re-about-stat">
                  <div className="re-about-num">164</div>
                  <div className="re-about-sub">Advisors &amp; architects</div>
                </div>
                <div className="re-about-stat">
                  <div className="re-about-num">2637</div>
                  <div className="re-about-sub">Registered global buyers</div>
                </div>
              </div>
            </div>
          </div>

          <div className="re-stagger">
            <article
              className="re-scard re-scard-1"
              onClick={() => setPreviewItem(FEATURED_LISTINGS[1])}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPreviewItem(FEATURED_LISTINGS[1]);
                }
              }}
            >
              <div
                className="re-scard-img is-sheet q0"
                style={{ backgroundImage: "url('/images/house-sheet.jpg')" }}
              />
              <div className="re-scard-overlay">
                <span className="re-scard-title">
                  Oceanfront
                  <br />
                  villas
                </span>
                <span className="re-scard-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
            </article>

            <article
              className="re-scard re-scard-2"
              onClick={() => setPreviewItem(FEATURED_LISTINGS[2])}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPreviewItem(FEATURED_LISTINGS[2]);
                }
              }}
            >
              <div
                className="re-scard-img is-sheet q1"
                style={{ backgroundImage: "url('/images/house-sheet.jpg')" }}
              />
              <div className="re-scard-overlay">
                <span className="re-scard-title">
                  Travertine
                  <br />
                  estates
                </span>
                <span className="re-scard-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
            </article>

            <article
              className="re-scard re-scard-3 is-featured"
              onClick={() => setPreviewItem(FEATURED_LISTINGS[0])}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPreviewItem(FEATURED_LISTINGS[0]);
                }
              }}
            >
              <div
                className="re-scard-img is-full"
                style={{ backgroundImage: "url('/images/hero-plate.jpg')" }}
              />
              <div className="re-scard-overlay">
                <span className="re-scard-title">
                  Designer
                  <br />
                  penthouses
                </span>
                <span className="re-scard-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
            </article>

            <article
              className="re-scard re-scard-4"
              onClick={() => setPreviewItem(FEATURED_LISTINGS[3])}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  setPreviewItem(FEATURED_LISTINGS[3]);
                }
              }}
            >
              <div
                className="re-scard-img is-sheet q2"
                style={{ backgroundImage: "url('/images/house-sheet.jpg')" }}
              />
              <div className="re-scard-overlay">
                <span className="re-scard-title">
                  Harbor
                  <br />
                  pavilions
                </span>
                <span className="re-scard-arrow" aria-hidden="true">
                  ↗
                </span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* 3. EDITORIAL CONTACT SECTION */}
      <section id="inquire" className="re-section re-contact-sec">
        <div className="re-container re-contact-container">
          {/* Layered Giant Editorial "Contact" + 3 Architectural Photos */}
          <div className="re-contact-hero" aria-label="Contact">
            {/* Photo 1: Behind "o" */}
            <div
              className="re-cphoto re-cphoto-1 is-sheet q0"
              style={{ backgroundImage: "url('/images/house-sheet.jpg')" }}
              aria-hidden="true"
            />
            {/* Photo 3: Behind "ac" */}
            <div
              className="re-cphoto re-cphoto-3 is-sheet q1"
              style={{ backgroundImage: "url('/images/house-sheet.jpg')" }}
              aria-hidden="true"
            />

            {/* Giant Serif Wordmark */}
            <h2 className="re-contact-word">
              <span className="re-cw-left">Co</span>
              <span className="re-cw-mid">nt</span>
              <span className="re-cw-right">act</span>
            </h2>

            {/* Photo 2: Center tall architectural tower IN FRONT of "nt" */}
            <div
              className="re-cphoto re-cphoto-2"
              style={{ backgroundImage: "url('/images/hero-plate.jpg')" }}
              aria-hidden="true"
            />
          </div>

          {/* 2-Column Editorial Form */}
          {submitted ? (
            <div className="re-contact-success" role="status">
              <div className="re-success-title">Inquiry Received</div>
              <p>
                Thank you, {fullName}. Our private advisory desk will respond to{' '}
                <strong>{email}</strong> regarding <strong>{selectedProperty}</strong> shortly.
              </p>
              <button
                type="button"
                className="re-csubmit"
                onClick={() => {
                  setSubmitted(false);
                  setFullName('');
                  setEmail('');
                  setMessage('');
                }}
              >
                Send Another Inquiry
              </button>
            </div>
          ) : (
            <form className="re-cform" onSubmit={handleSubmit}>
              <div className="re-cform-left">
                <div className="re-cfield">
                  <label htmlFor="re-name">Name</label>
                  <input
                    id="re-name"
                    type="text"
                    required
                    placeholder="Elena Rostova"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                  />
                </div>
                <div className="re-cfield">
                  <label htmlFor="re-email">Email</label>
                  <input
                    id="re-email"
                    type="email"
                    required
                    placeholder="elena@aurelia-estates.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <div className="re-cfield">
                  <label htmlFor="re-prop">Residence / Service</label>
                  <select
                    id="re-prop"
                    value={selectedProperty}
                    onChange={(e) => setSelectedProperty(e.target.value)}
                  >
                    {FEATURED_LISTINGS.map((l) => (
                      <option key={l.id} value={l.title}>
                        {l.title} — {l.price}
                      </option>
                    ))}
                    <option value="Private Off-Market Advisory">Private Off-Market Advisory</option>
                  </select>
                </div>
              </div>

              <div className="re-cform-right">
                <div className="re-cfield re-cfield-msg">
                  <label htmlFor="re-msg">Message</label>
                  <textarea
                    id="re-msg"
                    placeholder="How can our advisory desk help?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                  />
                </div>
                <button type="submit" className="re-csubmit">
                  Submit
                </button>
              </div>
            </form>
          )}
        </div>
      </section>

      {/* 4. FOOTER */}
      <footer className="re-footer">
        <div className="re-container re-footer-inner">
          <div>
            <div className="re-footer-logo">AURELIA</div>
            <p className="re-footer-note">
              Architectural Real Estate &amp; Private Harbor Advisory.
            </p>
          </div>
          <div className="re-footer-links">
            <a href="#story">Residences</a>
            <a href="#collection">Collection</a>
            <a href="#advisory">Advisory</a>
            <a href="#inquire">Inquire</a>
          </div>
          <div className="re-footer-copy">© 2026 Aurelia Private Estates. All rights reserved.</div>
        </div>
      </footer>

      {/* 5. INTERACTIVE QUICK-PREVIEW MODAL */}
      {previewItem && (
        <div
          className="re-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-label={previewItem.title}
          onClick={() => setPreviewItem(null)}
        >
          <div className="re-modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="re-modal-close"
              aria-label="Close residence preview"
              onClick={() => setPreviewItem(null)}
            >
              ×
            </button>
            <div className="re-modal-media">
              <div
                className={
                  previewItem.imageType === 'sheet'
                    ? `re-media-img is-sheet ${previewItem.quadrantClass ?? 'q0'}`
                    : 're-media-img is-full'
                }
                style={{ backgroundImage: `url('${previewItem.imageSrc}')` }}
              />
              <span className="re-badge">{previewItem.badge}</span>
            </div>
            <div className="re-modal-body">
              <div className="re-loc">{previewItem.location}</div>
              <h3 className="re-modal-title">{previewItem.title}</h3>
              <div className="re-spotlight-price">{previewItem.price}</div>
              <p className="re-spotlight-desc">{previewItem.highlight}</p>

              <SpecIcons
                beds={previewItem.beds}
                baths={previewItem.baths}
                area={previewItem.area}
              />

              <div className="re-modal-features">
                {previewItem.features.map((f) => (
                  <span key={f} className="re-feature-chip">
                    {f}
                  </span>
                ))}
              </div>

              <button
                type="button"
                className="re-btn-primary re-modal-cta"
                onClick={() => handleRequestDossier(previewItem.title)}
              >
                Schedule Private Viewing for This Residence
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
