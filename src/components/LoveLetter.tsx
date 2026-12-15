import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Heart, MailOpen, Smile } from 'lucide-react';
import {
  LOVE_LETTER_CONTENT,
  getResolvedLetter,
  getResolvedYourName,
} from '../data/birthdayContent';

interface LoveLetterProps {
  onSmileBack?: () => void;
}

export function LoveLetter({ onSmileBack }: LoveLetterProps) {
  const prefersReducedMotion = useReducedMotion();
  const [isOpening, setIsOpening] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [smiledBack, setSmiledBack] = useState(false);
  const fullLetter = getResolvedLetter();
  const yourName = getResolvedYourName();
  const [displayedCount, setDisplayedCount] = useState(0);

  const isTypingDone = displayedCount >= fullLetter.length;

  useEffect(() => {
    if (!isOpen) return;

    if (prefersReducedMotion) {
      setDisplayedCount(fullLetter.length);
      return;
    }

    setDisplayedCount(0);
    const interval = window.setInterval(() => {
      setDisplayedCount((prev) => {
        if (prev >= fullLetter.length) {
          window.clearInterval(interval);
          return prev;
        }
        return prev + 1;
      });
    }, 24);

    return () => window.clearInterval(interval);
  }, [isOpen, fullLetter, prefersReducedMotion]);

  const handleOpen = () => {
    if (isOpen || isOpening) return;
    if (prefersReducedMotion) {
      setIsOpen(true);
      return;
    }
    setIsOpening(true);
    window.setTimeout(() => {
      setIsOpen(true);
    }, 480);
  };

  const handleSmileBack = () => {
    setSmiledBack(true);
    onSmileBack?.();
  };

  return (
    <section
      aria-labelledby="letter-heading"
      className="relative mx-auto max-w-3xl px-6 py-20 sm:py-24"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="text-center"
      >
        <h2
          id="letter-heading"
          className="font-serif text-3xl font-semibold text-[#3B232E] sm:text-4xl"
        >
          {LOVE_LETTER_CONTENT.heading}
        </h2>
        {!isOpen && (
          <p className="mt-3 text-sm text-[#7A5C68] sm:text-base">
            {LOVE_LETTER_CONTENT.prompt}
          </p>
        )}
      </motion.div>

      <div className="mt-12 flex justify-center" style={{ perspective: 1000 }}>
        <AnimatePresence mode="wait">
          {!isOpen ? (
            <motion.button
              key="closed-envelope"
              type="button"
              onClick={handleOpen}
              aria-label="Open love letter envelope"
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.92, y: -16 }}
              whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.02 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              transition={{ duration: 0.35 }}
              className="group relative flex h-60 w-full max-w-md flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#EBC4CF]/75 bg-gradient-to-br from-[#FFF4F6] via-[#FFF9FB] to-[#F3ECFA] shadow-[0_20px_50px_-15px_rgba(158,85,102,0.28)] focus-visible:ring-2 focus-visible:ring-[#E8859A] focus-visible:ring-offset-2 focus-visible:outline-none sm:h-68"
            >
              {/* Animated 3D Top Flap */}
              <motion.div
                aria-hidden="true"
                initial={{ rotateX: 0 }}
                animate={{ rotateX: isOpening ? -160 : 0 }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
                style={{ transformOrigin: 'top center' }}
                className="pointer-events-none absolute top-0 right-0 left-0 z-10 h-36"
              >
                <svg viewBox="0 0 400 140" className="h-full w-full" preserveAspectRatio="none">
                  <path
                    d="M0 0 L200 135 L400 0 Z"
                    fill="rgba(255, 224, 233, 0.7)"
                    stroke="rgba(216, 152, 168, 0.45)"
                    strokeWidth="1.5"
                  />
                </svg>
              </motion.div>

              {/* Envelope pocket lines */}
              <svg
                viewBox="0 0 400 240"
                className="pointer-events-none absolute inset-0 h-full w-full"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  d="M0 240 L155 110 M400 240 L245 110"
                  stroke="rgba(216, 152, 168, 0.35)"
                  strokeWidth="1.2"
                />
              </svg>

              {/* Wax Seal */}
              <motion.div
                animate={isOpening ? { scale: 0.6, opacity: 0 } : { scale: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="relative z-20 flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-br from-[#E87A90] to-[#C86D82] text-white shadow-[0_8px_22px_rgba(200,109,130,0.45)] transition-transform duration-300 group-hover:scale-110"
              >
                <Heart className="h-7 w-7 fill-current" />
              </motion.div>

              <span className="relative z-20 mt-5 rounded-full bg-white/80 px-4 py-1.5 text-xs font-medium tracking-wider text-[#9E5566] uppercase shadow-sm backdrop-blur-sm">
                Tap to Open
              </span>
            </motion.button>
          ) : (
            <motion.div
              key="opened-letter"
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 34, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="glass-card relative w-full max-w-xl rounded-[2rem] p-7 text-left shadow-[0_24px_60px_-18px_rgba(158,85,102,0.24)] sm:p-11"
            >
              <div className="mb-6 flex items-center justify-between border-b border-[#EED3DC]/70 pb-4">
                <div className="flex items-center gap-2 text-xs font-medium tracking-[0.14em] text-[#9E5566] uppercase">
                  <MailOpen className="h-4 w-4 text-[#D49A9A]" />
                  <span>For You</span>
                </div>
                {!isTypingDone && (
                  <button
                    type="button"
                    onClick={() => setDisplayedCount(fullLetter.length)}
                    className="text-xs font-medium text-[#9E5566] underline-offset-4 hover:underline"
                  >
                    Show all
                  </button>
                )}
              </div>

              <div className="min-h-[210px] font-serif text-lg leading-[1.85] whitespace-pre-line text-[#3B232E] sm:text-[1.2rem]">
                {fullLetter.slice(0, displayedCount)}
                {!isTypingDone && (
                  <span
                    aria-hidden="true"
                    className="ml-0.5 inline-block h-5 w-[2px] animate-pulse bg-[#D49A9A] align-middle"
                  />
                )}
              </div>

              {isTypingDone && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.5 }}
                  className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#EED3DC]/70 pt-5"
                >
                  <button
                    type="button"
                    onClick={handleSmileBack}
                    disabled={smiledBack}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium transition-all ${
                      smiledBack
                        ? 'bg-[#FFE4EC] text-[#9E3D54]'
                        : 'border border-[#EBC4CF] bg-white/80 text-[#8C4E5E] hover:bg-[#FFF0F4]'
                    }`}
                  >
                    <Smile className="h-3.5 w-3.5" />
                    <span>{smiledBack ? 'Smile received! 💗' : 'Send a smile back'}</span>
                  </button>

                  <p className="font-serif text-base italic text-[#8A5A68]">
                    — {yourName ?? LOVE_LETTER_CONTENT.closingHint}
                  </p>
                </motion.div>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
