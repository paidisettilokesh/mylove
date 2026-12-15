import { useEffect, useRef, useState } from 'react';

interface TrailParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  alpha: number;
  decay: number;
  rotation: number;
  rotationSpeed: number;
  kind: 'heart' | 'sparkle' | 'dot';
  color: string;
}

const PARTICLE_COLORS = ['#E87A90', '#F497AC', '#D49A9A', '#C5A3D6', '#F8BBD0'];
const MAX_PARTICLES = 65;

function drawHeart(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.fillStyle = color;

  const s = size * 0.55;
  ctx.beginPath();
  ctx.moveTo(0, s * 0.35);
  ctx.bezierCurveTo(-s * 0.1, -s * 0.5, -s * 1.15, -s * 0.35, -s * 1.15, s * 0.25);
  ctx.bezierCurveTo(-s * 1.15, s * 0.78, -s * 0.35, s * 1.15, 0, s * 1.45);
  ctx.bezierCurveTo(s * 0.35, s * 1.15, s * 1.15, s * 0.78, s * 1.15, s * 0.25);
  ctx.bezierCurveTo(s * 1.15, -s * 0.35, s * 0.1, -s * 0.5, 0, s * 0.35);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

function drawSparkle(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  size: number,
  rotation: number,
  color: string,
  alpha: number
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  ctx.globalAlpha = Math.max(0, alpha);
  ctx.fillStyle = color;

  const outer = size * 0.75;
  const inner = size * 0.22;
  ctx.beginPath();
  for (let i = 0; i < 4; i++) {
    const angle = (i * Math.PI) / 2;
    const nextAngle = angle + Math.PI / 4;
    if (i === 0) {
      ctx.moveTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
    } else {
      ctx.lineTo(Math.cos(angle) * outer, Math.sin(angle) * outer);
    }
    ctx.lineTo(Math.cos(nextAngle) * inner, Math.sin(nextAngle) * inner);
  }
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function CustomCursor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const cursorRef = useRef<HTMLDivElement | null>(null);
  const [isDesktopCursor, setIsDesktopCursor] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion) return;

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    setIsDesktopCursor(finePointer);

    if (finePointer) {
      document.body.classList.add('custom-cursor-active');
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resizeCanvas = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    const particles: TrailParticle[] = [];
    const mouse = { x: -100, y: -100 };
    const follower = { x: -100, y: -100 };
    let lastSpawn = { x: -100, y: -100, time: 0 };
    let animId = 0;

    const spawnTrailParticle = (x: number, y: number, burst = false) => {
      if (particles.length >= MAX_PARTICLES) {
        particles.shift();
      }
      const rand = Math.random();
      const kind: TrailParticle['kind'] = burst
        ? rand > 0.25
          ? 'heart'
          : 'sparkle'
        : rand > 0.55
          ? 'heart'
          : rand > 0.22
            ? 'sparkle'
            : 'dot';

      const angle = burst ? Math.random() * Math.PI * 2 : -Math.PI / 2 + (Math.random() - 0.5) * 1.1;
      const speed = burst ? 1.2 + Math.random() * 2.4 : 0.4 + Math.random() * 0.85;

      particles.push({
        x: x + (Math.random() - 0.5) * (burst ? 8 : 12),
        y: y + (Math.random() - 0.5) * (burst ? 8 : 12),
        vx: Math.cos(angle) * speed * (burst ? 1 : 0.55),
        vy: burst ? Math.sin(angle) * speed - 0.8 : -0.6 - Math.random() * 1.1,
        size: burst ? 6 + Math.random() * 6 : 5 + Math.random() * 5,
        alpha: burst ? 0.95 : 0.8,
        decay: burst ? 0.02 + Math.random() * 0.012 : 0.016 + Math.random() * 0.012,
        rotation: (Math.random() - 0.5) * 0.6,
        rotationSpeed: (Math.random() - 0.5) * 0.05,
        kind,
        color: PARTICLE_COLORS[Math.floor(Math.random() * PARTICLE_COLORS.length)],
      });
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || !finePointer) return;

      mouse.x = e.clientX;
      mouse.y = e.clientY;
      setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('button, a, [role="button"], [data-cursor="heart"]')
      );
      setIsHoveringInteractive(interactive);

      const now = performance.now();
      const dist = Math.hypot(e.clientX - lastSpawn.x, e.clientY - lastSpawn.y);
      if (dist > 14 && now - lastSpawn.time > 34) {
        spawnTrailParticle(e.clientX, e.clientY, false);
        lastSpawn = { x: e.clientX, y: e.clientY, time: now };
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      const burstCount = e.pointerType === 'touch' ? 9 : 11;
      for (let i = 0; i < burstCount; i++) {
        spawnTrailParticle(e.clientX, e.clientY, true);
      }
    };

    const handleMouseLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    document.addEventListener('mouseleave', handleMouseLeave);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Smooth cursor following
      if (finePointer && cursorRef.current) {
        follower.x += (mouse.x - follower.x) * 0.24;
        follower.y += (mouse.y - follower.y) * 0.24;
        cursorRef.current.style.transform = `translate3d(${follower.x}px, ${follower.y}px, 0)`;
      }

      // Update and draw trail particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vy -= 0.012; // gentle upward float
        p.rotation += p.rotationSpeed;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        if (p.kind === 'heart') {
          drawHeart(ctx, p.x, p.y, p.size, p.rotation, p.color, p.alpha);
        } else if (p.kind === 'sparkle') {
          drawSparkle(ctx, p.x, p.y, p.size, p.rotation, p.color, p.alpha);
        } else {
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size * 0.35, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('resize', resizeCanvas);
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerdown', handlePointerDown);
      document.removeEventListener('mouseleave', handleMouseLeave);
      window.cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <>
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50"
      />

      {isDesktopCursor && (
        <div
          ref={cursorRef}
          aria-hidden="true"
          className={`pointer-events-none fixed top-0 left-0 z-[51] -translate-x-1/2 -translate-y-1/2 transition-opacity duration-200 ${
            isVisible ? 'opacity-100' : 'opacity-0'
          }`}
        >
          {isHoveringInteractive ? (
            <div className="-translate-x-1/2 -translate-y-1/2 scale-110 transition-transform duration-200">
              <svg
                width="26"
                height="26"
                viewBox="0 0 24 24"
                fill="#E87A90"
                className="drop-shadow-[0_0_10px_rgba(232,122,144,0.65)]"
              >
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
              </svg>
            </div>
          ) : (
            <div className="relative -translate-x-1/2 -translate-y-1/2">
              <div className="h-7 w-7 rounded-full border border-[#D49A9A]/70 bg-[#FCE4EC]/25 shadow-[0_0_14px_rgba(232,122,144,0.28)] backdrop-blur-[1px] transition-transform duration-150" />
              <div className="absolute top-1/2 left-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#E87A90]" />
            </div>
          )}
        </div>
      )}
    </>
  );
}
