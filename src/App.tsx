import { useState } from 'react';
import { MotionConfig, motion, AnimatePresence, useReducedMotion, useScroll, useSpring } from 'framer-motion';
import confetti from 'canvas-confetti';
import { CustomCursor } from './components/CustomCursor';
import { FloatingHearts } from './components/FloatingHearts';
import { Hero } from './components/Hero';
import { BirthdayCake } from './components/BirthdayCake';
import { SpecialCards } from './components/SpecialCards';
import { WishSky } from './components/WishSky';
import { LoveLetter } from './components/LoveLetter';
import { PhotoGallery } from './components/PhotoGallery';
import { FinalSurprise } from './components/FinalSurprise';
import { MusicToggle } from './components/MusicToggle';

export function App() {
  const [surpriseOpened, setSurpriseOpened] = useState(false);
  const [burstCount, setBurstCount] = useState(0);
  const prefersReducedMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  const triggerHeartBurst = () => {
    setBurstCount((prev) => prev + 1);
  };

  const handleOpenSurprise = () => {
    if (!surpriseOpened) {
      setSurpriseOpened(true);
      triggerHeartBurst();

      if (!prefersReducedMotion) {
        confetti({
          particleCount: 45,
          spread: 70,
          origin: { y: 0.58 },
          colors: ['#F48FB1', '#F8BBD0', '#CE93D8', '#FFD1DC', '#FFF0F5'],
          disableForReducedMotion: true,
        });
      }

      window.setTimeout(() => {
        const nextSection = document.getElementById('birthday-cake');
        nextSection?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
      }, 220);
    } else {
      triggerHeartBurst();
      const nextSection = document.getElementById('birthday-cake');
      nextSection?.scrollIntoView({ behavior: prefersReducedMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="dreamy-mesh relative min-h-screen w-full overflow-x-hidden">
        {surpriseOpened && !prefersReducedMotion && (
          <motion.div
            aria-hidden="true"
            style={{ scaleX }}
            className="fixed top-0 right-0 left-0 z-40 h-1 origin-left bg-gradient-to-r from-[#F48FB1] via-[#D49A9A] to-[#C5A3D6]"
          />
        )}

        <CustomCursor />
        <FloatingHearts burstTrigger={burstCount} />
        <MusicToggle />

        <main className="relative z-10">
          <Hero isRevealed={surpriseOpened} onOpenSurprise={handleOpenSurprise} />

          <AnimatePresence>
            {surpriseOpened && (
              <motion.div
                initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              >
                <BirthdayCake onCelebrate={triggerHeartBurst} />
                <SpecialCards />
                <WishSky onAllFound={triggerHeartBurst} />
                <LoveLetter onSmileBack={triggerHeartBurst} />
                <PhotoGallery />
                <FinalSurprise onFinalReveal={triggerHeartBurst} />
              </motion.div>
            )}
          </AnimatePresence>
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
