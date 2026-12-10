'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import { FEATURE_TABS, SITE_ASSETS } from '@/config/siteConfig';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'] as const;
const TAB_DURATION = 4.6;

export default function FeaturesSection() {
  const [activeTab, setActiveTab] = useState(0);
  const [displayedTab, setDisplayedTab] = useState(0);
  const [isSwapping, setIsSwapping] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  const autoAdvanceRef = useRef(true);
  const pausedRef = useRef(false);
  const elapsedRef = useRef(0);
  const activeTabRef = useRef(0);
  const swapTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const progressFillRef = useRef<HTMLDivElement>(null);
  const collageBoxRef = useRef<HTMLDivElement>(null);
  const collageImgRef = useRef<HTMLImageElement>(null);
  const glassChartCardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    if (mq.matches) {
      autoAdvanceRef.current = false;
    }
    const onChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) {
        autoAdvanceRef.current = false;
        if (progressFillRef.current) {
          progressFillRef.current.style.transform = 'scaleX(0)';
        }
      }
    };
    mq.addEventListener?.('change', onChange);
    return () => mq.removeEventListener?.('change', onChange);
  }, []);

  const selectTab = useCallback((idx: number, stoppedByUser: boolean) => {
    if (stoppedByUser) {
      autoAdvanceRef.current = false;
      if (progressFillRef.current) {
        progressFillRef.current.style.transform = 'scaleX(0)';
      }
    }
    if (idx === activeTabRef.current && !stoppedByUser) return;

    activeTabRef.current = idx;
    elapsedRef.current = 0;
    setActiveTab(idx);

    if (swapTimeoutRef.current) {
      clearTimeout(swapTimeoutRef.current);
    }

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplayedTab(idx);
      setIsSwapping(false);
      return;
    }

    setIsSwapping(true);
    swapTimeoutRef.current = setTimeout(() => {
      setDisplayedTab(idx);
      setIsSwapping(false);
    }, 230);
  }, []);

  useEffect(() => {
    let rafId = 0;
    let prev = performance.now() / 1000;

    const loop = (nowMs: number) => {
      rafId = requestAnimationFrame(loop);
      const now = nowMs / 1000;
      const dt = Math.min(0.1, Math.max(0.001, now - prev));
      prev = now;

      if (!autoAdvanceRef.current) return;
      if (!pausedRef.current) {
        elapsedRef.current += dt;
        const p = Math.min(1, elapsedRef.current / TAB_DURATION);
        if (progressFillRef.current) {
          progressFillRef.current.style.transform = `scaleX(${p.toFixed(4)})`;
        }
        if (elapsedRef.current >= TAB_DURATION) {
          selectTab((activeTabRef.current + 1) % FEATURE_TABS.length, false);
        }
      }
    };

    rafId = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(rafId);
      if (swapTimeoutRef.current) clearTimeout(swapTimeoutRef.current);
    };
  }, [selectTab]);

  const handleCollageMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || !collageBoxRef.current) return;
    const rect = collageBoxRef.current.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1;
    const ny = ((e.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1;
    if (collageImgRef.current) {
      collageImgRef.current.style.transform = `translate3d(${-nx * 10}px, ${-ny * 10}px, 0)`;
    }
    if (glassChartCardRef.current) {
      glassChartCardRef.current.style.transform = `translate3d(${nx * 14}px, ${ny * 14}px, 0) rotateY(${nx * 5}deg) rotateX(${-ny * 5}deg)`;
    }
  };

  const handleCollageLeave = () => {
    if (collageImgRef.current) {
      collageImgRef.current.style.transform = 'translate3d(0, 0, 0)';
    }
    if (glassChartCardRef.current) {
      glassChartCardRef.current.style.transform = 'translate3d(0, 0, 0) rotateY(0deg) rotateX(0deg)';
    }
  };

  const chartData = FEATURE_TABS[activeTab];
  const copyData = FEATURE_TABS[displayedTab];

  return (
    <section className="features-section" id="featuresSection">
      <div className="features-left">
        <div
          className="tab-bar reveal-up d1"
          id="tabBar"
          role="tablist"
          aria-label="Lumen Nexora platform domains"
          onMouseEnter={() => {
            pausedRef.current = true;
          }}
          onMouseLeave={() => {
            pausedRef.current = false;
          }}
        >
          <div
            className="tab-slab"
            id="tabSlab"
            style={{ transform: `translateX(${activeTab * 100}%)` }}
          />
          <div
            className="tab-progress"
            id="tabProgress"
            style={{ transform: `translateX(${activeTab * 100}%)` }}
          >
            <div ref={progressFillRef} className="tab-progress-fill" id="tabProgressFill" />
          </div>

          {FEATURE_TABS.map((tab, idx) => {
            const isActive = idx === activeTab;
            return (
              <button
                key={tab.tabLabel}
                type="button"
                className={`tab-btn${isActive ? ' active' : ''}`}
                role="tab"
                aria-selected={isActive}
                data-tab={idx}
                onClick={() => selectTab(idx, true)}
              >
                {tab.tabLabel}
              </button>
            );
          })}
        </div>

        <div
          className={`tab-copy-wrap reveal-up d2${isSwapping ? ' is-swapping' : ''}`}
          id="tabCopyWrap"
        >
          <span className="route-badge">{copyData.routeBadge}</span>
          <h2 className="feature-heading serif-display" id="featureHeading">
            {copyData.heading}
          </h2>
          <p className="feature-para" id="featurePara">
            {copyData.para}
          </p>
        </div>

        <div
          className={`feature-items-grid reveal-up d3${isSwapping ? ' is-swapping' : ''}`}
          id="featureItemsGrid"
        >
          <div className="f-item">
            <svg className="f-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M3 15L8 10L11.5 13.5L17 7M17 7H12.5M17 7V11.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="square"
              />
            </svg>
            <div>
              <div className="f-label">{copyData.items[0].label}</div>
              <div className="f-desc">{copyData.items[0].desc}</div>
            </div>
          </div>

          <div className="f-item">
            <svg className="f-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <circle cx="10" cy="10" r="6.8" stroke="currentColor" strokeWidth="1.6" />
              <path
                d="M10 6.5V10L12.6 11.8"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="square"
              />
            </svg>
            <div>
              <div className="f-label">{copyData.items[1].label}</div>
              <div className="f-desc">{copyData.items[1].desc}</div>
            </div>
          </div>

          <div className="f-item">
            <svg className="f-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <rect x="3" y="4" width="14" height="12" stroke="currentColor" strokeWidth="1.6" />
              <path d="M3 8H17M7 12H11" stroke="currentColor" strokeWidth="1.6" />
            </svg>
            <div>
              <div className="f-label">{copyData.items[2].label}</div>
              <div className="f-desc">{copyData.items[2].desc}</div>
            </div>
          </div>

          <div className="f-item">
            <svg className="f-icon" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M10 2.8L12.2 7.4L17.2 8.1L13.6 11.6L14.5 16.6L10 14.2L5.5 16.6L6.4 11.6L2.8 8.1L7.8 7.4L10 2.8Z"
                stroke="currentColor"
                strokeWidth="1.5"
              />
            </svg>
            <div>
              <div className="f-label">{copyData.items[3].label}</div>
              <div className="f-desc">{copyData.items[3].desc}</div>
            </div>
          </div>
        </div>
      </div>

      <div className="features-right reveal-up d4" id="featuresRight">
        <div
          ref={collageBoxRef}
          className="collage-box"
          id="collageBox"
          onPointerMove={handleCollageMove}
          onPointerLeave={handleCollageLeave}
        >
          <img
            ref={collageImgRef}
            src={SITE_ASSETS.featuresImage}
            alt="Lumen Nexora unified workspace showcase"
            className="collage-img"
            id="collageImg"
          />

          <div className="chart-perspective reveal-up d5">
            <div ref={glassChartCardRef} className="glass-chart-card" id="glassChartCard">
              <div className="chart-inner">
                <div className="chart-plot" id="chartPlot">
                  <div
                    className="chart-guide"
                    id="chartGuide"
                    style={{ bottom: `${chartData.dashed}%` }}
                  >
                    <div className="chart-guide-line-white" />
                    <span className="chart-pill-tag" id="chartTag">
                      {chartData.tag}
                    </span>
                  </div>

                  {DAYS.map((day, i) => {
                    const isHighlight = day === chartData.highlight;
                    return (
                      <div
                        key={day}
                        className={`bar-col${isHighlight ? ' is-highlight' : ''}`}
                        data-day={day}
                      >
                        <div
                          className="bar-fill"
                          style={{
                            height: `${chartData.bars[i]}%`,
                            transitionDelay: reducedMotion ? '0ms' : `${i * 45}ms`,
                          }}
                        >
                          <span className="bar-dot" />
                          <span className="bar-dash" />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="chart-days" id="chartDays">
                  {DAYS.map((day) => {
                    const isHighlight = day === chartData.highlight;
                    return (
                      <span
                        key={day}
                        className={`chart-day${isHighlight ? ' is-highlight' : ''}`}
                        data-day-lbl={day}
                      >
                        {day}
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
