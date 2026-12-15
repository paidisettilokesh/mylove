import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart, Sparkles } from 'lucide-react';
import { FINAL_SURPRISE_CONTENT } from '../data/birthdayContent';
import { MagneticButton } from './MagneticButton';

interface FinalSurpriseProps {
  onFinalReveal?: () => void;
}

export function FinalSurprise({ onFinalReveal }: FinalSurpriseProps) {
  const prefersReducedMotion = useReducedMotion();
  const [revealed, setRevealed] = useState(false);

  const handleReveal = () => {
    setRevealed(true);
    onFinalReveal?.();

    if (!prefersReducedMotion) {
      confetti({
        particleCount: 55,
        spread: 80,
        origin: { y: 0.72 },
        colors: ['#F48FB1', '#F8BBD0', '#E1BEE7', '#FFD1DC', '#D49A9A'],
        disableForReducedMotion: true,
      });
    }
  };

  return (
    <section
      aria-labelledby="final-heading"
      className="relative mx-auto max-w-3xl px-6 pt-16 pb-28 text-center sm:pt-20 sm:pb-36"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        className="glass-card relative overflow-hidden rounded-[2.25rem] px-7 py-14 sm:px-12 sm:py-16"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 h-48 w-72 -translate-x-1/2 rounded-full bg-[#FAD4DF]/40 blur-3xl"
        />

        <h2
          id="final-heading"
          className="relative z-10 font-serif text-3xl font-semibold text-[#3B232E] sm:text-4xl"
        >
          {FINAL_SURPRISE_CONTENT.heading}
        </h2>

        <AnimatePresence mode="wait">
          {!revealed ? (
            <motion.div
              key="reveal-btn"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0, y: -8 }}
              className="relative z-10 mt-8"
            >
              <MagneticButton
                onClick={handleReveal}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E8859A] via-[#D88C9A] to-[#C299D0] px-8 py-4 text-base font-semibold text-white shadow-[0_14px_34px_-10px_rgba(216,112,138,0.58)] transition-all hover:shadow-[0_18px_40px_-8px_rgba(216,112,138,0.72)] focus-visible:ring-2 focus-visible:ring-[#E8859A] focus-visible:ring-offset-2 focus-visible:outline-none"
              >
                <span>{FINAL_SURPRISE_CONTENT.buttonLabel}</span>
              </MagneticButton>
            </motion.div>
          ) : (
            <motion.div
              key="final-message"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 mx-auto mt-8 max-w-lg"
            >
              <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-full bg-[#FFE4EC] text-[#E87A90] shadow-sm">
                <Heart className="h-6 w-6 fill-current" />
              </div>

              <p className="font-serif text-xl leading-[1.85] whitespace-pre-line text-[#3B232E] sm:text-2xl">
                {FINAL_SURPRISE_CONTENT.message}
              </p>

              <div className="mt-8 inline-flex items-center gap-2 rounded-full border border-[#EBC4CF]/60 bg-white/75 px-4 py-1.5 text-xs font-medium text-[#9E5566]">
                <Sparkles className="h-3.5 w-3.5 text-[#D49A9A]" />
                <span>Wishing you the brightest year ahead</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
