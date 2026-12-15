import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Sparkles, ChevronDown, Heart } from 'lucide-react';
import {
  HERO_CTA_LABEL,
  HERO_SUBTITLE,
  HERO_TITLE,
  getResolvedBirthdayDate,
  getResolvedHerName,
} from '../data/birthdayContent';
import { MagneticButton } from './MagneticButton';

interface HeroProps {
  isRevealed: boolean;
  onOpenSurprise: () => void;
}

export function Hero({ isRevealed, onOpenSurprise }: HeroProps) {
  const prefersReducedMotion = useReducedMotion();
  const herName = getResolvedHerName();
  const birthdayDate = getResolvedBirthdayDate();
  const [parallax, setParallax] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const x = (e.clientX / window.innerWidth - 0.5) * 18;
    const y = (e.clientY / window.innerHeight - 0.5) * 18;
    setParallax({ x, y });
  };

  return (
    <section
      aria-label="Birthday greeting"
      onMouseMove={handleMouseMove}
      className="relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-20 text-center"
    >
      {/* Mouse-reactive dreamy halo */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          animate={{ x: parallax.x, y: parallax.y }}
          transition={{ type: 'spring', stiffness: 70, damping: 20 }}
          className="pointer-events-none absolute top-1/2 left-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-tr from-[#FAD0DC]/45 via-[#E8DCFC]/40 to-[#FFE6DC]/45 blur-3xl sm:h-[540px] sm:w-[540px]"
        />
      )}

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 mx-auto max-w-2xl"
      >
        {/* Delicate floating crest */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1, duration: 0.7 }}
          className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/80 bg-white/75 text-[#E87A90] shadow-[0_12px_30px_-8px_rgba(232,122,144,0.35)] backdrop-blur-md"
        >
          <Heart className="h-6 w-6 fill-current" />
        </motion.div>

        {/* Subtle romantic pill badge */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.18, duration: 0.6 }}
          className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#E9B8C4]/50 bg-white/70 px-4 py-1.5 text-xs font-medium tracking-[0.16em] text-[#9E5566] uppercase shadow-sm backdrop-blur-md"
        >
          <Sparkles className="h-3.5 w-3.5 text-[#D49A9A]" />
          <span>{birthdayDate ? `Made for ${birthdayDate}` : 'A Little Birthday Experience'}</span>
        </motion.div>

        <h1 className="font-serif text-4xl leading-[1.15] font-semibold tracking-tight text-[#3B232E] sm:text-6xl md:text-[4.25rem]">
          {HERO_TITLE}
        </h1>

        {herName && (
          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.25, duration: 0.7 }}
            className="mt-3 font-serif text-2xl italic text-[#9E5566] sm:text-3xl"
          >
            Happy Birthday, {herName}
          </motion.p>
        )}

        <motion.p
          initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="mx-auto mt-6 max-w-md text-base leading-relaxed text-[#7A5C68] sm:text-lg"
        >
          {HERO_SUBTITLE}
        </motion.p>

        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.45, duration: 0.8 }}
          className="mt-10 flex flex-col items-center gap-4"
        >
          <MagneticButton
            onClick={onOpenSurprise}
            ariaLabel="Open your birthday surprise"
            className="group relative inline-flex items-center gap-2.5 overflow-hidden rounded-full bg-gradient-to-r from-[#E8859A] via-[#D88C9A] to-[#C299D0] px-8 py-4 text-base font-semibold text-white shadow-[0_14px_34px_-10px_rgba(216,112,138,0.6)] transition-all duration-300 hover:shadow-[0_18px_40px_-8px_rgba(216,112,138,0.75)] focus-visible:ring-2 focus-visible:ring-[#E8859A] focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            <span className="relative z-10">{HERO_CTA_LABEL}</span>
            <span
              aria-hidden="true"
              className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full"
            />
          </MagneticButton>

          {!isRevealed ? (
            <span className="text-xs tracking-wide text-[#9A7A86]/85">
              Tap to unwrap your surprise
            </span>
          ) : (
            <motion.a
              href="#birthday-cake"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#9E5566] transition-colors hover:text-[#3B232E]"
            >
              <span>Scroll to explore</span>
              <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
            </motion.a>
          )}
        </motion.div>
      </motion.div>
    </section>
  );
}
