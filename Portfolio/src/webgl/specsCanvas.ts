// Interactive 3D Rotating 3-Tier System Architecture & Geodesic Neural Core
// Responds directly to hovered skill / active tier ('0' = Client/UI/Android, '1' = AI & Services, '2' = Data/Cloud/Zero-Trust).
export function initSpecsCanvas(canvas: HTMLCanvasElement | null): () => void {
  if (!canvas) return () => {};
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let angle = 0.4;
  let targetPitch = 0.42;
  let currentPitch = 0.42;
  const baseSpeed = 0.0055;
  let hoverBoost = 0;
  let rafId = 0;

  let lastW = 0;
  let lastH = 0;
  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const w = Math.floor(canvas.clientWidth * dpr);
    const h = Math.floor(canvas.clientHeight * dpr);
    if (w > 0 && h > 0 && (canvas.width !== w || canvas.height !== h)) {
      canvas.width = w;
      canvas.height = h;
      lastW = w;
      lastH = h;
    }
  };

  const onEnter = () => {
    hoverBoost = 0.009;
  };
  const onLeave = () => {
    hoverBoost = 0;
    targetPitch = 0.42;
  };
  const onMove = (e: PointerEvent) => {
    const rect = canvas.getBoundingClientRect();
    if (!rect.height) return;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    targetPitch = 0.42 + ny * 0.24;
  };

  const parent = canvas.parentElement;
  parent?.addEventListener('pointerenter', onEnter);
  parent?.addEventListener('pointerleave', onLeave);
  parent?.addEventListener('pointermove', onMove, { passive: true });
  window.addEventListener('resize', resize, { passive: true });
  resize();

  interface Vec3 {
    x: number;
    y: number;
    z: number;
  }

  // Three stacked architectural tiers:
  // 01: Client, UI & Android (top)
  // 02: AI & Service Orchestration (middle)
  // 03: Data, Cloud & Zero-Trust (bottom)
  const layers = [
    { id: '0', code: '01', y: -0.58, radius: 0.56, sides: 6 },
    { id: '1', code: '02', y: 0.0, radius: 0.7, sides: 8 },
    { id: '2', code: '03', y: 0.58, radius: 0.56, sides: 6 },
  ];

  // Inner octahedral AI / orchestration core
  const coreVerts: Vec3[] = [
    { x: 0, y: -0.34, z: 0 },
    { x: 0.28, y: 0, z: 0 },
    { x: 0, y: 0, z: 0.28 },
    { x: -0.28, y: 0, z: 0 },
    { x: 0, y: 0, z: -0.28 },
    { x: 0, y: 0.34, z: 0 },
  ];
  const coreEdges: [number, number][] = [
    [0, 1], [0, 2], [0, 3], [0, 4],
    [5, 1], [5, 2], [5, 3], [5, 4],
    [1, 2], [2, 3], [3, 4], [4, 1],
  ];

  const project = (
    p: Vec3,
    rotY: number,
    pitch: number,
    cx: number,
    cy: number,
    scale: number
  ) => {
    const cosY = Math.cos(rotY);
    const sinY = Math.sin(rotY);
    const x1 = p.x * cosY - p.z * sinY;
    const z1 = p.x * sinY + p.z * cosY;

    const cosX = Math.cos(pitch);
    const sinX = Math.sin(pitch);
    const y2 = p.y * cosX - z1 * sinX;
    const z2 = p.y * sinX + z1 * cosX;

    const perspective = 1 / (1 - z2 * 0.22);
    return {
      x: cx + x1 * scale * perspective,
      y: cy + y2 * scale * perspective,
      z: z2,
    };
  };

  const draw = () => {
    resize();
    const w = canvas.width;
    const h = canvas.height;
    if (!w || !h) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    ctx.clearRect(0, 0, w, h);

    const activeLayer = canvas.dataset.activeLayer || 'all';

    const strokeMuted = 'rgba(23, 25, 24, 0.10)';
    const strokeMain = 'rgba(23, 25, 24, 0.24)';
    const strokeAccent = 'rgba(23, 25, 24, 0.86)';
    const fillAccent = 'rgba(189, 233, 220, 0.34)';
    const nodeFill = '#171918';

    if (!prefersReduced) {
      const tierBoost = activeLayer !== 'all' ? 0.004 : 0;
      angle += baseSpeed + hoverBoost + tierBoost;
      const desiredPitch =
        activeLayer === '0'
          ? 0.28
          : activeLayer === '2'
          ? 0.56
          : targetPitch;
      currentPitch += (desiredPitch - currentPitch) * 0.08;
    }

    // Center the 3-tier wireframe across the full #stack background
    const cx = w * 0.5;
    const cy = h * 0.52;
    const scale = Math.min(w * 0.42, h * 0.52);

    // 1. Project & draw the 3 architectural platform tiers
    const projectedRings = layers.map((layer, lIdx) => {
      const pts: { x: number; y: number; z: number }[] = [];
      const offset = lIdx * 0.26;
      const isFocused = activeLayer === layer.id;
      const layerScale = isFocused ? 1.07 : 1.0;

      for (let s = 0; s < layer.sides; s++) {
        const theta = (s * Math.PI * 2) / layer.sides + offset;
        pts.push(
          project(
            {
              x: Math.cos(theta) * layer.radius * layerScale,
              y: layer.y,
              z: Math.sin(theta) * layer.radius * layerScale,
            },
            angle,
            currentPitch,
            cx,
            cy,
            scale
          )
        );
      }

      ctx.beginPath();
      pts.forEach((pt, i) => {
        if (i === 0) ctx.moveTo(pt.x, pt.y);
        else ctx.lineTo(pt.x, pt.y);
      });
      ctx.closePath();

      // Subtle architectural plane tint when this specific tier is focused
      if (isFocused) {
        ctx.fillStyle = fillAccent;
        ctx.fill();
      }

      ctx.lineWidth = (isFocused ? 2.15 : activeLayer === 'all' ? 1.3 : 0.85) * dpr;
      ctx.strokeStyle = isFocused
        ? strokeAccent
        : activeLayer === 'all'
        ? strokeMain
        : strokeMuted;
      ctx.stroke();

      // Inner structural ring
      ctx.beginPath();
      ctx.lineWidth = (isFocused ? 1.35 : 0.8) * dpr;
      ctx.strokeStyle = isFocused ? strokeAccent : strokeMuted;
      pts.forEach((pt, i) => {
        const ix = cx + (pt.x - cx) * 0.62;
        const iy = cy + (pt.y - cy) * 0.62;
        if (i === 0) ctx.moveTo(ix, iy);
        else ctx.lineTo(ix, iy);
      });
      ctx.closePath();
      ctx.stroke();

      // Crisp tier code marker ('01', '02', '03') on the leftmost vertex
      const labelPt = pts.reduce((min, p) => (p.x < min.x ? p : min), pts[0]);
      ctx.font = `600 ${Math.round(12 * dpr)}px "DM Mono", monospace`;
      ctx.fillStyle = isFocused ? nodeFill : strokeMain;
      ctx.fillText(layer.code, labelPt.x - Math.round(24 * dpr), labelPt.y + Math.round(4 * dpr));

      return { pts, layer, isFocused };
    });

    // 2. Vertical architectural bus lines connecting 01 -> 02 -> 03
    ctx.lineWidth = (activeLayer === 'all' ? 1.05 : 0.75) * dpr;
    for (let i = 0; i < 6; i++) {
      const topPt = projectedRings[0].pts[i];
      const midPt = projectedRings[1].pts[Math.floor((i * 8) / 6)];
      const botPt = projectedRings[2].pts[i];

      ctx.beginPath();
      ctx.strokeStyle =
        activeLayer !== 'all' ? strokeMuted : i % 2 === 0 ? strokeMain : strokeMuted;
      ctx.moveTo(topPt.x, topPt.y);
      ctx.lineTo(midPt.x, midPt.y);
      ctx.lineTo(botPt.x, botPt.y);
      ctx.stroke();
    }

    // 3. Central 3D Octahedral AI / Orchestration Core
    const projCore = coreVerts.map((v) =>
      project(v, -angle * 1.4, currentPitch, cx, cy, scale)
    );
    ctx.lineWidth = (activeLayer === '1' ? 2.0 : 1.25) * dpr;
    ctx.strokeStyle = activeLayer === '1' || activeLayer === 'all' ? strokeAccent : strokeMuted;
    for (const [a, b] of coreEdges) {
      ctx.beginPath();
      ctx.moveTo(projCore[a].x, projCore[a].y);
      ctx.lineTo(projCore[b].x, projCore[b].y);
      ctx.stroke();
    }

    // 4. Vertex nodes & focused pulse on active tier
    const dotRadius = 3.2 * dpr;
    projectedRings.forEach(({ pts, isFocused }) => {
      if (!isFocused && activeLayer !== 'all') return;
      ctx.fillStyle = nodeFill;
      pts.forEach((pt, idx) => {
        if (!isFocused && idx % 2 !== 0) return;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, isFocused ? dotRadius * 1.35 : dotRadius, 0, Math.PI * 2);
        ctx.fill();
      });
    });

    if (!prefersReduced) {
      if (activeLayer === '0' || activeLayer === '1' || activeLayer === '2') {
        const focusLayer = layers.find((l) => l.id === activeLayer)!;
        const orbPt = project(
          {
            x: Math.cos(angle * 2.2) * focusLayer.radius * 1.07,
            y: focusLayer.y,
            z: Math.sin(angle * 2.2) * focusLayer.radius * 1.07,
          },
          angle,
          currentPitch,
          cx,
          cy,
          scale
        );
        ctx.fillStyle = nodeFill;
        ctx.beginPath();
        ctx.arc(orbPt.x, orbPt.y, dotRadius * 1.65, 0, Math.PI * 2);
        ctx.fill();
      } else {
        const pulseT = (angle * 0.8) % 1;
        const pulseY = -0.58 + pulseT * 1.16;
        const pulsePt = project({ x: 0, y: pulseY, z: 0 }, angle, currentPitch, cx, cy, scale);
        ctx.fillStyle = nodeFill;
        ctx.beginPath();
        ctx.arc(pulsePt.x, pulsePt.y, dotRadius * 1.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  };

  let isVisible = false;
  const startLoop = () => {
    if (rafId || !isVisible) return;
    rafId = requestAnimationFrame(loop);
  };

  const loop = () => {
    rafId = 0;
    if (!isVisible) return;
    draw();
    if (!prefersReduced && isVisible) {
      rafId = requestAnimationFrame(loop);
    }
  };

  const io = new IntersectionObserver(
    (entries) => {
      isVisible = Boolean(entries[0]?.isIntersecting);
      if (isVisible) {
        if (prefersReduced) {
          draw();
        } else {
          startLoop();
        }
      } else if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = 0;
      }
    },
    { threshold: 0.01 }
  );
  io.observe(canvas);

  const ro =
    typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => {
          const dpr = Math.min(window.devicePixelRatio || 1, 2);
          const nextW = Math.floor(canvas.clientWidth * dpr);
          const nextH = Math.floor(canvas.clientHeight * dpr);
          if (nextW !== lastW || nextH !== lastH) {
            draw();
          }
        })
      : null;
  ro?.observe(canvas);

  const mo = new MutationObserver(() => {
    if (prefersReduced && isVisible) {
      draw();
    }
  });
  mo.observe(canvas, { attributes: true, attributeFilter: ['data-active-layer'] });

  draw();

  return () => {
    if (rafId) cancelAnimationFrame(rafId);
    io.disconnect();
    ro?.disconnect();
    mo.disconnect();
    parent?.removeEventListener('pointerenter', onEnter);
    parent?.removeEventListener('pointerleave', onLeave);
    parent?.removeEventListener('pointermove', onMove);
    window.removeEventListener('resize', resize);
  };
}
