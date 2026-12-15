import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { Camera, ChevronLeft, ChevronRight, Sparkles, X } from 'lucide-react';
import { GALLERY_IMAGES, type GalleryPhoto } from '../data/birthdayContent';

interface PlaceholderCard {
  id: string;
  caption: string;
  dateLabel: string;
  gradient: string;
  rotation: string;
}

const PLACEHOLDER_CARDS: PlaceholderCard[] = [
  {
    id: 'placeholder-1',
    caption: 'A favorite smile worth keeping forever',
    dateLabel: 'Memory 01',
    gradient: 'from-[#FFE1EA] via-[#FFF3F6] to-[#F2E9FB]',
    rotation: '-rotate-1',
  },
  {
    id: 'placeholder-2',
    caption: 'Little moments that turned into big smiles',
    dateLabel: 'Memory 02',
    gradient: 'from-[#F1E8FC] via-[#FFF6F9] to-[#FFE7EE]',
    rotation: 'rotate-1',
  },
  {
    id: 'placeholder-3',
    caption: 'Golden light & effortless good vibes',
    dateLabel: 'Memory 03',
    gradient: 'from-[#FFE8E0] via-[#FFF9F7] to-[#F5ECFD]',
    rotation: '-rotate-1',
  },
  {
    id: 'placeholder-4',
    caption: 'More beautiful memories waiting ahead',
    dateLabel: 'Memory 04',
    gradient: 'from-[#FCE7F3] via-[#FFFBF8] to-[#EDE9FE]',
    rotation: 'rotate-1',
  },
];

export function PhotoGallery() {
  const prefersReducedMotion = useReducedMotion();
  const hasRealPhotos = GALLERY_IMAGES.length > 0;
  const items: (GalleryPhoto | PlaceholderCard)[] = hasRealPhotos
    ? GALLERY_IMAGES.slice(0, 6)
    : PLACEHOLDER_CARDS;

  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev - 1 + items.length) % items.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, items.length]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;

  return (
    <section
      aria-labelledby="gallery-heading"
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
          id="gallery-heading"
          className="font-serif text-3xl font-semibold text-[#3B232E] sm:text-4xl"
        >
          Little Moments, Beautiful Memories 📸
        </h2>
        <p className="mt-3 text-sm text-[#7A5C68] sm:text-base">
          {hasRealPhotos
            ? 'Tap any photo to view it up close.'
            : 'A curated space ready for your favorite snapshots together.'}
        </p>
      </motion.div>

      <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {items.map((item, idx) => {
          const isPhoto = 'src' in item;
          return (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`Open memory: ${item.caption}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              whileHover={prefersReducedMotion ? undefined : { y: -6, scale: 1.02 }}
              className={`group glass-card flex flex-col overflow-hidden rounded-3xl p-3 text-left transition-shadow duration-300 hover:shadow-[0_20px_42px_-14px_rgba(200,109,130,0.32)] focus-visible:ring-2 focus-visible:ring-[#E8859A] focus-visible:outline-none ${
                !isPhoto ? item.rotation : ''
              }`}
            >
              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#FDF2F5]">
                {isPhoto ? (
                  <img
                    src={item.src}
                    alt={item.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${item.gradient} p-5 text-center`}
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-full border border-white/80 bg-white/75 text-[#C86D82] shadow-sm transition-transform duration-300 group-hover:scale-110">
                      <Camera className="h-6 w-6" />
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 rounded-full bg-white/70 px-3 py-1 text-[11px] font-medium tracking-wider text-[#9E5566] uppercase">
                      <Sparkles className="h-3 w-3" />
                      {item.dateLabel}
                    </span>
                  </div>
                )}
              </div>

              <div className="px-2 pt-3.5 pb-2">
                <p className="font-serif text-base leading-snug text-[#3B232E]">
                  {item.caption}
                </p>
                {item.dateLabel && isPhoto && (
                  <p className="mt-1 text-xs text-[#9A7A86]">{item.dateLabel}</p>
                )}
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.caption}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#2A1720]/65 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, scale: 0.94, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
              transition={{ duration: 0.25 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg overflow-hidden rounded-[2rem] border border-white/40 bg-[#FFF9FB] p-4 shadow-2xl sm:p-6"
            >
              <button
                type="button"
                onClick={() => setActiveIndex(null)}
                aria-label="Close lightbox"
                className="absolute top-5 right-5 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-[#3B232E] shadow-md transition-colors hover:bg-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl bg-[#FDF2F5]">
                {'src' in activeItem ? (
                  <img
                    src={activeItem.src}
                    alt={activeItem.caption}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div
                    className={`flex h-full w-full flex-col items-center justify-center bg-gradient-to-br ${activeItem.gradient} p-8 text-center`}
                  >
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-white/80 bg-white/80 text-[#C86D82] shadow-sm">
                      <Camera className="h-7 w-7" />
                    </div>
                    <p className="mt-5 max-w-xs text-sm leading-relaxed text-[#7A5C68]">
                      Add your own photo in{' '}
                      <code className="rounded bg-white/80 px-1.5 py-0.5 text-xs text-[#9E5566]">
                        src/data/birthdayContent.ts
                      </code>{' '}
                      to replace this placeholder frame.
                    </p>
                  </div>
                )}
              </div>

              <div className="mt-4 flex items-center justify-between gap-3 px-1">
                <div>
                  <p className="font-serif text-lg font-medium text-[#3B232E]">
                    {activeItem.caption}
                  </p>
                  {activeItem.dateLabel && (
                    <p className="text-xs text-[#9A7A86]">{activeItem.dateLabel}</p>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex - 1 + items.length) % items.length)
                    }
                    aria-label="Previous photo"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EBC4CF] bg-white text-[#7A5C68] transition-colors hover:bg-[#FFF0F4]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveIndex((activeIndex + 1) % items.length)}
                    aria-label="Next photo"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-[#EBC4CF] bg-white text-[#7A5C68] transition-colors hover:bg-[#FFF0F4]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
