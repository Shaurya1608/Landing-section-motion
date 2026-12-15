'use client';

import React, { useEffect, useRef } from 'react';
import NavHeader from './NavHeader';
import PropertyCard from './PropertyCard';
import {
  HERO_PARAGRAPH_LINES,
  PROPERTY_CARDS,
  VERANE_ASSETS,
} from '@/config/veraneConfig';
import {
  clamp01,
  eCard,
  eCopyIn,
  eExit,
  eNav,
  ePan,
  ePush,
  eRise1,
  eRise2,
  eTitle,
  lerp,
  lnSSpline,
  measureInk,
} from '@/lib/motionCurves';

const TOWER_X0 = 900;
const TOWER_W = 248;

interface CardSlot {
  x: number;
  y: number;
  offX: number;
  tStart: number;
  tEnd: number;
}

export default function VeraneStory() {
  const stageRef = useRef<HTMLDivElement>(null);
  const navHeaderRef = useRef<HTMLElement>(null);
  const navLogoRef = useRef<HTMLAnchorElement>(null);
  const navPillRef = useRef<HTMLElement>(null);
  const navLangRef = useRef<HTMLSpanElement>(null);
  const navSignupRef = useRef<HTMLAnchorElement>(null);

  const viewRef = useRef<HTMLDivElement>(null);
  const skyBgRef = useRef<HTMLDivElement>(null);
  const skylineWrapRef = useRef<HTMLDivElement>(null);
  const skyCapRef = useRef<HTMLDivElement>(null);
  const heroImgRef = useRef<HTMLImageElement>(null);
  const heroVidRef = useRef<HTMLVideoElement>(null);

  const headRef = useRef<HTMLDivElement>(null);
  const wordRef = useRef<HTMLSpanElement>(null);
  const towerRef = useRef<HTMLDivElement>(null);
  const towerCvRef = useRef<HTMLCanvasElement>(null);
  const scriptRef = useRef<HTMLSpanElement>(null);
  const shadeRef = useRef<HTMLDivElement>(null);
  const roomRef = useRef<HTMLDivElement>(null);
  const roomCvRef = useRef<HTMLCanvasElement>(null);
  const buildRef = useRef<HTMLDivElement>(null);
  const paraRef = useRef<HTMLParagraphElement>(null);

  const card0Ref = useRef<HTMLElement>(null);
  const card1Ref = useRef<HTMLElement>(null);
  const card2Ref = useRef<HTMLElement>(null);
  const card3Ref = useRef<HTMLElement>(null);

  useEffect(() => {
    const stageEl = stageRef.current;
    const navHeader = navHeaderRef.current;
    const navLogo = navLogoRef.current;
    const navPill = navPillRef.current;
    const navLang = navLangRef.current;
    const navSignup = navSignupRef.current;

    const viewEl = viewRef.current;
    const skyBg = skyBgRef.current;
    const skylineWrap = skylineWrapRef.current;
    const skyCap = skyCapRef.current;
    const heroImg = heroImgRef.current;
    const heroVid = heroVidRef.current;

    const headEl = headRef.current;
    const wordEl = wordRef.current;
    const towerEl = towerRef.current;
    const towerCv = towerCvRef.current;
    const scriptEl = scriptRef.current;
    const shadeEl = shadeRef.current;
    const roomEl = roomRef.current;
    const roomCv = roomCvRef.current;
    const buildEl = buildRef.current;
    const paraEl = paraRef.current;
    const cardEls = [card0Ref.current, card1Ref.current, card2Ref.current, card3Ref.current];

    if (
      !stageEl ||
      !navHeader ||
      !navLogo ||
      !navPill ||
      !navLang ||
      !navSignup ||
      !viewEl ||
      !skyBg ||
      !skylineWrap ||
      !skyCap ||
      !heroImg ||
      !heroVid ||
      !headEl ||
      !wordEl ||
      !towerEl ||
      !towerCv ||
      !scriptEl ||
      !shadeEl ||
      !roomEl ||
      !roomCv ||
      !buildEl ||
      !paraEl ||
      cardEls.some((c) => !c)
    ) {
      return;
    }

    const cards = cardEls as [HTMLElement, HTMLElement, HTMLElement, HTMLElement];
    const rootStyle = document.documentElement.style;
    let disposed = false;
    let layoutDirty = true;

    // 1. Reduced Motion & Hero Video Loop
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;

    const syncVideoMotion = () => {
      reducedMotion = motionQuery.matches;
      layoutDirty = true;
      if (reducedMotion || !VERANE_ASSETS.heroVideoUrl) {
        heroVid.pause();
        heroVid.classList.remove('on');
      } else {
        heroVid.play().catch(() => {});
      }
    };

    const onVidPlaying = () => {
      if (!reducedMotion && VERANE_ASSETS.heroVideoUrl) heroVid.classList.add('on');
    };

    heroVid.addEventListener('playing', onVidPlaying);
    if (motionQuery.addEventListener) {
      motionQuery.addEventListener('change', syncVideoMotion);
    } else if (motionQuery.addListener) {
      motionQuery.addListener(syncVideoMotion);
    }
    syncVideoMotion();

    // 2. Pre-bake Tower Strip Canvas once heroImg loads (invalidated whenever heroPlateUrl changes)
    let towerBaked = towerCv.dataset.bakedSrc === VERANE_ASSETS.heroPlateUrl;

    const bakeTowerCanvas = () => {
      if (disposed || towerBaked || !heroImg.complete || !heroImg.naturalWidth) return;
      try {
        const tCtx = towerCv.getContext('2d');
        if (!tCtx) return;
        tCtx.clearRect(0, 0, TOWER_W, 1360);

        const maskCv = document.createElement('canvas');
        maskCv.width = TOWER_W;
        maskCv.height = 1360;
        const mk = maskCv.getContext('2d');
        if (!mk) return;

        const pts: [number, number][] = [
          [942, 1200],
          [948, 980],
          [953, 840],
          [957, 700],
          [963, 560],
          [968, 440],
          [977, 360],
          [987, 310],
          [1012, 280],
          [1014, 220],
          [1021, 140],
          [1029, 140],
          [1032, 220],
          [1034, 280],
          [1059, 310],
          [1069, 360],
          [1077, 440],
          [1083, 560],
          [1089, 700],
          [1095, 840],
          [1100, 980],
          [1106, 1200],
        ];
        mk.fillStyle = '#ffffff';
        mk.beginPath();
        mk.moveTo(pts[0][0] - TOWER_X0, pts[0][1]);
        for (let i = 1; i < pts.length; i++) {
          mk.lineTo(pts[i][0] - TOWER_X0, pts[i][1]);
        }
        mk.closePath();
        mk.fill();

        mk.save();
        mk.filter = 'blur(12px)';
        mk.beginPath();
        mk.ellipse(1024 - TOWER_X0, 315, 44, 26, 0, 0, Math.PI * 2);
        mk.fill();
        mk.restore();

        const sxScale = heroImg.naturalWidth / 2048;
        const syScale = heroImg.naturalHeight / 1360;
        tCtx.drawImage(
          heroImg,
          TOWER_X0 * sxScale,
          0,
          TOWER_W * sxScale,
          1360 * syScale,
          0,
          0,
          TOWER_W,
          1360
        );
        tCtx.globalCompositeOperation = 'destination-in';
        tCtx.drawImage(maskCv, 0, 0);
        tCtx.globalCompositeOperation = 'source-over';
        towerBaked = true;
        towerCv.dataset.bakedSrc = VERANE_ASSETS.heroPlateUrl;
        layoutDirty = true;
      } catch {
        // Fallback silently if image hasn't decoded cleanly
      }
    };

    if (heroImg.complete && heroImg.naturalWidth) {
      bakeTowerCanvas();
    } else {
      heroImg.addEventListener('load', bakeTowerCanvas, { once: true });
    }

    // 3. Load & Chroma-Key Room Plate + Pre-bake 86%->100% bottom fade into alpha
    let roomKeyed = roomCv.dataset.keyedSrc === VERANE_ASSETS.roomPlateUrl;
    const roomImg = new Image();
    roomImg.crossOrigin = 'anonymous';
    if (!roomKeyed) {
      roomImg.onload = () => {
        if (disposed) return;
        try {
          const ctx = roomCv.getContext('2d');
          if (!ctx) return;
          ctx.clearRect(0, 0, 2048, 1360);
          ctx.drawImage(roomImg, 0, 0, 2048, 1360);
          const imgData = ctx.getImageData(0, 0, 2048, 1360);
          const d = imgData.data;
          const fadeStart = Math.floor(0.86 * 1360);
          const fadeSpan = 1360 - fadeStart;

          for (let y = 0; y < 1360; y++) {
            const bottomFade = y <= fadeStart ? 1 : Math.max(0, 1 - (y - fadeStart) / fadeSpan);
            const rowOff = y * 2048 * 4;
            for (let x = 0; x < 2048; x++) {
              const i = rowOff + x * 4;
              const r = d[i] * 0.0039215686;
              const g = d[i + 1] * 0.0039215686;
              const b = d[i + 2] * 0.0039215686;
              const m = r > b ? r : b;
              const k = g - m;
              let a = d[i + 3];
              if (k > 0.05) {
                let t = (k - 0.1) * 3.57142857;
                t = t < 0 ? 0 : t > 1 ? 1 : t;
                const ss = t * t * (3 - 2 * t);
                a = a * (1 - ss);
                const gClamped = g < m * 0.96 ? g : m * 0.96;
                d[i + 1] = (gClamped * 255 + 0.5) | 0;
              }
              if (bottomFade < 1) {
                a = a * bottomFade;
              }
              d[i + 3] = (a + 0.5) | 0;
            }
          }
          ctx.putImageData(imgData, 0, 0);
          roomKeyed = true;
          roomCv.dataset.keyedSrc = VERANE_ASSETS.roomPlateUrl;
          layoutDirty = true;
        } catch {
          roomKeyed = false;
        }
      };
      roomImg.src = VERANE_ASSETS.roomPlateUrl;
    }

    const measureCv = document.createElement('canvas');
    const mCtx = measureCv.getContext('2d');

    // 4. Layout & Responsive Geometry State
    const L = {
      W: 1440,
      H: 900,
      phone: false,
      s: 1,
      sc: 1,
      pw: 2048,
      ph: 1360,
      ox: 0,
      oy: 0,
      g: { x: 720, y: 450, w: 706, h: 543 },
      sEnd: 1,
      gyEnd: 450,
      navBottom: 80,
      wordScaleX: 1,
      scriptBaseX: 73,
      scriptBaseY: 320,
      buildBaseX: 93,
      buildBaseY: 169,
      paraBaseX: 1000,
      paraBaseY: 182,
      cards: [
        { x: 0, y: 0, offX: -400, tStart: 11.25, tEnd: 13.1 },
        { x: 0, y: 0, offX: 1800, tStart: 11.25, tEnd: 13.1 },
        { x: 0, y: 0, offX: -400, tStart: 11.55, tEnd: 13.3 },
        { x: 0, y: 0, offX: 1800, tStart: 11.55, tEnd: 13.3 },
      ] as [CardSlot, CardSlot, CardSlot, CardSlot],
    };

    const setCardVars = (csVal: number, phVal: number) => {
      rootStyle.setProperty('--cs', `${csVal}px`);
      rootStyle.setProperty('--ph', `${phVal}`);
      const isCompact = csVal < 0.8;
      for (let i = 0; i < 4; i++) {
        cards[i].style.width = '';
        cards[i].classList.toggle('compact', isCompact);
      }
    };

    const computeLayout = () => {
      if (disposed || !mCtx) return;
      layoutDirty = true;
      const W = window.innerWidth;
      const H = stageEl.clientHeight || window.innerHeight;
      const phone = H > 1.15 * W;
      const s = phone
        ? Math.min(W / 390, H / 700, 1.9)
        : Math.max(0.62, Math.min(1.35, Math.min(W / 1440, H / 900)));

      L.W = W;
      L.H = H;
      L.phone = phone;
      L.s = s;

      rootStyle.setProperty('--s', `${s}px`);
      rootStyle.setProperty('--travel', `${3.4 * H}px`);

      const sc = Math.max(W / 2048, H / 1360);
      const pw = 2048 * sc;
      const ph = 1360 * sc;
      const ox = (W - pw) / 2;
      const oy = (H - ph) / 2;

      L.sc = sc;
      L.pw = pw;
      L.ph = ph;
      L.ox = ox;
      L.oy = oy;

      skyBg.style.left = `${ox}px`;
      skyBg.style.top = `${oy - 0.6 * ph}px`;
      skyBg.style.width = `${pw}px`;
      skyBg.style.height = `${1.6 * ph}px`;

      skylineWrap.style.left = `${ox}px`;
      skylineWrap.style.top = `${oy}px`;
      skylineWrap.style.width = `${pw}px`;
      skylineWrap.style.height = `${ph}px`;

      skyCap.style.left = `${ox}px`;
      skyCap.style.top = `${oy}px`;
      skyCap.style.width = `${pw}px`;
      skyCap.style.height = `${0.652 * ph}px`;

      towerCv.style.left = `${ox + TOWER_X0 * sc}px`;
      towerCv.style.top = `${oy}px`;
      towerCv.style.width = `${TOWER_W * sc}px`;
      towerCv.style.height = `${ph}px`;

      roomEl.style.width = `${pw}px`;
      roomEl.style.height = `${ph}px`;

      L.g = {
        x: ox + 1023 * sc,
        y: oy + 510 * sc,
        w: 874 * sc,
        h: 820 * sc,
      };
      L.sEnd = phone ? Math.min(1, (0.92 * W) / L.g.w) : 1;

      // Nav Placement
      navHeader.classList.toggle('is-phone', phone);

      if (!phone) {
        const navY = (H * 67) / 1012;
        navLogo.style.left = `${(W * 93) / 1418}px`;
        navLogo.style.right = 'auto';

        const signupRight = (W * 92) / 1418;
        navSignup.style.right = `${signupRight}px`;
        navSignup.style.left = 'auto';

        const signupRect = navSignup.getBoundingClientRect();
        const langRight = Math.max((W * 216) / 1418, signupRight + signupRect.width + 16 * s);
        navLang.style.right = `${langRight}px`;
        navLang.style.left = 'auto';

        const pillRect = navPill.getBoundingClientRect();
        navPill.style.left = `${(W - pillRect.width) / 2}px`;

        navLogo.style.top = `${navY - navLogo.offsetHeight / 2}px`;
        navPill.style.top = `${navY - navPill.offsetHeight / 2}px`;
        navLang.style.top = `${navY - navLang.offsetHeight / 2}px`;
        navSignup.style.top = `${navY - navSignup.offsetHeight / 2}px`;
      } else {
        const topPad = 18 * s;
        navSignup.style.right = `${20 * s}px`;
        navSignup.style.left = 'auto';
        navSignup.style.top = `${topPad}px`;

        const signH = navSignup.offsetHeight;
        const signW = navSignup.offsetWidth;
        const rowCenterY = topPad + signH / 2;

        navLogo.style.left = `${20 * s}px`;
        navLogo.style.right = 'auto';
        navLogo.style.top = `${rowCenterY - navLogo.offsetHeight / 2}px`;

        navLang.style.right = `${20 * s + signW + 14 * s}px`;
        navLang.style.left = 'auto';
        navLang.style.top = `${rowCenterY - navLang.offsetHeight / 2}px`;

        const pillTop = topPad + signH + 12 * s;
        navPill.style.top = `${pillTop}px`;
        navPill.style.left = `${(W - navPill.offsetWidth) / 2}px`;
      }

      const navItems = [navLogo, navPill, navLang, navSignup];
      let navBottom = 0;
      for (let i = 0; i < navItems.length; i++) {
        const b = navItems[i].offsetTop + navItems[i].offsetHeight;
        if (b > navBottom) navBottom = b;
      }
      L.navBottom = navBottom;

      // Build Block & Paragraph
      buildEl.classList.toggle('is-phone', phone);
      paraEl.classList.toggle('is-phone', phone);

      if (!phone) {
        shadeEl.style.display = 'none';
        L.buildBaseX = (W * 93) / 1418;
        L.buildBaseY = Math.max(navBottom + 14 * s, (H * 169) / 1012);

        const shortScreen = H < 620;
        paraEl.classList.toggle('wrap-lines', shortScreen);
        paraEl.style.width = shortScreen ? `${0.4 * W}px` : 'auto';
        L.paraBaseX = W - (W * 68) / 1418 - paraEl.offsetWidth;
        L.paraBaseY = Math.max(navBottom + 16 * s, (H * 182) / 1012);
      } else {
        shadeEl.style.display = 'block';
        L.buildBaseX = 20 * s;
        L.buildBaseY = navBottom + 20 * s;

        paraEl.classList.add('wrap-lines');
        paraEl.style.width = `${W - 40 * s}px`;
        L.paraBaseX = 20 * s;
        L.paraBaseY = H - 0.045 * H - paraEl.offsetHeight;
      }

      // Headline "HORIZON" & Script "Own the"
      const mSky = measureInk(mCtx, 'HORIZON', '330 100px Outfit, sans-serif');
      const mCap = measureInk(mCtx, 'H', '330 100px Outfit, sans-serif');
      const capAsc100 = mCap.aAsc > 10 ? mCap.aAsc : mSky.aAsc;
      const mScr = measureInk(mCtx, 'Own the', '400 100px "Pinyon Script", cursive');

      if (!phone) {
        let wordW = (W * 1303) / 1440;
        const cap = Math.min(((150 * H) / 900) * 1.22, (wordW * 150) / 1303);
        wordW = Math.min(wordW, ((cap * 1303) / 150) * 1.25);

        const inkLeft = (W * 70) / 1440;
        const capTop = (H * 446) / 900;

        const fontSize = (100 * cap) / capAsc100;
        const inkWAtSize = mSky.inkW * (fontSize / 100);
        const scaleX = wordW / inkWAtSize;

        const fAsc = mSky.fAsc * (fontSize / 100);
        const fDesc = mSky.fDesc * (fontSize / 100);
        const halfLead = (fontSize - (fAsc + fDesc)) / 2;
        const actLeft = mSky.aLeft * (fontSize / 100);

        wordEl.style.fontSize = `${fontSize}px`;
        wordEl.style.left = `${inkLeft + actLeft * scaleX}px`;
        wordEl.style.top = `${capTop - (halfLead + (fAsc - cap))}px`;
        wordEl.style.transform = `scaleX(${scaleX})`;
        L.wordScaleX = scaleX;

        const scrTargetW = Math.min((W * 406) / 1440, (wordW * 406) / 1303);
        const scrFs = (100 * scrTargetW) / mScr.inkW;
        const scrInkH = mScr.inkH * (scrFs / 100);
        const scrFAsc = mScr.fAsc * (scrFs / 100);
        const scrFDesc = mScr.fDesc * (scrFs / 100);
        const scrHalfLead = (scrFs - (scrFAsc + scrFDesc)) / 2;
        const scrActAsc = mScr.aAsc * (scrFs / 100);
        const scrActLeft = mScr.aLeft * (scrFs / 100);

        const scrInkLeft = (W * 73) / 1440;
        const scrInkTop = capTop - scrInkH * 1.14;

        scriptEl.style.fontSize = `${scrFs}px`;
        L.scriptBaseX = scrInkLeft + scrActLeft;
        L.scriptBaseY = scrInkTop - (scrHalfLead + (scrFAsc - scrActAsc));
      } else {
        const buildBottom = L.buildBaseY + buildEl.offsetHeight;
        const scrTargetW = Math.min(W * 0.5, 260 * s);
        const scrFs = (100 * scrTargetW) / mScr.inkW;
        const scrInkH = mScr.inkH * (scrFs / 100);
        const scrFAsc = mScr.fAsc * (scrFs / 100);
        const scrFDesc = mScr.fDesc * (scrFs / 100);
        const scrHalfLead = (scrFs - (scrFAsc + scrFDesc)) / 2;
        const scrActAsc = mScr.aAsc * (scrFs / 100);
        const scrActLeft = mScr.aLeft * (scrFs / 100);

        const scrInkLeft = 20 * s;
        const scrInkTop = buildBottom + 20 * s;

        scriptEl.style.fontSize = `${scrFs}px`;
        L.scriptBaseX = scrInkLeft + scrActLeft;
        L.scriptBaseY = scrInkTop - (scrHalfLead + (scrFAsc - scrActAsc));

        const wordW = W - 40 * s;
        const cap = (wordW * 150) / 1303;
        const capTop = scrInkTop + scrInkH * 1.14;
        const fontSize = (100 * cap) / capAsc100;
        const inkWAtSize = mSky.inkW * (fontSize / 100);
        const scaleX = wordW / inkWAtSize;

        const fAsc = mSky.fAsc * (fontSize / 100);
        const fDesc = mSky.fDesc * (fontSize / 100);
        const halfLead = (fontSize - (fAsc + fDesc)) / 2;
        const actLeft = mSky.aLeft * (fontSize / 100);

        wordEl.style.fontSize = `${fontSize}px`;
        wordEl.style.left = `${20 * s + actLeft * scaleX}px`;
        wordEl.style.top = `${capTop - (halfLead + (fAsc - cap))}px`;
        wordEl.style.transform = `scaleX(${scaleX})`;
        L.wordScaleX = scaleX;
      }

      // Four Property Cards Layout
      if (!phone) {
        L.gyEnd = L.g.y;
        const topBound = navBottom + 14 * s;
        const botBound = H - 12 * s;
        const rowGap = 12 * s;
        const availH = botBound - topBound;

        let cs = s;
        let phRatio = 1;
        setCardVars(cs, phRatio);

        let cardH = cards[0].offsetHeight;

        if (2 * cardH + rowGap > availH) {
          for (let step = 0; step < 12; step++) {
            cs = Math.max(0.5, cs - 0.05);
            setCardVars(cs, phRatio);
            cardH = cards[0].offsetHeight;
            if (2 * cardH + rowGap <= availH || cs <= 0.5) break;
          }
        }

        if (2 * cardH + rowGap > availH) {
          for (let step = 0; step < 12; step++) {
            phRatio = Math.max(0.45, phRatio - 0.05);
            setCardVars(cs, phRatio);
            cardH = cards[0].offsetHeight;
            if (2 * cardH + rowGap <= availH || phRatio <= 0.45) break;
          }
        }

        if (2 * cardH + rowGap <= availH) {
          const cw = cards[0].offsetWidth;
          const mockTopY = (H * 195) / 998;
          const mockBotY = (H * 581) / 998;

          const topY = Math.min(Math.max(topBound, mockTopY), botBound - 2 * cardH - rowGap);
          const botY = Math.max(Math.min(botBound - cardH, mockBotY), topY + cardH + rowGap);

          const x0 = (W * 79) / 1418;
          const x1 = (W * (1351 - 12)) / 1418 - cw;
          const x2 = (W * 212) / 1418;
          const x3 = (W * (1221 - 12)) / 1418 - cw;

          L.cards[0] = { x: x0, y: topY, offX: -(x0 + cw + 40), tStart: 11.25, tEnd: 13.1 };
          L.cards[1] = { x: x1, y: topY, offX: W + 40, tStart: 11.25, tEnd: 13.1 };
          L.cards[2] = { x: x2, y: botY, offX: -(x2 + cw + 40), tStart: 11.55, tEnd: 13.3 };
          L.cards[3] = { x: x3, y: botY, offX: W + 40, tStart: 11.55, tEnd: 13.3 };
        } else {
          const gap1 = 8 * s;
          const cw = Math.min(266 * s, (W - 24 * s - 3 * gap1) / 4);
          const csRow = cw / 266;
          setCardVars(csRow, 0.5);
          for (let i = 0; i < 4; i++) cards[i].style.width = `${cw}px`;
          cardH = cards[0].offsetHeight;
          const totalRowW = 4 * cw + 3 * gap1;
          const startX = (W - totalRowW) / 2;
          const rowY = Math.max(topBound, H - 12 * s - cardH);

          const order = [0, 2, 1, 3];
          for (let pos = 0; pos < 4; pos++) {
            const cIdx = order[pos];
            const cx = startX + pos * (cw + gap1);
            const fromLeft = pos < 2;
            const innerPair = pos === 1 || pos === 2;
            L.cards[cIdx] = {
              x: cx,
              y: rowY,
              offX: fromLeft ? -(cx + cw + 40) : W + 40,
              tStart: innerPair ? 11.55 : 11.25,
              tEnd: innerPair ? 13.3 : 13.1,
            };
          }
        }
      } else {
        const gapP = 10 * s;
        const cw = Math.min(266 * s * 0.9, (W - 32 * s - gapP) / 2);
        const csP = cw / 266;
        let phP = 1;
        setCardVars(csP, phP);
        for (let i = 0; i < 4; i++) cards[i].style.width = `${cw}px`;
        let cardH = cards[0].offsetHeight;

        const minWindowSpace = Math.min(340 * s, 0.41 * H);
        if (H - 16 * s - (2 * cardH + gapP) < navBottom + minWindowSpace) {
          for (let step = 0; step < 10; step++) {
            phP = Math.max(0.55, phP - 0.06);
            setCardVars(csP, phP);
            for (let i = 0; i < 4; i++) cards[i].style.width = `${cw}px`;
            cardH = cards[0].offsetHeight;
            if (H - 16 * s - (2 * cardH + gapP) >= navBottom + minWindowSpace || phP <= 0.55) break;
          }
        }

        const gridW = 2 * cw + gapP;
        const gridH = 2 * cardH + gapP;
        const gridLeft = (W - gridW) / 2;
        const gridTop = H - 16 * s - gridH;

        const c0x = gridLeft;
        const c1x = gridLeft + cw + gapP;
        const r0y = gridTop;
        const r1y = gridTop + cardH + gapP;

        L.cards[0] = { x: c0x, y: r0y, offX: -(c0x + cw + 40), tStart: 11.25, tEnd: 13.1 };
        L.cards[1] = { x: c1x, y: r0y, offX: W + 40, tStart: 11.25, tEnd: 13.1 };
        L.cards[2] = { x: c0x, y: r1y, offX: -(c0x + cw + 40), tStart: 11.55, tEnd: 13.3 };
        L.cards[3] = { x: c1x, y: r1y, offX: W + 40, tStart: 11.55, tEnd: 13.3 };

        const topClearY = navBottom + 10 * s;
        const botClearY = gridTop - 6 * s;
        const availBand = Math.max(120, botClearY - topClearY);
        const spanPlate = (1235 - 175) * sc;
        L.sEnd = Math.min(1, (0.92 * W) / L.g.w, availBand / spanPlate);

        const gyTarget = Math.min(L.g.y, botClearY - (1235 - 510) * sc * L.sEnd);
        const gyMin = topClearY + (L.g.h * L.sEnd) / 2;
        L.gyEnd = Math.max(gyMin, gyTarget);
      }
    };

    // 5. High-FPS Two-Clock Render Loop (Zero Idle DOM Writes)
    let introStarted = false;
    let introT0 = 0;
    let lastNow = performance.now();
    let pCur = 0;
    let scrollTargetY = window.scrollY || window.pageYOffset || 0;
    let maskReleased = false;
    let roomVisible = false;
    let roomExtOn = false;
    let lastPaintedP = -1;
    let introFinished = false;

    const onScroll = () => {
      scrollTargetY = window.scrollY || window.pageYOffset || 0;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    const startIntro = () => {
      if (disposed || introStarted) return;
      introStarted = true;
      bakeTowerCanvas();
      computeLayout();
      introT0 = performance.now();
    };

    const failsafeTimer = setTimeout(startIntro, 3500);
    const heroReady: Promise<void> = heroImg.decode
      ? heroImg.decode().catch(() => {})
      : new Promise((res) => {
          if (heroImg.complete) res();
          else {
            heroImg.addEventListener('load', () => res(), { once: true });
            heroImg.addEventListener('error', () => res(), { once: true });
          }
        });
    const fontsReady: Promise<unknown> = document.fonts
      ? document.fonts.ready.catch(() => {})
      : Promise.resolve();

    Promise.all([heroReady, fontsReady]).then(() => {
      clearTimeout(failsafeTimer);
      startIntro();
    });

    const onResize = () => {
      scrollTargetY = window.scrollY || window.pageYOffset || 0;
      computeLayout();
    };
    window.addEventListener('resize', onResize);
    if (document.fonts && document.fonts.addEventListener) {
      document.fonts.addEventListener('loadingdone', computeLayout);
    }

    computeLayout();

    let rafId = 0;
    const render = (now: number) => {
      if (disposed) return;
      rafId = requestAnimationFrame(render);

      const dt = Math.min(0.1, Math.max(0, (now - lastNow) / 1000));
      lastNow = now;

      const W = L.W;
      const H = L.H;
      const s = L.s;

      const maxScroll = Math.max(1, 3.4 * H);
      const pT = clamp01(scrollTargetY / maxScroll);

      if (reducedMotion) {
        pCur = pT;
      } else {
        const alpha = 1 - Math.exp(-dt / 0.187);
        pCur += (pT - pCur) * alpha;
        if (Math.abs(pT - pCur) < 1e-4) pCur = pT;
      }

      let I: number;
      let T: number;
      if (reducedMotion) {
        I = 10;
        T = pT < 0.5 ? 6.8 : 13.4;
      } else {
        I = introStarted ? Math.max(0, (now - introT0) / 1000) : 0;
        T = 6.8 + pCur * 6.6;
      }

      const isIntroDone = I >= 6.05;
      if (isIntroDone && introFinished && pCur === lastPaintedP && !layoutDirty) {
        return;
      }
      introFinished = isIntroDone;
      lastPaintedP = pCur;
      layoutDirty = false;

      // Timeline 1: Intro Values
      const pPan = I >= 2.6 ? 1 : ePan(clamp01(I / 2.6));
      const panY = pPan === 1 ? 0 : lerp(0.355 * H, 0, pPan);
      const panScale = pPan === 1 ? 1 : lerp(1.13, 1, pPan);

      let skyOffsetFactor: number;
      if (I <= 1.15) {
        skyOffsetFactor = 0.45;
      } else if (I <= 2.2) {
        skyOffsetFactor = lerp(0.45, -0.063, eRise1(clamp01((I - 1.15) / 1.05)));
      } else if (I < 3.5) {
        skyOffsetFactor = lerp(-0.063, 0, eRise2(clamp01((I - 2.2) / 1.3)));
      } else {
        skyOffsetFactor = 0;
      }

      const navOp = reducedMotion || I >= 2.0 ? 1 : eNav(clamp01((I - 1.45) / 0.55));
      navHeader.style.opacity = `${navOp}`;

      const headRiseP = I >= 4.5 ? 1 : eTitle(clamp01((I - 2.6) / 1.9));
      const headIntroY = lerp(0.62 * H, 0, headRiseP) + panY;
      const headIntroOp = reducedMotion ? 1 : I < 2.6 ? 0 : clamp01((I - 2.6) / 0.22);

      const scrRiseP = I >= 4.65 ? 1 : eTitle(clamp01((I - 2.75) / 1.9));
      const scrIntroY = lerp(0.62 * H, 0, scrRiseP) + panY;
      const scrIntroOp = reducedMotion ? 1 : I < 2.75 ? 0 : clamp01((I - 2.75) / 0.22);

      const copyInP = I >= 6.0 ? 1 : eCopyIn(clamp01((I - 5.2) / 0.8));
      const copyIntroOp = reducedMotion ? 1 : copyInP;
      const copyIntroY = lerp(18 * s, 0, copyInP);

      // Timeline 2: Scroll Values
      const scrExitP = T <= 6.82 ? 0 : T >= 7.25 ? 1 : eExit((T - 6.82) / 0.43);
      const headExitP = T <= 7.0 ? 0 : T >= 7.42 ? 1 : eExit((T - 7.0) / 0.42);
      const copyExitP = T <= 6.85 ? 0 : T >= 7.35 ? 1 : eExit((T - 6.85) / 0.5);

      const headOp = headIntroOp * (1 - headExitP);
      headEl.style.opacity = `${headOp}`;
      if (headOp > 0.001) {
        headEl.style.transform = `translate3d(0, ${headIntroY + 25 * s * headExitP}px, 0)`;
      }

      const scrOp = scrIntroOp * (1 - scrExitP);
      scriptEl.style.opacity = `${scrOp}`;
      if (scrOp > 0.001) {
        scriptEl.style.transform = `translate3d(${L.scriptBaseX}px, ${L.scriptBaseY + scrIntroY + 25 * s * scrExitP}px, 0)`;
      }

      const copyOp = copyIntroOp * (1 - copyExitP);
      const copyDY = copyIntroY + 25 * s * copyExitP;
      buildEl.style.opacity = `${copyOp}`;
      paraEl.style.opacity = `${copyOp}`;
      if (copyOp > 0.001) {
        buildEl.style.transform = `translate3d(${L.buildBaseX}px, ${L.buildBaseY + copyDY}px, 0)`;
        paraEl.style.transform = `translate3d(${L.paraBaseX}px, ${L.paraBaseY + copyDY}px, 0)`;
      }
      if (L.phone) {
        shadeEl.style.opacity = `${copyOp}`;
      }

      // Pull-back & Push-in Maths
      const lnS = T <= 9.0 ? 1.93 : lnSSpline(T);
      const q = clamp01(1 - lnS / 1.93);
      const S = Math.exp(lnS) * Math.pow(L.sEnd, q);
      const gy = lerp(L.g.y, L.gyEnd, q);

      const pushRaw = T <= 7.5 ? 1 : 1 + 0.3 * ePush(clamp01((T - 7.5) / 0.85));
      const push = 1 + (pushRaw - 1) * (1 - q);

      const showRoom = T >= 8.98 && roomKeyed;
      if (showRoom !== roomVisible) {
        roomVisible = showRoom;
        roomEl.style.display = showRoom ? 'block' : 'none';
      }
      if (showRoom) {
        const needExt = S < 1.02;
        if (needExt !== roomExtOn) {
          roomExtOn = needExt;
          roomEl.classList.toggle('need-ext', needExt);
        }
        const rTx = L.g.x + S * (-L.g.x + L.ox);
        const rTy = gy + S * (-L.g.y + L.oy);
        roomEl.style.transform = `translate3d(${rTx}px, ${rTy}px, 0) scale3d(${S}, ${S}, 1)`;
      }

      const gwS = L.g.w * S;
      const ghS = L.g.h * S;
      const rl = Math.max(0, Math.min(W, L.g.x - gwS * 0.5));
      const rr = Math.max(0, Math.min(W, L.g.x + gwS * 0.5));
      const rt = Math.max(0, Math.min(H, gy - ghS * 0.5));
      const rb = Math.max(0, Math.min(H, gy + ghS * 0.5));
      const rw = Math.max(1, rr - rl);
      const rh = Math.max(1, rb - rt);
      const rcx = 0.5 * (rl + rr);
      const rcy = 0.5 * (rt + rb);
      const kc = Math.max(rw / W, rh / H);

      const viewScale = kc * panScale;
      const totScale = push * viewScale;
      const vTx = rcx - totScale * (W * 0.5);
      const vTy = rb + push * (rcy + panY - rb) - totScale * (H * 0.5);
      const viewTf = `translate3d(${vTx}px, ${vTy}px, 0) scale3d(${totScale}, ${totScale}, 1)`;

      viewEl.style.transform = viewTf;
      towerEl.style.transform = viewTf;

      const settledSkyline = I >= 3.5 && panY === 0;
      if (settledSkyline !== maskReleased) {
        maskReleased = settledSkyline;
        skylineWrap.classList.toggle('intro-mask', !settledSkyline);
        skyCap.style.display = settledSkyline ? 'block' : 'none';
        if (settledSkyline) {
          skylineWrap.style.transform = 'none';
        }
      }
      if (!settledSkyline) {
        const skyChildY = (skyOffsetFactor * H - panY) / viewScale;
        skylineWrap.style.transform = `translate3d(0, ${skyChildY}px, 0)`;
      }

      for (let i = 0; i < 4; i++) {
        const c = L.cards[i];
        const el = cards[i];
        if (T <= c.tStart) {
          if (el.style.opacity !== '0') {
            el.style.opacity = '0';
            el.style.pointerEvents = 'none';
          }
        } else {
          const cp = reducedMotion ? 1 : eCard(clamp01((T - c.tStart) / (c.tEnd - c.tStart)));
          const cx = lerp(c.offX, c.x, cp);
          if (el.style.opacity !== '1') {
            el.style.opacity = '1';
            el.style.pointerEvents = 'auto';
          }
          el.style.transform = `translate3d(${cx}px, ${c.y}px, 0)`;
        }
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      clearTimeout(failsafeTimer);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
      heroVid.removeEventListener('playing', onVidPlaying);
      if (motionQuery.removeEventListener) {
        motionQuery.removeEventListener('change', syncVideoMotion);
      } else if (motionQuery.removeListener) {
        motionQuery.removeListener(syncVideoMotion);
      }
      if (document.fonts && document.fonts.removeEventListener) {
        document.fonts.removeEventListener('loadingdone', computeLayout);
      }
    };
  }, []);

  return (
    <>
      <NavHeader
        headerRef={navHeaderRef}
        logoRef={navLogoRef}
        pillRef={navPillRef}
        langRef={navLangRef}
        signupRef={navSignupRef}
      />

      <main id="story">
        <div className="stage" id="stage" ref={stageRef}>
          {/* 2.1 View Layer */}
          <div className="t-layer" id="view" ref={viewRef}>
            <div className="sky" id="skyBg" ref={skyBgRef} />
            <div id="skylineWrap" className="intro-mask" ref={skylineWrapRef}>
              <img
                id="heroImg"
                ref={heroImgRef}
                crossOrigin="anonymous"
                src={VERANE_ASSETS.heroPlateUrl}
                alt="Twilight harbor skyline and supertall tower"
              />
              <video
                id="heroVid"
                ref={heroVidRef}
                src={VERANE_ASSETS.heroVideoUrl}
                muted
                loop
                playsInline
                preload="auto"
                crossOrigin="anonymous"
                aria-hidden="true"
              />
            </div>
            <div id="skyCap" ref={skyCapRef} />
          </div>

          {/* 2.2 Headline Layer */}
          <div className="t-layer" id="head" ref={headRef}>
            <span id="word" ref={wordRef}>
              HORIZON
            </span>
          </div>

          {/* 2.3 Tower Layer */}
          <div className="t-layer" id="tower" ref={towerRef}>
            <canvas id="towerCv" ref={towerCvRef} width={248} height={1360} aria-hidden="true" />
          </div>

          {/* 2.4 Script Layer */}
          <span className="t-layer" id="script" ref={scriptRef}>
            Own the
          </span>

          {/* 2.5 Phone Bottom Gradient Scrim */}
          <div className="shade" id="shade" ref={shadeRef} />

          {/* 2.6 Room Layer */}
          <div className="t-layer" id="room" ref={roomRef}>
            <span className="ext-l" aria-hidden="true" />
            <span className="ext-r" aria-hidden="true" />
            <canvas id="roomCv" ref={roomCvRef} width={2048} height={1360} />
          </div>

          {/* 2.7 Shape Your Future Block */}
          <div className="t-layer" id="build" ref={buildRef}>
            <div
              className="thumb"
              aria-label="Play showcase reel"
              style={{ backgroundImage: `url('${VERANE_ASSETS.houseSheetUrl}')` }}
            >
              <svg className="play-tri" viewBox="0 0 34 38" fill="none" aria-hidden="true">
                <path
                  d="M5 4.8C5 2.4 7.6 0.9 9.7 2.2L30.8 15.4C32.7 16.6 32.7 19.4 30.8 20.6L9.7 33.8C7.6 35.1 5 33.6 5 31.2V4.8Z"
                  fill="#ffffff"
                />
              </svg>
            </div>
            <div className="build-txt">
              Tour the
              <br />
              Estates.
            </div>
          </div>

          {/* 2.8 Paragraph */}
          <p className="t-layer" id="para" ref={paraRef}>
            {HERO_PARAGRAPH_LINES.map((line, idx) => (
              <React.Fragment key={idx}>
                <span className="pline">{line}</span>
                {idx < HERO_PARAGRAPH_LINES.length - 1 ? ' ' : null}
              </React.Fragment>
            ))}
          </p>

          {/* 2.9 Four Property Cards */}
          {PROPERTY_CARDS.map((card, idx) => (
            <PropertyCard
              key={card.id}
              card={card}
              index={idx}
              sheetUrl={VERANE_ASSETS.houseSheetUrl}
              ref={idx === 0 ? card0Ref : idx === 1 ? card1Ref : idx === 2 ? card2Ref : card3Ref}
            />
          ))}
        </div>
      </main>
    </>
  );
}
