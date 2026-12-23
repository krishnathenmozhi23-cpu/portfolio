import React, { useEffect, useRef, useState } from 'react';
import './Hero.css';
import ShinyText from './ShinyText';

const NUM_FRAMES = 64;
const TWO_PI = Math.PI * 2;
// ~90 fps worth of smoothing — frame-rate independent
const LERP_SPEED = 6.0; // degrees per second in "exponential" units
const CURSOR_LERP = 0.12;

// Shortest-path circular angular lerp — frame-rate independent
function lerpAngle(current, target, speed, dt) {
  let diff = target - current;
  while (diff > Math.PI) diff -= TWO_PI;
  while (diff < -Math.PI) diff += TWO_PI;
  // Exponential decay: smooth regardless of frame rate
  const factor = 1 - Math.exp(-speed * dt);
  return current + diff * factor;
}

export default function Hero() {
  const canvasRef = useRef(null);
  const [ready, setReady] = useState(false);

  // GPU-resident bitmaps (fastest draw path)
  const bitmapsRef = useRef([]);
  const centerBitmapRef = useRef(null);

  const targetAngleRef = useRef(0);
  const currentAngleRef = useRef(0);
  const isCenterRef = useRef(true);
  const lastTimeRef = useRef(null);

  const mousePosRef = useRef({ x: 0, y: 0 });
  const cursorAuraPosRef = useRef({ x: 0, y: 0 });

  const cursorDotRef = useRef(null);
  const cursorAuraRef = useRef(null);

  // Cached draw rect, recomputed only on resize
  const drawRectRef = useRef({ x: 0, y: 0, w: 0, h: 0 });
  const canvasSizeRef = useRef({ w: 0, h: 0 });

  // ── 1. Load all frames as ImageBitmap (GPU decoded, fastest drawImage) ──
  useEffect(() => {
    // Init mouse/aura to center
    mousePosRef.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    cursorAuraPosRef.current = { x: window.innerWidth / 2, y: window.innerHeight / 2 };

    // Load center frame first — start rendering as soon as it's ready
    fetch('/frames/center.webp')
      .then(r => r.blob())
      .then(b => createImageBitmap(b, { resizeQuality: 'high' }))
      .then(bmp => {
        centerBitmapRef.current = bmp;
        setReady(true); // Start render loop immediately with center frame
      })
      .catch(err => {
        console.warn('Could not load center frame:', err);
        setReady(true); // Still start so fallback color is shown, not black
      });

    // 64 rotation frames — load in background, no need to block render start
    for (let i = 0; i < NUM_FRAMES; i++) {
      const filename = String(i).padStart(4, '0') + '.webp';
      fetch('/frames/' + filename)
        .then(r => r.blob())
        .then(b => createImageBitmap(b, { resizeQuality: 'high' }))
        .then(bmp => { bitmapsRef.current[i] = bmp; })
        .catch(() => { }); // ignore individual frame failures
    }
  }, []);

  // ── 2. Compute and cache draw rect (cover fit) ──
  const computeDrawRect = (canvasW, canvasH, imgW, imgH) => {
    const canvasRatio = canvasW / canvasH;
    const imgRatio = imgW / imgH;
    let x, y, w, h;
    if (canvasRatio > imgRatio) {
      w = canvasW; h = canvasW / imgRatio; x = 0; y = (canvasH - h) / 2;
    } else {
      w = canvasH * imgRatio; h = canvasH; x = (canvasW - w) / 2; y = 0;
    }
    drawRectRef.current = { x, y, w, h };
  };

  // ── 3. rAF render loop ──
  useEffect(() => {
    if (!ready || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d', { alpha: false, willReadFrequently: false });

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // Size canvas + compute initial draw rect
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Fill with themed color immediately so there's no black flash on init
    ctx.fillStyle = '#1a0a0a';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    canvasSizeRef.current = { w: canvas.width, h: canvas.height };
    const refBmp = centerBitmapRef.current;
    if (refBmp) computeDrawRect(canvas.width, canvas.height, refBmp.width, refBmp.height);

    // Resize handler — only recomputes rect, doesn't cause re-render
    const onResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      canvasSizeRef.current = { w: canvas.width, h: canvas.height };
      const bmp = centerBitmapRef.current;
      if (bmp) computeDrawRect(canvas.width, canvas.height, bmp.width, bmp.height);
    };
    window.addEventListener('resize', onResize);

    let rafId;

    const render = (timestamp) => {
      // Delta-time in seconds — makes lerp frame-rate independent
      if (lastTimeRef.current === null) lastTimeRef.current = timestamp;
      const dt = Math.min((timestamp - lastTimeRef.current) / 1000, 0.05); // cap at 50ms
      lastTimeRef.current = timestamp;

      // ── Smooth angle with delta-time exponential lerp ──
      currentAngleRef.current = lerpAngle(
        currentAngleRef.current,
        targetAngleRef.current,
        LERP_SPEED,
        dt
      );

      // ── Pick bitmap ──
      let bmp;
      if (isCenterRef.current) {
        bmp = centerBitmapRef.current;
      } else {
        let ang = currentAngleRef.current + Math.PI / 2; // rotate so UP = 0
        if (ang < 0) ang += TWO_PI;
        let idx = Math.round((ang / TWO_PI) * NUM_FRAMES) % NUM_FRAMES;
        if (idx < 0) idx += NUM_FRAMES;
        bmp = bitmapsRef.current[idx];
      }

      // ── Draw — single solid drawImage, zero ghosting ──
      if (bmp) {
        const { x, y, w, h } = drawRectRef.current;
        ctx.drawImage(bmp, x, y, w, h);
      } else {
        // Use themed color instead of black while frames are loading
        ctx.fillStyle = '#1a0a0a';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
      }

      // ── Cursor aura smooth follow ──
      const aura = cursorAuraPosRef.current;
      const mouse = mousePosRef.current;
      aura.x += (mouse.x - aura.x) * CURSOR_LERP;
      aura.y += (mouse.y - aura.y) * CURSOR_LERP;

      if (cursorDotRef.current) {
        cursorDotRef.current.style.left = mouse.x + 'px';
        cursorDotRef.current.style.top = mouse.y + 'px';
      }
      if (cursorAuraRef.current) {
        cursorAuraRef.current.style.left = aura.x + 'px';
        cursorAuraRef.current.style.top = aura.y + 'px';
      }

      rafId = requestAnimationFrame(render);
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', onResize);
    };
  }, [ready]);

  // ── 4. Mouse tracking ──
  useEffect(() => {
    const onMove = (e) => {
      mousePosRef.current = { x: e.clientX, y: e.clientY };

      const cx = window.innerWidth / 2;
      const cy = window.innerHeight / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const dist = Math.sqrt(dx * dx + dy * dy);
      const radius = Math.min(window.innerWidth, window.innerHeight) * 0.12;

      if (dist < radius) {
        isCenterRef.current = true;
      } else {
        isCenterRef.current = false;
        targetAngleRef.current = Math.atan2(dy, dx);
      }
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  const onEnter = () => cursorAuraRef.current?.classList.add('interactive');
  const onLeave = () => cursorAuraRef.current?.classList.remove('interactive');

  return (
    <div className="hero-container">
      <div className="cursor-dot" ref={cursorDotRef} />
      <div className="cursor-aura" ref={cursorAuraRef} />

      {/* Name placed behind character frames */}
      <div
        className="hero-backdrop-title"
        onMouseEnter={onEnter}
        onMouseLeave={onLeave}
      >
        <h1 className="name-backdrop">
          <ShinyText
            text="KRISHNA KUMAR MURALI"
            speed={2.2}
            delay={0.2}
            color="#8c8c8c"
            shineColor="#ffffff"
            spread={120}
            direction="left"
            yoyo={false}
            pauseOnHover={false}
          />
        </h1>
      </div>


      <canvas ref={canvasRef} className="character-canvas" />
    </div>
  );
}

