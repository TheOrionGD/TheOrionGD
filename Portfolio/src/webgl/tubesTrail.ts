// Interactive Neon-Sage Ribbon & Tube Pointer Trail Canvas
// Click canvas to cycle curated mineral/sage/amber palette. Respects prefers-reduced-motion.
export function initTubesTrail(canvas: HTMLCanvasElement | null): () => void {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return () => {};

  const palettes = [
    ['#48634B', '#7EA383', '#A7C4AA'],
    ['#3D5740', '#5A8460', '#C4D6C6'],
    ['#4A6B5D', '#769E8E', '#D5B26E'],
  ];
  let paletteIdx = 0;

  interface Point {
    x: number;
    y: number;
    vx: number;
    vy: number;
  }

  const chains: Point[][] = Array.from({ length: 3 }, () =>
    Array.from({ length: 18 }, () => ({ x: 0, y: 0, vx: 0, vy: 0 }))
  );

  let pointerX = canvas.clientWidth * 0.55;
  let pointerY = canvas.clientHeight * 0.45;
  let initialized = false;
  let rafId = 0;

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(canvas.clientWidth * dpr);
    const h = Math.floor(canvas.clientHeight * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      if (!initialized) {
        pointerX = canvas.clientWidth * 0.55;
        pointerY = canvas.clientHeight * 0.45;
        chains.forEach((chain) => {
          chain.forEach((pt) => {
            pt.x = pointerX;
            pt.y = pointerY;
          });
        });
        initialized = true;
      }
    }
  };

  const onMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    pointerX = e.clientX - rect.left;
    pointerY = e.clientY - rect.top;
  };

  const onClick = () => {
    paletteIdx = (paletteIdx + 1) % palettes.length;
  };

  const host = canvas.parentElement;
  host?.addEventListener('pointermove', onMove, { passive: true });
  host?.addEventListener('click', onClick);
  window.addEventListener('resize', resize, { passive: true });
  resize();

  let tick = 0;
  let isVisible = true;

  const render = () => {
    rafId = 0;
    if (!isVisible) return;

    resize();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = canvas.width;
    const h = canvas.height;
    ctx.clearRect(0, 0, w, h);

    tick += 0.025;
    const activePalette = palettes[paletteIdx];

    chains.forEach((chain, cIdx) => {
      const targetX = pointerX + Math.cos(tick + cIdx * 2.1) * 18;
      const targetY = pointerY + Math.sin(tick * 1.2 + cIdx * 2.1) * 14;

      const head = chain[0];
      head.vx = (head.vx + (targetX - head.x) * 0.16) * 0.72;
      head.vy = (head.vy + (targetY - head.y) * 0.16) * 0.72;
      head.x += head.vx;
      head.y += head.vy;

      for (let i = 1; i < chain.length; i++) {
        const prev = chain[i - 1];
        const curr = chain[i];
        curr.x += (prev.x - curr.x) * 0.38;
        curr.y += (prev.y - curr.y) * 0.38;
      }

      ctx.beginPath();
      ctx.strokeStyle = activePalette[cIdx % activePalette.length];
      ctx.globalAlpha = 0.24;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.lineWidth = (3.5 - cIdx * 0.7) * dpr;

      for (let i = 0; i < chain.length; i++) {
        const px = chain[i].x * dpr;
        const py = chain[i].y * dpr;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.stroke();
    });

    ctx.globalAlpha = 1;
    if (isVisible) {
      rafId = requestAnimationFrame(render);
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      isVisible = Boolean(entries[0]?.isIntersecting);
      if (isVisible && !rafId) {
        rafId = requestAnimationFrame(render);
      } else if (!isVisible && rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { threshold: 0.01 }
  );
  io.observe(canvas);

  rafId = requestAnimationFrame(render);

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    io.disconnect();
    host?.removeEventListener('pointermove', onMove);
    host?.removeEventListener('click', onClick);
    window.removeEventListener('resize', resize);
  };
}
