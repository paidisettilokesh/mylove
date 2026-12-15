import { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Smile, Flower2, Heart, Sparkles, RotateCw } from 'lucide-react';
import { SPECIAL_CARDS_CONTENT } from '../data/birthdayContent';

const CARD_ICONS = [Smile, Flower2, Heart, Sparkles];

export function SpecialCards() {
  const prefersReducedMotion = useReducedMotion();
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      aria-labelledby="special-heading"
      className="relative mx-auto max-w-5xl px-6 py-20 sm:py-24"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.7 }}
        className="mx-auto max-w-2xl text-center"
      >
        <h2
          id="special-heading"
          className="font-serif text-3xl font-semibold text-[#3B232E] sm:text-4xl"
        >
          {SPECIAL_CARDS_CONTENT.heading}
        </h2>
        <p className="mt-3 text-sm text-[#7A5C68] sm:text-base">
          {SPECIAL_CARDS_CONTENT.subheading}
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {SPECIAL_CARDS_CONTENT.cards.map((card, index) => {
          const Icon = CARD_ICONS[index % CARD_ICONS.length];
          const isFlipped = Boolean(flippedIds[card.id]);

          return (
            <motion.div
              key={card.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              style={{ perspective: 1200 }}
              className="h-64 sm:h-68"
            >
              <motion.button
                type="button"
                data-cursor="heart"
                onClick={() => toggleFlip(card.id)}
                aria-pressed={isFlipped}
                aria-label={`${card.title}. ${isFlipped ? card.secretNote : card.description}. Tap to flip.`}
                animate={{ rotateY: isFlipped ? 180 : 0 }}
                transition={
                  prefersReducedMotion
                    ? { duration: 0 }
                    : { type: 'spring', stiffness: 220, damping: 22 }
                }
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                style={{ transformStyle: 'preserve-3d' }}
                className="group relative h-full w-full text-left focus-visible:ring-2 focus-visible:ring-[#E8859A] focus-visible:outline-none rounded-3xl"
              >
                {/* FRONT FACE */}
                <div
                  style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
                  className={`absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-[#EAC5D0]/55 bg-gradient-to-br ${card.gradient} p-7 shadow-[0_14px_34px_-16px_rgba(158,85,102,0.22)] transition-shadow duration-300 group-hover:shadow-[0_20px_44px_-14px_rgba(216,112,138,0.34)] sm:p-8`}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -top-10 -right-10 h-32 w-32 rounded-full bg-white/60 blur-2xl transition-transform duration-500 group-hover:scale-125"
                  />

                  <div className="relative z-10 flex items-start justify-between">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/80 bg-white/75 text-[#C86D82] shadow-sm transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3">
                      <Icon className="h-5 w-5" />
                    </div>
                    <span className="font-serif text-sm font-medium tracking-widest text-[#B58996]">
                      {card.badge}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-serif text-2xl font-semibold text-[#3B232E]">
                      {card.title} <span aria-hidden="true">{card.emoji}</span>
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#6E505C] sm:text-base">
                      {card.description}
                    </p>
                  </div>

                  <div className="relative z-10 flex items-center gap-1.5 text-[11px] font-medium tracking-wider text-[#A96A7B] uppercase">
                    <RotateCw className="h-3 w-3" />
                    <span>Tap for secret note</span>
                  </div>
                </div>

                {/* BACK FACE */}
                <div
                  style={{
                    backfaceVisibility: 'hidden',
                    WebkitBackfaceVisibility: 'hidden',
                    transform: 'rotateY(180deg)',
                  }}
                  className="absolute inset-0 flex flex-col items-center justify-between overflow-hidden rounded-3xl border border-[#E5B8C4]/70 bg-gradient-to-br from-[#522B3B] via-[#68374B] to-[#573A63] p-7 text-center text-white shadow-[0_20px_46px_-14px_rgba(82,43,59,0.45)] sm:p-8"
                >
                  <div className="flex items-center gap-1.5 rounded-full bg-white/15 px-3 py-1 text-[11px] font-medium tracking-widest text-[#FFD6E2] uppercase">
                    <Sparkles className="h-3 w-3" />
                    <span>Secret Note</span>
                  </div>

                  <p className="font-serif text-xl leading-relaxed italic text-[#FFF5F8] sm:text-2xl">
                    “{card.secretNote}”
                  </p>

                  <span className="inline-flex items-center gap-1.5 text-[11px] tracking-wider text-[#F2C6D4]/80 uppercase">
                    <RotateCw className="h-3 w-3" />
                    <span>Tap to flip back</span>
                  </span>
                </div>
              </motion.button>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
