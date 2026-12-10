'use client';

import React, { useEffect, useRef } from 'react';

export interface TearCanvasProps {
  /** Top "paper" image URL (e.g. '/images/cover.jpg' or external CORS URL) */
  topImageUrl: string;
  /** Product / visual image revealed underneath when the paper tears open */
  revealImageUrl: string;
  /** Optional transparent PNG/WebP cutout draped over the bottom torn edge (pass null to disable) */
  overlayCutoutUrl?: string | null;
  /** 'center-hole' for Hero oval tear; 'vertical-split' for 60% slanted Day/Night tear */
  mode: 'center-hole' | 'vertical-split';
  /** Seconds before cursor tears finish healing (default 2.8) */
  tearLife?: number;
  /** Optional callback fired on first pointer move/click */
  onFirstInteract?: () => void;
  ariaLabel?: string;
}

const VERT_SRC = `
  attribute vec2 aPos;
  varying vec2 vUv;
  void main() {
    vUv = aPos * 0.5 + 0.5;
    gl_Position = vec4(aPos, 0.0, 1.0);
  }
`;

const FRAG_SRC = `
  precision highp float;
  varying vec2 vUv;

  uniform sampler2D uSky;
  uniform sampler2D uUnder;
  uniform sampler2D uHand;

  uniform vec2 uRes;
  uniform float uSkyAspect;
  uniform float uUnderAspect;
  uniform float uTime;
  uniform float uOpen;
  uniform float uMode;
  uniform float uHasHand;
  uniform vec2 uPtr;
  uniform vec3 uCursor;
  uniform vec4 uTears[18];

  float hash(vec2 p) {
    p = fract(p * vec2(127.1, 311.7));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }

  float vnoise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = hash(i);
    float b = hash(i + vec2(1.0, 0.0));
    float c = hash(i + vec2(0.0, 1.0));
    float d = hash(i + vec2(1.0, 1.0));
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  float fbmLow(vec2 p) {
    float v = 0.0;
    v += 0.58 * vnoise(p);
    v += 0.29 * vnoise(p * 2.13 + 3.1);
    v += 0.13 * vnoise(p * 4.27 + 7.4);
    return v;
  }

  float smax(float a, float b, float k) {
    float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0);
    return mix(a, b, h) + k * h * (1.0 - h);
  }

  vec2 coverUv(vec2 uv, float canvasAsp, float texAsp, float zoom, vec2 shift) {
    vec2 sc = vec2(1.0);
    if (canvasAsp > texAsp) {
      sc.y = texAsp / canvasAsp;
    } else {
      sc.x = canvasAsp / texAsp;
    }
    vec2 c = (uv - 0.5) * sc / zoom + 0.5 + shift;
    return clamp(c, 0.001, 0.999);
  }

  void main() {
    float aspect = uRes.x / max(1.0, uRes.y);
    vec2 p = vec2((vUv.x - 0.5) * aspect, vUv.y - 0.5);

    float dRaw = -4.0;

    if (uMode < 0.5) {
      if (uOpen > 0.001) {
        vec2 c0 = vec2(0.0, -0.03);
        vec2 q = vec2((p.x - c0.x) / 0.86, p.y - c0.y);
        float bNoise = (fbmLow(q * 3.2 + 1.9) * 2.0 - 1.0) * 0.08 * smoothstep(0.0, 0.35, uOpen);
        dRaw = (0.235 * uOpen + bNoise) - length(q);
      }
    } else {
      if (uOpen > 0.001) {
        float splitX = mix(0.68 * aspect, 0.10 * aspect, uOpen);
        float lNoise = (fbmLow(vec2(p.y * 2.35 + 1.4, 3.9)) * 2.0 - 1.0) * 0.17;
        float lineX = splitX + 0.075 * p.y + lNoise;
        dRaw = p.x - lineX;
      }
    }

    for (int i = 0; i < 18; i++) {
      vec4 tr = uTears[i];
      if (tr.z > 0.0005) {
        float dt = tr.z - length(p - tr.xy);
        dRaw = smax(dRaw, dt, 0.045);
      }
    }

    if (uCursor.z > 0.0005) {
      float dc = uCursor.z - length(p - uCursor.xy);
      dRaw = smax(dRaw, dc, 0.045);
    }

    float eNoise = (vnoise(p * 13.0) * 2.0 - 1.0) * 0.05
                 + (vnoise(p * 42.0) * 2.0 - 1.0) * 0.022
                 + (vnoise(p * 120.0) * 2.0 - 1.0) * 0.006;
    float d = dRaw + eNoise;

    float drift = sin(uTime * 0.0523598) * 0.012;
    vec2 flow = (vec2(
      vnoise(p * 2.1 + vec2(uTime * 0.025, 0.0)),
      vnoise(p * 2.1 + vec2(4.7, -uTime * 0.022))
    ) - 0.5) * 0.006;

    vec2 skyShift = vec2(drift, 0.0) + flow + uPtr * 0.006;
    vec2 skyUv = coverUv(vUv, aspect, uSkyAspect, 1.06, skyShift);
    vec3 skyCol = texture2D(uSky, skyUv).rgb;

    vec2 underShift = -uPtr * 0.016;
    vec2 underUv = coverUv(vUv, aspect, uUnderAspect, 1.10, underShift);
    vec3 underCol = texture2D(uUnder, underUv).rgb;

    float aa = 1.6 / max(300.0, uRes.y);
    float holeMask = smoothstep(-aa, aa, d);
    float outD = max(0.0, -d);

    float coreW = mix(0.007, 0.023, vnoise(p * 18.5 + 6.1));
    float coreMask = (1.0 - holeMask) * (1.0 - smoothstep(coreW - aa, coreW + aa, outD));

    float lipD = max(0.0, outD - coreW);
    float lipBand = (1.0 - smoothstep(0.0, 0.05, lipD)) * smoothstep(0.0, 0.005, lipD);
    float lipHi = 0.032 * exp(-lipD * 260.0);
    vec3 litSky = skyCol * (1.0 - 0.13 * lipBand) + lipHi;

    float fibre = (vnoise(p * 185.0) - 0.5) * 0.045;
    float rimDark = mix(0.88, 1.0, smoothstep(0.0, coreW * 0.5, outD));
    vec3 paperCoreCol = (vec3(0.953, 0.925, 0.882) + fibre) * rimDark;

    float innerShadow = mix(0.42, 1.0, smoothstep(0.0, 0.075, max(0.0, d)));
    vec3 holeCol = underCol * innerShadow;

    vec3 col = mix(litSky, paperCoreCol, clamp(coreMask / max(0.0001, 1.0 - holeMask), 0.0, 1.0));
    col = mix(col, holeCol, holeMask);

    if (uHasHand > 0.5 && uOpen > 0.46) {
      float handProg = smoothstep(0.48, 0.96, uOpen);
      float drop = (1.0 - handProg) * 0.05;
      vec2 hCenter = vec2(0.045, -0.195 + drop);

      vec2 shCenter = hCenter + vec2(0.015, -0.020);
      vec2 shUv = (p - shCenter) / 0.5 + 0.5;
      if (shUv.x > 0.01 && shUv.x < 0.99 && shUv.y > 0.01 && shUv.y < 0.99) {
        float sA = (
          texture2D(uHand, clamp(shUv + vec2(0.014, 0.0), 0.002, 0.998)).a +
          texture2D(uHand, clamp(shUv - vec2(0.014, 0.0), 0.002, 0.998)).a +
          texture2D(uHand, clamp(shUv + vec2(0.0, 0.014), 0.002, 0.998)).a +
          texture2D(uHand, clamp(shUv - vec2(0.0, 0.014), 0.002, 0.998)).a
        ) * 0.25;
        float shWrist = smoothstep(0.12, 0.60, length(vec2(1.0 - shUv.x, 1.0 - shUv.y)));
        float paperShadow = sA * shWrist * handProg * (1.0 - holeMask) * 0.42;
        col *= (1.0 - paperShadow);
      }

      vec2 hUv = (p - hCenter) / 0.5 + 0.5;
      if (hUv.x > 0.002 && hUv.x < 0.998 && hUv.y > 0.002 && hUv.y < 0.998) {
        vec4 hSample = texture2D(uHand, hUv);
        float wristDist = length(vec2(1.0 - hUv.x, 1.0 - hUv.y));
        float edgeFeather = smoothstep(0.99, 0.85, hUv.x) * smoothstep(0.99, 0.84, hUv.y);
        float wristFade = smoothstep(0.12, 0.60, wristDist) * edgeFeather;
        float hAlpha = hSample.a * wristFade * handProg;
        float hLight = mix(1.0, 0.62, smoothstep(-0.018, 0.028, d));
        col = mix(col, hSample.rgb * hLight, hAlpha);
      }
    }

    float grain = (hash(gl_FragCoord.xy + fract(uTime * 0.73) * 1000.0) * 2.0 - 1.0) * 0.009;
    col = clamp(col + grain, 0.0, 1.0);

    gl_FragColor = vec4(col, 1.0);
  }
`;

function loadImage(url: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = reject;
    img.src = url;
  });
}

function easeOpenOvershoot(t: number): number {
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  const q = 1 - Math.pow(1 - t, 4);
  const bump = Math.sin(t * Math.PI) * 0.065 * (1 - t * 0.4);
  return q + bump;
}

interface TearStamp {
  x: number;
  y: number;
  maxR: number;
  born: number;
  life: number;
}

export default function TearCanvas({
  topImageUrl,
  revealImageUrl,
  overlayCutoutUrl = null,
  mode,
  tearLife = 2.8,
  onFirstInteract,
  ariaLabel = 'Interactive torn paper canvas',
}: TearCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const firstInteractRef = useRef(onFirstInteract);
  firstInteractRef.current = onFirstInteract;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const parent = canvas.parentElement || canvas;

    const gl = (canvas.getContext('webgl', {
      alpha: false,
      antialias: false,
      premultipliedAlpha: false,
    }) || canvas.getContext('experimental-webgl')) as WebGLRenderingContext | null;
    if (!gl) return;

    const compile = (type: number, src: string) => {
      const sh = gl.createShader(type);
      if (!sh) return null;
      gl.shaderSource(sh, src);
      gl.compileShader(sh);
      if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
        gl.deleteShader(sh);
        return null;
      }
      return sh;
    };

    const vs = compile(gl.VERTEX_SHADER, VERT_SRC);
    const fs = compile(gl.FRAGMENT_SHADER, FRAG_SRC);
    if (!vs || !fs) return;

    const prog = gl.createProgram();
    if (!prog) return;
    gl.attachShader(prog, vs);
    gl.attachShader(prog, fs);
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
    gl.useProgram(prog);

    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(
      gl.ARRAY_BUFFER,
      new Float32Array([-1, -1, 1, -1, -1, 1, -1, 1, 1, -1, 1, 1]),
      gl.STATIC_DRAW
    );
    const aPos = gl.getAttribLocation(prog, 'aPos');
    gl.enableVertexAttribArray(aPos);
    gl.vertexAttribPointer(aPos, 2, gl.FLOAT, false, 0, 0);

    const locs = {
      uSky: gl.getUniformLocation(prog, 'uSky'),
      uUnder: gl.getUniformLocation(prog, 'uUnder'),
      uHand: gl.getUniformLocation(prog, 'uHand'),
      uRes: gl.getUniformLocation(prog, 'uRes'),
      uSkyAspect: gl.getUniformLocation(prog, 'uSkyAspect'),
      uUnderAspect: gl.getUniformLocation(prog, 'uUnderAspect'),
      uTime: gl.getUniformLocation(prog, 'uTime'),
      uOpen: gl.getUniformLocation(prog, 'uOpen'),
      uMode: gl.getUniformLocation(prog, 'uMode'),
      uHasHand: gl.getUniformLocation(prog, 'uHasHand'),
      uPtr: gl.getUniformLocation(prog, 'uPtr'),
      uCursor: gl.getUniformLocation(prog, 'uCursor'),
      uTears: gl.getUniformLocation(prog, 'uTears[0]'),
    };

    const makeEmptyTex = () => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texImage2D(
        gl.TEXTURE_2D,
        0,
        gl.RGBA,
        1,
        1,
        0,
        gl.RGBA,
        gl.UNSIGNED_BYTE,
        new Uint8Array([0, 0, 0, 0])
      );
      return tex;
    };

    const makeImageTex = (img: HTMLImageElement) => {
      const tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      return tex;
    };

    let texSky = makeEmptyTex();
    let texUnder = makeEmptyTex();
    let texHand = makeEmptyTex();
    let skyAspect = 16 / 9;
    let underAspect = 16 / 9;
    let hasHand = 0;
    let ready = false;
    let onScreen = true;
    let needsStaticDraw = true;
    let openStartTime = -1;
    let disposed = false;

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let reducedMotion = motionQuery.matches;
    const onMotionChange = (e: MediaQueryListEvent) => {
      reducedMotion = e.matches;
      needsStaticDraw = true;
    };
    motionQuery.addEventListener?.('change', onMotionChange);

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      const w = Math.max(1, Math.round(rect.width * dpr));
      const h = Math.max(1, Math.round(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
        needsStaticDraw = true;
      }
    };
    resize();
    window.addEventListener('resize', resize);

    let visIO: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      visIO = new IntersectionObserver(
        (entries) => {
          onScreen = entries.some((e) => e.isIntersecting);
        },
        { threshold: 0.01 }
      );
      visIO.observe(canvas);
    }

    const ptrTarget: [number, number] = [0, 0];
    const ptrCur: [number, number] = [0, 0];
    const cursorPos: [number, number] = [0, 0];
    let cursorInside = false;
    let cursorR = 0;
    let lastDropPos: [number, number] | null = null;
    const tears: TearStamp[] = [];
    const tearUniformBuf = new Float32Array(18 * 4);

    const eventToP = (clientX: number, clientY: number) => {
      const rect = canvas.getBoundingClientRect();
      const ux = (clientX - rect.left) / Math.max(1, rect.width);
      const uy = 1 - (clientY - rect.top) / Math.max(1, rect.height);
      const aspect = rect.width / Math.max(1, rect.height);
      return {
        px: (ux - 0.5) * aspect,
        py: uy - 0.5,
        nx: ux * 2 - 1,
        ny: uy * 2 - 1,
      };
    };

    const spawnTear = (px: number, py: number, maxR: number, life: number) => {
      if (reducedMotion) return;
      if (tears.length >= 18) tears.shift();
      tears.push({ x: px, y: py, maxR, born: performance.now() / 1000, life });
    };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion) return;
      const pt = eventToP(e.clientX, e.clientY);
      ptrTarget[0] = pt.nx;
      ptrTarget[1] = pt.ny;
      cursorPos[0] = pt.px;
      cursorPos[1] = pt.py;
      cursorInside = true;
      firstInteractRef.current?.();

      if (!lastDropPos) {
        lastDropPos = [pt.px, pt.py];
        spawnTear(pt.px, pt.py, 0.085 + Math.random() * 0.03, tearLife);
      } else if (Math.hypot(pt.px - lastDropPos[0], pt.py - lastDropPos[1]) >= 0.055) {
        lastDropPos = [pt.px, pt.py];
        spawnTear(pt.px, pt.py, 0.085 + Math.random() * 0.03, tearLife);
      }
    };

    const onPointerLeave = () => {
      cursorInside = false;
      ptrTarget[0] = 0;
      ptrTarget[1] = 0;
      lastDropPos = null;
    };

    const onPointerDown = (e: PointerEvent) => {
      if (reducedMotion) return;
      const targetEl = e.target as HTMLElement | null;
      if (targetEl?.closest?.('a, button')) return;
      const pt = eventToP(e.clientX, e.clientY);
      cursorPos[0] = pt.px;
      cursorPos[1] = pt.py;
      cursorInside = true;
      firstInteractRef.current?.();
      spawnTear(pt.px, pt.py, 0.17, 4.2);
    };

    parent.addEventListener('pointermove', onPointerMove);
    parent.addEventListener('pointerleave', onPointerLeave);
    parent.addEventListener('pointerdown', onPointerDown);

    // Load textures
    const loaders: Promise<HTMLImageElement | null>[] = [
      loadImage(topImageUrl),
      loadImage(revealImageUrl),
      overlayCutoutUrl ? loadImage(overlayCutoutUrl) : Promise.resolve(null),
    ];

    Promise.all(loaders)
      .then(([topImg, underImg, handImg]) => {
        if (disposed || !topImg || !underImg) return;
        texSky = makeImageTex(topImg);
        skyAspect = topImg.naturalWidth / Math.max(1, topImg.naturalHeight);
        texUnder = makeImageTex(underImg);
        underAspect = underImg.naturalWidth / Math.max(1, underImg.naturalHeight);
        if (handImg) {
          texHand = makeImageTex(handImg);
          hasHand = 1;
        } else {
          hasHand = 0;
        }
        ready = true;
        openStartTime = performance.now() / 1000 + 0.35;
        needsStaticDraw = true;
      })
      .catch(() => {});

    let rafId = 0;
    let prevSec = performance.now() / 1000;

    const tick = (nowMs: number) => {
      rafId = requestAnimationFrame(tick);
      const nowSec = nowMs / 1000;
      const dt = Math.min(0.1, Math.max(0.001, nowSec - prevSec));
      prevSec = nowSec;

      if (!ready || !onScreen) return;
      if (reducedMotion && !needsStaticDraw) return;

      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.useProgram(prog);

      let openVal = 1;
      if (!reducedMotion) {
        openVal =
          nowSec < openStartTime
            ? 0
            : easeOpenOvershoot(Math.min(1, (nowSec - openStartTime) / 1.5));
      }

      const lerpK = Math.min(1, dt * 8);
      ptrCur[0] += (ptrTarget[0] - ptrCur[0]) * lerpK;
      ptrCur[1] += (ptrTarget[1] - ptrCur[1]) * lerpK;
      const targetCR = cursorInside && !reducedMotion ? 0.075 : 0;
      cursorR += (targetCR - cursorR) * Math.min(1, dt * 14);

      tearUniformBuf.fill(0);
      for (let i = tears.length - 1; i >= 0; i--) {
        if ((nowSec - tears[i].born) / tears[i].life >= 1) tears.splice(i, 1);
      }
      for (let i = 0; i < tears.length && i < 18; i++) {
        const tr = tears[i];
        const age = Math.max(0, Math.min(1, (nowSec - tr.born) / tr.life));
        let sc: number;
        if (age < 0.07) {
          const g = age / 0.07;
          sc = g * g * (3 - 2 * g);
        } else {
          const s = 1 - (age - 0.07) / 0.93;
          sc = s * s * (3 - 2 * s);
        }
        const b = i * 4;
        tearUniformBuf[b] = tr.x;
        tearUniformBuf[b + 1] = tr.y;
        tearUniformBuf[b + 2] = tr.maxR * sc;
      }

      gl.activeTexture(gl.TEXTURE0);
      gl.bindTexture(gl.TEXTURE_2D, texSky);
      gl.uniform1i(locs.uSky, 0);

      gl.activeTexture(gl.TEXTURE1);
      gl.bindTexture(gl.TEXTURE_2D, texUnder);
      gl.uniform1i(locs.uUnder, 1);

      gl.activeTexture(gl.TEXTURE2);
      gl.bindTexture(gl.TEXTURE_2D, texHand);
      gl.uniform1i(locs.uHand, 2);

      gl.uniform2f(locs.uRes, canvas.width, canvas.height);
      gl.uniform1f(locs.uSkyAspect, skyAspect);
      gl.uniform1f(locs.uUnderAspect, underAspect);
      gl.uniform1f(locs.uTime, reducedMotion ? 0 : nowSec);
      gl.uniform1f(locs.uOpen, openVal);
      gl.uniform1f(locs.uMode, mode === 'center-hole' ? 0 : 1);
      gl.uniform1f(locs.uHasHand, hasHand);
      gl.uniform2f(locs.uPtr, reducedMotion ? 0 : ptrCur[0], reducedMotion ? 0 : ptrCur[1]);
      gl.uniform3f(locs.uCursor, cursorPos[0], cursorPos[1], cursorR);
      gl.uniform4fv(locs.uTears, tearUniformBuf);

      gl.drawArrays(gl.TRIANGLES, 0, 6);
      needsStaticDraw = false;
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      disposed = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      motionQuery.removeEventListener?.('change', onMotionChange);
      visIO?.disconnect();
      parent.removeEventListener('pointermove', onPointerMove);
      parent.removeEventListener('pointerleave', onPointerLeave);
      parent.removeEventListener('pointerdown', onPointerDown);
    };
  }, [topImageUrl, revealImageUrl, overlayCutoutUrl, mode, tearLife]);

  return <canvas ref={canvasRef} className="tear-canvas" aria-label={ariaLabel} />;
}
