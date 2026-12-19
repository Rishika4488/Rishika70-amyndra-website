import {useEffect, useRef} from 'react';

interface WaveInterferenceCanvasProps {
  /** Base oscillation frequency in Hz (theta/alpha/gamma range 4 - 80 Hz) */
  frequencyHz?: number;
  /** Inter-oscillator coupling strength (0.20 - 1.50) */
  coupling?: number;
  /** Visual mode: subtle full-bleed hero field or focused wave-state coherence monitor */
  variant?: 'hero' | 'oscillator';
  /** Pause real-time phase evolution */
  paused?: boolean;
  /** Interactive pointer modulation */
  interactive?: boolean;
  className?: string;
}

/**
 * Real-time monochrome Wave-State oscillatory field simulator.
 * Strictly guards all radii and delta-times against negative values.
 */
export function WaveInterferenceCanvas({
  frequencyHz = 40,
  coupling = 0.85,
  variant = 'hero',
  paused = false,
  interactive = true,
  className = '',
}: WaveInterferenceCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({x: 0.65, y: 0.48, active: false});
  const smoothPointerRef = useRef({x: 0.65, y: 0.48});
  const paramsRef = useRef({frequencyHz, coupling, paused, variant});

  useEffect(() => {
    paramsRef.current = {frequencyHz, coupling, paused, variant};
  }, [frequencyHz, coupling, paused, variant]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    let prefersReducedMotion = mediaQuery.matches;
    const handleMotionChange = (e: MediaQueryListEvent) => {
      prefersReducedMotion = e.matches;
    };
    mediaQuery.addEventListener('change', handleMotionChange);

    const container = canvas.parentElement;
    let rafId = 0;
    let resizeRafId = 0;
    let width = 0;
    let height = 0;
    let phase = 0;
    let lastTs: number | null = null;

    const resize = () => {
      const target = container ?? canvas;
      const rect = target.getBoundingClientRect();
      const nextWidth = Math.max(1, Math.floor(rect.width));
      const nextHeight = Math.max(1, Math.floor(rect.height));
      if (nextWidth === width && nextHeight === height) return;
      width = nextWidth;
      height = nextHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const scheduleResize = () => {
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      resizeRafId = requestAnimationFrame(() => {
        resizeRafId = 0;
        resize();
      });
    };

    resize();
    const observer = new ResizeObserver(scheduleResize);
    observer.observe(container ?? canvas);

    const handlePointerMove = (e: PointerEvent) => {
      if (!interactive) return;
      const rect = canvas.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) return;
      const nx = (e.clientX - rect.left) / rect.width;
      const ny = (e.clientY - rect.top) / rect.height;
      if (nx >= 0 && nx <= 1 && ny >= 0 && ny <= 1) {
        pointerRef.current = {x: nx, y: ny, active: true};
      }
    };

    const handlePointerLeave = () => {
      pointerRef.current.active = false;
    };

    if (interactive) {
      window.addEventListener('pointermove', handlePointerMove, {passive: true});
      canvas.addEventListener('pointerleave', handlePointerLeave);
    }

    const draw = (now: number) => {
      const rawDt = lastTs === null ? 0 : (now - lastTs) / 1000;
      const dt = Math.max(0, Math.min(0.05, rawDt));
      lastTs = now;

      const {
        frequencyHz: freq,
        coupling: kappa,
        paused: isPaused,
        variant: mode,
      } = paramsRef.current;

      const isLight = false;
      const rgb = '255, 255, 255';
      const solidInk = '#ffffff';

      if (!isPaused && !prefersReducedMotion) {
        const speed = mode === 'hero' ? 0.55 : 0.9 + (freq / 80) * 0.9;
        phase += dt * speed;
      }

      const targetX = pointerRef.current.active ? pointerRef.current.x : mode === 'hero' ? 0.68 : 0.5;
      const targetY = pointerRef.current.active ? pointerRef.current.y : mode === 'hero' ? 0.46 : 0.5;
      smoothPointerRef.current.x += (targetX - smoothPointerRef.current.x) * 0.06;
      smoothPointerRef.current.y += (targetY - smoothPointerRef.current.y) * 0.06;

      ctx.clearRect(0, 0, width, height);

      if (mode === 'hero') {
        const grid = 60;
        ctx.strokeStyle = `rgba(${rgb}, ${isLight ? 0.055 : 0.045})`;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        for (let gx = grid; gx < width; gx += grid) {
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, height);
        }
        for (let gy = grid; gy < height; gy += grid) {
          ctx.moveTo(0, gy);
          ctx.lineTo(width, gy);
        }
        ctx.stroke();

        const rows = Math.max(18, Math.min(34, Math.floor(height / 24)));
        const cols = Math.max(56, Math.min(110, Math.floor(width / 14)));
        const sx1 = smoothPointerRef.current.x * width;
        const sy1 = smoothPointerRef.current.y * height;
        const sx2 = width * 0.28;
        const sy2 = height * 0.62;

        for (let r = 0; r < rows; r++) {
          const baseY = ((r + 0.5) / rows) * height;
          ctx.beginPath();
          let maxEnergy = 0;

          for (let c = 0; c <= cols; c++) {
            const x = (c / cols) * width;
            const d1 = Math.hypot(x - sx1, baseY - sy1) * 0.016;
            const d2 = Math.hypot(x - sx2, baseY - sy2) * 0.014;
            const w1 = Math.sin(d1 * 5.2 - phase * 1.45) * Math.exp(-d1 * 0.06);
            const w2 = Math.sin(d2 * 4.0 + phase * 0.95) * Math.exp(-d2 * 0.055);
            const field = w1 + w2 * 0.72;
            const disp = field * 12;
            maxEnergy = Math.max(maxEnergy, Math.abs(field));

            if (c === 0) ctx.moveTo(x, baseY + disp);
            else ctx.lineTo(x, baseY + disp);
          }

          const alpha = (isLight ? 0.06 : 0.055) + Math.min(0.24, maxEnergy * 0.14);
          ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.0;
          ctx.stroke();
        }

        ctx.strokeStyle = `rgba(${rgb}, ${isLight ? 0.14 : 0.11})`;
        ctx.lineWidth = 0.85;
        ctx.setLineDash([3, 6]);
        ctx.beginPath();
        ctx.moveTo(sx1, 0);
        ctx.lineTo(sx1, height);
        ctx.moveTo(0, sy1);
        ctx.lineTo(width, sy1);
        ctx.stroke();
        ctx.setLineDash([]);

        ctx.strokeStyle = `rgba(${rgb}, ${isLight ? 0.3 : 0.26})`;
        ctx.lineWidth = 1.1;
        ctx.beginPath();
        ctx.arc(sx1, sy1, 20, 0, Math.PI * 2);
        ctx.stroke();
      } else {
        const cx = width * smoothPointerRef.current.x;
        const cy = height * Math.min(0.62, Math.max(0.28, smoothPointerRef.current.y));
        const split = Math.min(width, height) * (0.11 + (1.6 - kappa) * 0.075);
        const s1x = cx - split;
        const s2x = cx + split;
        const sy = cy;

        const gridStep = 36;
        ctx.strokeStyle = `rgba(${rgb}, ${isLight ? 0.07 : 0.06})`;
        ctx.lineWidth = 0.75;
        ctx.beginPath();
        for (let gx = gridStep; gx < width; gx += gridStep) {
          ctx.moveTo(gx, 0);
          ctx.lineTo(gx, height);
        }
        for (let gy = gridStep; gy < height; gy += gridStep) {
          ctx.moveTo(0, gy);
          ctx.lineTo(width, gy);
        }
        ctx.stroke();

        const ringSpacing = Math.max(12, 34 - (freq / 80) * 18);
        const maxR = Math.max(1, Math.hypot(width, height) * 0.72);
        const rawMod = (phase * 18) % ringSpacing;
        const phaseOffset = ((rawMod + ringSpacing) % ringSpacing) + 1;

        for (let r = phaseOffset; r < maxR; r += ringSpacing) {
          if (r <= 0.5) continue;
          const fade = Math.max(0.035, 1 - r / maxR);
          ctx.strokeStyle = `rgba(${rgb}, ${(fade * (isLight ? 0.42 : 0.38)).toFixed(3)})`;
          ctx.lineWidth = 1.0;

          ctx.beginPath();
          ctx.arc(s1x, sy, r, 0, Math.PI * 2);
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(s2x, sy, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        const baselineY = height * 0.84;
        const samples = Math.max(120, Math.floor(width / 3));
        ctx.beginPath();
        for (let i = 0; i <= samples; i++) {
          const x = (i / samples) * width;
          const d1 = Math.hypot(x - s1x, baselineY - sy);
          const d2 = Math.hypot(x - s2x, baselineY - sy);
          const w1 = Math.sin((d1 / ringSpacing) * Math.PI * 2 - phase * 2.4);
          const w2 = Math.sin((d2 / ringSpacing) * Math.PI * 2 - phase * 2.4 * (1 - (1 - Math.min(1, kappa)) * 0.22));
          const coherence = Math.pow((w1 + w2) * 0.5, 2);
          const env = Math.exp(-Math.pow((x - cx) / (width * 0.42), 2));
          const y = baselineY - coherence * env * (height * 0.22);
          if (i === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = solidInk;
        ctx.lineWidth = 1.8;
        ctx.stroke();

        ctx.strokeStyle = `rgba(${rgb}, 0.28)`;
        ctx.lineWidth = 0.85;
        ctx.beginPath();
        ctx.moveTo(0, baselineY);
        ctx.lineTo(width, baselineY);
        ctx.stroke();

        [s1x, s2x].forEach((sx) => {
          ctx.fillStyle = solidInk;
          ctx.beginPath();
          ctx.arc(sx, sy, 3, 0, Math.PI * 2);
          ctx.fill();

          ctx.strokeStyle = `rgba(${rgb}, 0.5)`;
          ctx.lineWidth = 1.0;
          ctx.beginPath();
          ctx.arc(sx, sy, 9.5, 0, Math.PI * 2);
          ctx.stroke();
        });
      }

      if (!prefersReducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    rafId = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(rafId);
      if (resizeRafId) cancelAnimationFrame(resizeRafId);
      observer.disconnect();
      mediaQuery.removeEventListener('change', handleMotionChange);
      if (interactive) {
        window.removeEventListener('pointermove', handlePointerMove);
        canvas.removeEventListener('pointerleave', handlePointerLeave);
      }
    };
  }, [interactive]);

  return (
    <div className={`relative h-full w-full overflow-hidden ${className}`}>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="absolute inset-0 block h-full w-full"
      />
    </div>
  );
}
