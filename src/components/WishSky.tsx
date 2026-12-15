import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, Star } from 'lucide-react';
import { WISH_SKY_CONTENT } from '../data/birthdayContent';

interface WishSkyProps {
  onAllFound?: () => void;
}

export function WishSky({ onAllFound }: WishSkyProps) {
  const prefersReducedMotion = useReducedMotion();
  const [foundIds, setFoundIds] = useState<string[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);

  const stars = WISH_SKY_CONTENT.stars;
  const allFound = foundIds.length === stars.length;
  const activeStar = stars.find((s) => s.id === activeId) ?? null;

  const handleStarClick = (id: string) => {
    setActiveId(id);
    if (!foundIds.includes(id)) {
      const next = [...foundIds, id];
      setFoundIds(next);

      if (next.length === stars.length) {
        onAllFound?.();
        if (!prefersReducedMotion) {
          confetti({
            particleCount: 60,
            spread: 85,
            origin: { y: 0.65 },
            colors: ['#FFD1DC', '#E1BEE7', '#FFF59D', '#F48FB1'],
            disableForReducedMotion: true,
          });
        }
      }
    }
  };

  return (
    <section
      aria-labelledby="wish-sky-heading"
      className="relative mx-auto max-w-4xl px-6 py-20 sm:py-24"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        className="relative overflow-hidden rounded-[2.25rem] border border-[#C69AD8]/35 bg-gradient-to-br from-[#2B192E] via-[#3A223E] to-[#261D3A] p-6 text-white shadow-[0_24px_60px_-18px_rgba(43,25,46,0.55)] sm:p-10"
      >
        {/* Ambient nebula glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -left-20 h-64 w-64 rounded-full bg-[#E87A90]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -bottom-24 h-72 w-72 rounded-full bg-[#B48CE8]/20 blur-3xl"
        />

        <div className="relative z-10 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
          <div>
            <h2
              id="wish-sky-heading"
              className="font-serif text-3xl font-semibold text-[#FFF6F9] sm:text-4xl"
            >
              {WISH_SKY_CONTENT.heading}
            </h2>
            <p className="mt-2 text-sm text-[#E7D4E3]/85 sm:text-base">
              {WISH_SKY_CONTENT.subheading}
            </p>
          </div>

          <div className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-medium tracking-wider text-[#FFD9E5] backdrop-blur-md">
            <Star className="h-3.5 w-3.5 fill-current text-[#FFD580]" />
            <span>
              {foundIds.length} / {stars.length} wishes caught
            </span>
          </div>
        </div>

        {/* Interactive Constellation Canvas */}
        <div className="relative mt-8 h-72 w-full overflow-hidden rounded-3xl border border-white/15 bg-[#1B1020]/55 backdrop-blur-sm sm:h-80">
          {/* Constellation connecting lines for discovered stars */}
          <svg
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-0 h-full w-full"
            aria-hidden="true"
          >
            {foundIds.map((id, idx) => {
              if (idx === 0) return null;
              const prev = stars.find((s) => s.id === foundIds[idx - 1]);
              const curr = stars.find((s) => s.id === id);
              if (!prev || !curr) return null;
              return (
                <motion.line
                  key={`${prev.id}-${curr.id}`}
                  x1={prev.x}
                  y1={prev.y}
                  x2={curr.x}
                  y2={curr.y}
                  stroke="rgba(255, 209, 220, 0.45)"
                  strokeWidth="0.4"
                  strokeDasharray="1.5 1.5"
                  initial={{ pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: 0.6 }}
                />
              );
            })}
          </svg>

          {/* Clickable Stars */}
          {stars.map((star, idx) => {
            const isFound = foundIds.includes(star.id);
            const isActive = activeId === star.id;

            return (
              <motion.button
                key={star.id}
                type="button"
                onClick={() => handleStarClick(star.id)}
                aria-label={`Catch wish star ${idx + 1}`}
                style={{ left: `${star.x}%`, top: `${star.y}%` }}
                animate={
                  prefersReducedMotion
                    ? undefined
                    : {
                        y: [0, -6, 0],
                        scale: isActive ? 1.25 : 1,
                      }
                }
                transition={{
                  y: {
                    duration: 3 + (idx % 3) * 0.7,
                    repeat: Infinity,
                    ease: 'easeInOut',
                    delay: idx * 0.3,
                  },
                }}
                whileHover={prefersReducedMotion ? undefined : { scale: 1.3 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.9 }}
                className="group absolute -translate-x-1/2 -translate-y-1/2 p-3 focus:outline-none"
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-1 rounded-full blur-md transition-opacity duration-300 ${
                    isFound
                      ? 'bg-[#FF9EB5]/65 opacity-100'
                      : 'bg-[#FFE082]/45 opacity-70 group-hover:opacity-100'
                  }`}
                />
                <span
                  className={`relative flex h-8 w-8 items-center justify-center rounded-full border text-sm transition-all duration-300 ${
                    isFound
                      ? 'border-[#FFD1DC] bg-[#E87A90]/85 text-white shadow-[0_0_16px_rgba(232,122,144,0.7)]'
                      : 'border-white/40 bg-white/15 text-[#FFE082] hover:bg-white/25'
                  }`}
                >
                  {isFound ? star.emoji : '✦'}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Active Wish Note Display */}
        <div className="relative z-10 mt-6 min-h-[5.5rem]">
          <AnimatePresence mode="wait">
            {activeStar ? (
              <motion.div
                key={activeStar.id}
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.35 }}
                className="rounded-2xl border border-white/15 bg-white/10 px-5 py-4 text-center backdrop-blur-md"
              >
                <p className="font-serif text-lg text-[#FFF6F9] sm:text-xl">
                  <span className="mr-2" aria-hidden="true">
                    {activeStar.emoji}
                  </span>
                  {activeStar.note}
                </p>
                {allFound && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium tracking-wide text-[#FFD1DC]"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    <span>
                      {WISH_SKY_CONTENT.completionTitle} — {WISH_SKY_CONTENT.completionMessage}
                    </span>
                  </motion.p>
                )}
              </motion.div>
            ) : (
              <motion.div
                key="hint"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex h-20 items-center justify-center rounded-2xl border border-dashed border-white/15 px-5 text-center text-sm text-[#DFC8DA]/80"
              >
                Tap any glowing star above to catch a wish...
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </section>
  );
}
