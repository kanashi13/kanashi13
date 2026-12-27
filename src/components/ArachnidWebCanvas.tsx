import { useEffect, useRef, useState } from 'react';
import { GENERATED_ASSETS } from '../data/profileData';

const PAIRS = ['A—T', 'G—C', 'C—G', 'T—A', 'G—C', 'A—T', 'T—A', 'C—G'];

export function ArachnidWebCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [rotationReadout, setRotationReadout] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [webTension, setWebTension] = useState(true);
  const [imgFailed, setImgFailed] = useState(false);

  const stateRef = useRef({
    angle: 0,
    dragOffset: 0,
    dragging: false,
    lastX: 0,
    pointerX: -1000,
    pointerY: -1000,
    pointerInside: false,
    velocity: 0.008,
    paused: false,
    webTension: true,
  });

  useEffect(() => {
    stateRef.current.paused = isPaused;
  }, [isPaused]);

  useEffect(() => {
    stateRef.current.webTension = webTension;
  }, [webTension]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let resizeRafId = 0;
    let width = 0;
    let height = 0;
    let lastPixelW = 0;
    let lastPixelH = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let lastLabelUpdate = 0;

    const resize = () => {
      const rect = container.getBoundingClientRect();
      const nextW = rect.width;
      const nextH = rect.height;
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      const pixelW = Math.max(1, Math.floor(nextW * nextDpr));
      const pixelH = Math.max(1, Math.floor(nextH * nextDpr));
      if (pixelW === lastPixelW && pixelH === lastPixelH) {
        return;
      }
      width = nextW;
      height = nextH;
      dpr = nextDpr;
      lastPixelW = pixelW;
      lastPixelH = pixelH;
      canvas.width = pixelW;
      canvas.height = pixelH;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(() => {
      if (resizeRafId) {
        cancelAnimationFrame(resizeRafId);
      }
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = 0;
        resize();
      });
    });
    ro.observe(container);
      dpr = nextDpr;
      lastPixelW = pixelW;
      lastPixelH = pixelH;
      canvas.width = pixelW;
      canvas.height = pixelH;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(() => {
      if (resizeRafId) {
        cancelAnimationFrame(resizeRafId);
      }
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = 0;
        resize();
      });
    });
    ro.observe(container);

    const renderFrame = (time: number) => {
      const s = stateRef.current;
      if (!s.paused && !s.dragging && !prefersReducedMotion) {
        s.angle += s.velocity;
      }

      ctx.clearRect(0, 0, width, height);

      const cx = width * 0.5;
      const cy = height * 0.5;
      const maxWebR = Math.hypot(width, height) * 0.58;

      const coreGlow = ctx.createRadialGradient(cx, cy, 8, cx, cy, Math.max(width, height) * 0.5);
      coreGlow.addColorStop(0, 'rgba(220, 38, 38, 0.22)');
      coreGlow.addColorStop(0.45, 'rgba(127, 29, 29, 0.08)');
      coreGlow.addColorStop(1, 'rgba(5, 5, 7, 0)');
      ctx.fillStyle = coreGlow;
      ctx.fillRect(0, 0, width, height);

      const spokes = 13;
      const rings = 6;
      const warpVertex = (x: number, y: number) => {
        if (!s.webTension || !s.pointerInside) return { x, y, dist: 999 };
        const dx = x - s.pointerX;
        const dy = y - s.pointerY;
        const dist = Math.hypot(dx, dy);
        const radiusInfluence = 135;
        if (dist < radiusInfluence && dist > 0.1) {
          const force = (1 - dist / radiusInfluence) * 18;
          return {
            x: x - (dx / dist) * force,
            y: y - (dy / dist) * force,
            dist,
          };
        }
        return { x, y, dist };
      };

      for (let i = 0; i < spokes; i++) {
        const theta = (Math.PI * 2 * i) / spokes - Math.PI / 2 + s.angle * 0.06;
        const ex = cx + Math.cos(theta) * maxWebR;
        const ey = cy + Math.sin(theta) * maxWebR;
        const midX = cx + Math.cos(theta) * maxWebR * 0.5;
        const midY = cy + Math.sin(theta) * maxWebR * 0.5;
        const warpedMid = warpVertex(midX, midY);

        const isNearPointer = warpedMid.dist < 145;
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.quadraticCurveTo(warpedMid.x, warpedMid.y, ex, ey);
        ctx.strokeStyle = isNearPointer
          ? 'rgba(239, 68, 68, 0.52)'
          : i === 0
            ? 'rgba(220, 38, 38, 0.28)'
            : 'rgba(234, 232, 227, 0.10)';
        ctx.lineWidth = isNearPointer ? 1.1 : 0.7;
        ctx.stroke();
      }

      for (let rIdx = 1; rIdx <= rings; rIdx++) {
        const ringR = Math.min(width, height) * 0.11 * rIdx;
        ctx.beginPath();
        for (let i = 0; i <= spokes; i++) {
          const theta = (Math.PI * 2 * (i % spokes)) / spokes - Math.PI / 2 + s.angle * 0.06;
          const vx = cx + Math.cos(theta) * ringR;
          const vy = cy + Math.sin(theta) * ringR;
          const wv = warpVertex(vx, vy);

          if (i === 0) {
            ctx.moveTo(wv.x, wv.y);
          } else {
            const prevTheta =
              (Math.PI * 2 * ((i - 1) % spokes)) / spokes - Math.PI / 2 + s.angle * 0.06;
            const midTheta = prevTheta + Math.PI / spokes;
            const ctrlR = ringR * 0.9;
            const cpx = cx + Math.cos(midTheta) * ctrlR;
            const cpy = cy + Math.sin(midTheta) * ctrlR;
            const wc = warpVertex(cpx, cpy);
            ctx.quadraticCurveTo(wc.x, wc.y, wv.x, wv.y);
          }
        }
        ctx.strokeStyle =
          rIdx === 3 ? 'rgba(220, 38, 38, 0.22)' : 'rgba(234, 232, 227, 0.08)';
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }

      const helixCount = 26;
      const verticalSpan = height * 0.8;
      const radius = Math.min(width * 0.22, 122);
      const tiltRad = 0.34;
      const cosTilt = Math.cos(tiltRad);
      const sinTilt = Math.sin(tiltRad);

      const pointsA: Array<{ x: number; y: number; z: number; idx: number }> = [];
      const pointsB: Array<{ x: number; y: number; z: number; idx: number }> = [];

      for (let i = 0; i < helixCount; i++) {
        const t = i / (helixCount - 1) - 0.5;
        const localY = t * verticalSpan;
        const phase = i * 0.44 + s.angle + s.dragOffset;
        const xA = Math.cos(phase) * radius;
        const zA = Math.sin(phase) * radius;
        const xB = Math.cos(phase + Math.PI) * radius;
        const zB = Math.sin(phase + Math.PI) * radius;

        const rotXA = xA * cosTilt - localY * sinTilt;
        const rotYA = xA * sinTilt + localY * cosTilt;
        const rotXB = xB * cosTilt - localY * sinTilt;
        const rotYB = xB * sinTilt + localY * cosTilt;

        const perspA = 1 / (1 - zA / 560);
        const perspB = 1 / (1 - zB / 560);

        pointsA.push({ x: cx + rotXA * perspA, y: cy + rotYA * perspA, z: zA, idx: i });
        pointsB.push({ x: cx + rotXB * perspB, y: cy + rotYB * perspB, z: zB, idx: i });
      }

      const drawStrand = (pts: typeof pointsA, strokeColor: string) => {
        ctx.beginPath();
        pts.forEach((p, idx) => {
          if (idx === 0) ctx.moveTo(p.x, p.y);
          else ctx.lineTo(p.x, p.y);
        });
        ctx.strokeStyle = strokeColor;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      };

      drawStrand(pointsA, 'rgba(220, 38, 38, 0.75)');
      drawStrand(pointsB, 'rgba(234, 232, 227, 0.42)');

      const drawables: Array<{ z: number; draw: () => void }> = [];

      for (let i = 0; i < helixCount; i++) {
        const a = pointsA[i];
        const b = pointsB[i];
        const avgZ = (a.z + b.z) * 0.5;
        const depthNorm = (avgZ + radius) / (radius * 2);

        drawables.push({
          z: avgZ - 1,
          draw: () => {
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.strokeStyle =
              i % 2 === 0
                ? `rgba(239, 68, 68, ${(0.16 + depthNorm * 0.36).toFixed(2)})`
                : `rgba(234, 232, 227, ${(0.12 + depthNorm * 0.24).toFixed(2)})`;
            ctx.lineWidth = 1.1;
            ctx.stroke();

            if (i === 12) {
              const mx = (a.x + b.x) * 0.5;
              const my = (a.y + b.y) * 0.5;
              ctx.beginPath();
              ctx.arc(mx, my, 12, 0, Math.PI * 2);
              ctx.strokeStyle = 'rgba(239, 68, 68, 0.85)';
              ctx.lineWidth = 1.2;
              ctx.stroke();

              ctx.beginPath();
              ctx.arc(mx, my, 3.2, 0, Math.PI * 2);
              ctx.fillStyle = '#F8F7F4';
              ctx.fill();

              ctx.font = '600 11px "Cinzel", Georgia, serif';
              ctx.fillStyle = '#FCA5A5';
              ctx.textAlign = 'center';
              ctx.fillText('XIII', mx, my - 18);
            }
          },
        });

        const dA = (a.z + radius) / (radius * 2);
        drawables.push({
          z: a.z,
          draw: () => {
            const r = 2.6 + dA * 4.2;
            ctx.beginPath();
            ctx.arc(a.x, a.y, r + 4, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(220, 38, 38, ${(dA * 0.28).toFixed(2)})`;
            ctx.fill();

            ctx.beginPath();
            ctx.arc(a.x, a.y, r, 0, Math.PI * 2);
            ctx.fillStyle = dA > 0.55 ? '#F87171' : '#DC2626';
            ctx.globalAlpha = 0.45 + dA * 0.55;
            ctx.fill();
            ctx.globalAlpha = 1;
          },
        });

        const dB = (b.z + radius) / (radius * 2);
        drawables.push({
          z: b.z,
          draw: () => {
            const r = 2.1 + dB * 3.5;
            ctx.beginPath();
            ctx.arc(b.x, b.y, r, 0, Math.PI * 2);
            ctx.fillStyle = '#EAE8E3';
            ctx.globalAlpha = 0.28 + dB * 0.68;
            ctx.fill();
            ctx.globalAlpha = 1;
          },
        });
      }

      drawables.sort((u, v) => u.z - v.z);
      drawables.forEach((d) => d.draw());

      if (time - lastLabelUpdate > 140) {
        const deg = Math.round((((s.angle + s.dragOffset) * 180) / Math.PI) % 360);
        setRotationReadout((deg + 360) % 360);
        lastLabelUpdate = time;
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      if (resizeRafId) {
        cancelAnimationFrame(resizeRafId);
      }
      ro.disconnect();
    };
  }, []);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    stateRef.current.dragging = true;
    stateRef.current.lastX = e.clientX;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    stateRef.current.pointerX = e.clientX - rect.left;
    stateRef.current.pointerY = e.clientY - rect.top;
    stateRef.current.pointerInside = true;

    if (!stateRef.current.dragging) return;
    const dx = e.clientX - stateRef.current.lastX;
    stateRef.current.lastX = e.clientX;
    stateRef.current.dragOffset += dx * 0.012;
  };

  const handlePointerUp = () => {
    stateRef.current.dragging = false;
  };

  const handlePointerLeave = () => {
    stateRef.current.pointerInside = false;
    stateRef.current.dragging = false;
  };

  const activePair = PAIRS[Math.floor(rotationReadout / 45) % PAIRS.length];

  return (
    <div
      ref={containerRef}
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      onPointerLeave={handlePointerLeave}
      className="relative h-full min-h-[400px] lg:min-h-[520px] w-full overflow-hidden rounded-2xl border border-red-900/35 bg-[#07070A] select-none cursor-grab active:cursor-grabbing"
    >
      {!imgFailed && (
        <img
          src={GENERATED_ASSETS.heroSymbiote}
          alt="Metallic spiderweb silk cradling a crimson glass DNA helix inside a dark basalt laboratory"
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className="absolute inset-0 h-full w-full object-cover opacity-50"
        />
      )}

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050507]/95 via-[#050507]/35 to-[#050507]/50" />

      <canvas
        ref={canvasRef}
        className="relative z-10 block h-full w-full"
        aria-label="Interactive 13-strand spiderweb and 3D DNA double helix"
      />

      <div className="pointer-events-none absolute top-4 left-4 right-4 z-20 flex items-center justify-between font-mono text-[11px] tracking-wide text-slate-300/85">
        <span className="tabular-nums">
          <span className="text-red-400">XIII</span> · {String(rotationReadout).padStart(3, '0')}° · {activePair}
        </span>
        <span className="text-slate-400">Drag or pluck silk</span>
      </div>

      <div
        className="absolute bottom-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/10 pt-3"
        onPointerDown={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={() => setIsPaused((p) => !p)}
            className="rounded-md border border-slate-200/15 bg-[#050507]/80 px-3 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:border-red-500/50 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
          >
            {isPaused ? 'Resume' : 'Pause'}
          </button>
          <button
            type="button"
            onClick={() => setWebTension((w) => !w)}
            className="rounded-md border border-slate-200/15 bg-[#050507]/80 px-3 py-1.5 font-mono text-[11px] text-slate-200 transition-colors hover:border-red-500/50 hover:text-white cursor-pointer whitespace-nowrap shrink-0"
          >
            {webTension ? 'Silk Tension On' : 'Silk Tension Off'}
          </button>
        </div>

        <span className="font-mono text-[11px] text-slate-400 tabular-nums">
          13 spokes · 2 × 13 bp
        </span>
      </div>
    </div>
  );
}
