import { useEffect, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  kind: 'heart' | 'sparkle' | 'orb';
  opacity: number;
}

interface FloatingHeartsProps {
  /** Incrementing this triggers a temporary celebratory wave of floating hearts */
  burstTrigger?: number;
}

function createAmbientParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, idx) => {
    const roll = idx % 5;
    const kind: Particle['kind'] = roll === 0 || roll === 2 ? 'heart' : roll === 4 ? 'orb' : 'sparkle';
    return {
      id: idx,
      x: ((idx * 17 + 7) % 96) + 2,
      y: ((idx * 23 + 11) % 90) + 5,
      size: kind === 'orb' ? 10 + (idx % 4) * 4 : kind === 'heart' ? 12 + (idx % 4) * 3 : 8 + (idx % 3) * 3,
      duration: 9 + (idx % 7) * 2.2,
      delay: (idx % 6) * 0.8,
      drift: (idx % 2 === 0 ? 1 : -1) * (12 + (idx % 4) * 8),
      kind,
      opacity: kind === 'orb' ? 0.22 : 0.35 + (idx % 3) * 0.12,
    };
  });
}

export function FloatingHearts({ burstTrigger = 0 }: FloatingHeartsProps) {
  const prefersReducedMotion = useReducedMotion();
  const [particles, setParticles] = useState<Particle[]>(() => createAmbientParticles(16));
  const [burstHearts, setBurstHearts] = useState<Particle[]>([]);

  useEffect(() => {
    const isSmallScreen = window.innerWidth < 768;
    setParticles(createAmbientParticles(isSmallScreen ? 10 : 18));
  }, []);

  useEffect(() => {
    if (!burstTrigger || prefersReducedMotion) return;

    const wave: Particle[] = Array.from({ length: 12 }, (_, idx) => ({
      id: Date.now() + idx,
      x: 15 + ((idx * 7) % 70),
      y: 78 + (idx % 3) * 6,
      size: 14 + (idx % 4) * 4,
      duration: 3.4 + (idx % 3) * 0.6,
      delay: idx * 0.06,
      drift: (idx % 2 === 0 ? 1 : -1) * (18 + (idx % 5) * 8),
      kind: idx % 3 === 0 ? 'sparkle' : 'heart',
      opacity: 0.75,
    }));

    setBurstHearts(wave);
    const timer = window.setTimeout(() => setBurstHearts([]), 4500);
    return () => window.clearTimeout(timer);
  }, [burstTrigger, prefersReducedMotion]);

  if (prefersReducedMotion) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Soft ambient gradient glow */}
      <div className="absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[#FAD4DF]/45 blur-3xl" />
      <div className="absolute top-1/3 -right-24 h-96 w-96 rounded-full bg-[#E5D9FA]/45 blur-3xl" />
      <div className="absolute -bottom-24 left-1/3 h-80 w-80 rounded-full bg-[#FFE2D6]/40 blur-3xl" />

      {particles.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: 0, x: 0, opacity: p.opacity * 0.6 }}
          animate={{
            y: [-16, -54, -16],
            x: [0, p.drift, 0],
            opacity: [p.opacity * 0.55, p.opacity, p.opacity * 0.55],
            rotate: p.kind === 'heart' ? [-6, 8, -6] : [0, 45, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          className="absolute will-change-transform"
        >
          {p.kind === 'heart' && (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill="#E98AA0"
              className="drop-shadow-[0_2px_6px_rgba(233,138,160,0.35)]"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          )}
          {p.kind === 'sparkle' && (
            <svg
              width={p.size}
              height={p.size}
              viewBox="0 0 24 24"
              fill="#D49A9A"
              className="drop-shadow-[0_0_6px_rgba(212,154,154,0.45)]"
            >
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          )}
          {p.kind === 'orb' && (
            <div
              style={{ width: p.size, height: p.size }}
              className="rounded-full bg-gradient-to-br from-[#F7B2C4] to-[#D8C2F8] blur-[1px]"
            />
          )}
        </motion.div>
      ))}

      {burstHearts.map((p) => (
        <motion.div
          key={p.id}
          initial={{ y: 0, x: 0, opacity: 0, scale: 0.4 }}
          animate={{
            y: -260,
            x: p.drift * 1.5,
            opacity: [0, 0.9, 0],
            scale: [0.5, 1.15, 0.85],
            rotate: [0, p.drift > 0 ? 18 : -18],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            ease: 'easeOut',
          }}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
          }}
          className="absolute will-change-transform"
        >
          {p.kind === 'heart' ? (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="#E87A90">
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          ) : (
            <svg width={p.size} height={p.size} viewBox="0 0 24 24" fill="#C9A3E8">
              <path d="M12 2L14.2 9.8L22 12L14.2 14.2L12 22L9.8 14.2L2 12L9.8 9.8L12 2Z" />
            </svg>
          )}
        </motion.div>
      ))}
    </div>
  );
}
