import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Sparkles, RotateCcw, Mic, MicOff } from 'lucide-react';
import { BIRTHDAY_CAKE_CONTENT } from '../data/birthdayContent';
import { MagneticButton } from './MagneticButton';

interface BirthdayCakeProps {
  onCelebrate?: () => void;
}

export function BirthdayCake({ onCelebrate }: BirthdayCakeProps) {
  const prefersReducedMotion = useReducedMotion();
  const [litCandles, setLitCandles] = useState<boolean[]>([true, true, true]);
  const [wishMade, setWishMade] = useState(false);
  const [isListeningMic, setIsListeningMic] = useState(false);
  const [micStatus, setMicStatus] = useState<string | null>(null);

  const micCleanupRef = useRef<(() => void) | null>(null);
  const anyLit = litCandles.some(Boolean);

  useEffect(() => {
    return () => {
      micCleanupRef.current?.();
    };
  }, []);

  const fireBirthdayConfetti = () => {
    if (prefersReducedMotion) return;
    const colors = ['#F48FB1', '#F8BBD0', '#CE93D8', '#FFD1DC', '#E6B8A2', '#FFF0F5'];

    confetti({
      particleCount: 65,
      spread: 75,
      origin: { y: 0.65 },
      colors,
      disableForReducedMotion: true,
    });

    window.setTimeout(() => {
      confetti({
        particleCount: 40,
        angle: 60,
        spread: 55,
        origin: { x: 0.15, y: 0.7 },
        colors,
        disableForReducedMotion: true,
      });
      confetti({
        particleCount: 40,
        angle: 120,
        spread: 55,
        origin: { x: 0.85, y: 0.7 },
        colors,
        disableForReducedMotion: true,
      });
    }, 220);
  };

  const stopMic = () => {
    micCleanupRef.current?.();
    micCleanupRef.current = null;
    setIsListeningMic(false);
  };

  const handleMakeAWish = () => {
    stopMic();
    setMicStatus(null);
    setLitCandles([false, false, false]);
    setWishMade(true);
    fireBirthdayConfetti();
    onCelebrate?.();
  };

  const toggleCandle = (index: number) => {
    setLitCandles((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      const allOut = next.every((lit) => !lit);
      if (allOut && !wishMade) {
        stopMic();
        setWishMade(true);
        fireBirthdayConfetti();
        onCelebrate?.();
      }
      return next;
    });
  };

  const handleRelight = () => {
    setLitCandles([true, true, true]);
    setWishMade(false);
    setMicStatus(null);
  };

  const startMicBlowDetection = async () => {
    if (isListeningMic) {
      stopMic();
      return;
    }

    if (!navigator.mediaDevices?.getUserMedia) {
      setMicStatus('Mic not supported here — tap the candles or Make a Wish!');
      return;
    }

    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const audioCtx = new AudioCtx();
      const source = audioCtx.createMediaStreamSource(stream);
      const analyser = audioCtx.createAnalyser();
      analyser.fftSize = 256;
      source.connect(analyser);

      const dataArray = new Uint8Array(analyser.frequencyBinCount);
      let rafId = 0;
      let blowFrames = 0;

      setIsListeningMic(true);
      setMicStatus('Blow gently toward your mic to blow out the candles...');

      const checkBlow = () => {
        analyser.getByteFrequencyData(dataArray);
        let sum = 0;
        const sampleCount = Math.min(32, dataArray.length);
        for (let i = 0; i < sampleCount; i++) {
          sum += dataArray[i];
        }
        const avg = sum / sampleCount;

        if (avg > 58) {
          blowFrames += 1;
        } else {
          blowFrames = Math.max(0, blowFrames - 1);
        }

        if (blowFrames >= 6) {
          handleMakeAWish();
          return;
        }

        rafId = window.requestAnimationFrame(checkBlow);
      };

      rafId = window.requestAnimationFrame(checkBlow);

      micCleanupRef.current = () => {
        window.cancelAnimationFrame(rafId);
        stream.getTracks().forEach((track) => track.stop());
        if (audioCtx.state !== 'closed') {
          void audioCtx.close();
        }
      };
    } catch {
      setIsListeningMic(false);
      setMicStatus('Mic permission declined — tap the candles or Make a Wish!');
    }
  };

  return (
    <section
      id="birthday-cake"
      aria-labelledby="cake-heading"
      className="relative mx-auto max-w-4xl px-6 py-24 sm:py-28"
    >
      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0, y: 28 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.75 }}
        className="glass-card relative overflow-hidden rounded-[2rem] px-6 py-12 text-center sm:px-12 sm:py-16"
      >
        <div className="mx-auto max-w-xl">
          <h2
            id="cake-heading"
            className="font-serif text-3xl font-semibold text-[#3B232E] sm:text-4xl"
          >
            {BIRTHDAY_CAKE_CONTENT.heading}
          </h2>
          <p className="mt-3 text-sm text-[#7A5C68] sm:text-base">
            {BIRTHDAY_CAKE_CONTENT.subheading}
          </p>
        </div>

        {/* Interactive Birthday Cake Illustration */}
        <div className="relative mx-auto mt-10 flex max-w-xs flex-col items-center select-none">
          {/* Warm candle aura */}
          {anyLit && !prefersReducedMotion && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-6 h-28 w-44 rounded-full bg-[#FFE0A3]/30 blur-2xl"
            />
          )}

          {/* Candles */}
          <div className="relative z-10 -mb-2 flex items-end justify-center gap-7">
            {litCandles.map((isLit, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => toggleCandle(idx)}
                aria-label={isLit ? `Blow out candle ${idx + 1}` : `Relight candle ${idx + 1}`}
                className="group relative flex flex-col items-center focus:outline-none"
              >
                <div className="relative flex h-9 w-7 items-end justify-center">
                  <AnimatePresence mode="wait">
                    {isLit ? (
                      <motion.div
                        key="flame"
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.2, opacity: 0, y: -8 }}
                        transition={{ duration: 0.25 }}
                        className="relative flex items-center justify-center"
                      >
                        <div className="absolute -inset-2 rounded-full bg-[#FFD580]/45 blur-md" />
                        <svg
                          width="20"
                          height="28"
                          viewBox="0 0 20 28"
                          className="animate-flicker relative drop-shadow-[0_0_8px_rgba(255,190,90,0.85)]"
                        >
                          <path
                            d="M10 1C10 1 18 11 18 17.5C18 22.5 14.4 26.5 10 26.5C5.6 26.5 2 22.5 2 17.5C2 11 10 1 10 1Z"
                            fill="#FF9F43"
                          />
                          <path
                            d="M10 8C10 8 14.5 14 14.5 18.2C14.5 21.2 12.5 23.5 10 23.5C7.5 23.5 5.5 21.2 5.5 18.2C5.5 14 10 8 10 8Z"
                            fill="#FFE082"
                          />
                        </svg>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="smoke"
                        initial={{ opacity: 0.7, y: 4, scale: 0.7 }}
                        animate={{ opacity: 0, y: -18, scale: 1.3 }}
                        transition={{ duration: 1.1 }}
                        className="h-4 w-2 rounded-full bg-[#B9A7B0]/50 blur-[2px]"
                      />
                    )}
                  </AnimatePresence>
                </div>

                <div className="h-2 w-[2px] rounded-full bg-[#5C444E]" />

                <div
                  className={`h-12 w-3.5 rounded-t-md border border-white/60 shadow-sm transition-transform duration-200 group-hover:scale-105 ${
                    idx === 1
                      ? 'bg-gradient-to-b from-[#E5D4F7] to-[#C8AEE8]'
                      : 'bg-gradient-to-b from-[#FFD4DF] to-[#F39BB0]'
                  }`}
                >
                  <div className="mt-2 h-1.5 w-full bg-white/40" />
                  <div className="mt-2.5 h-1.5 w-full bg-white/40" />
                </div>
              </button>
            ))}
          </div>

          {/* Cake SVG */}
          <svg
            viewBox="0 0 280 185"
            className="w-full max-w-[270px] drop-shadow-[0_18px_28px_rgba(158,85,102,0.16)]"
            aria-hidden="true"
          >
            <ellipse cx="140" cy="166" rx="124" ry="14" fill="#F6E9EE" />
            <ellipse cx="140" cy="163" rx="112" ry="10" fill="#FFFDFD" />
            <rect x="38" y="102" width="204" height="60" rx="16" fill="#FAD2DC" />
            <path
              d="M38 114 C56 128, 74 108, 92 122 C110 136, 128 110, 146 124 C164 136, 184 112, 202 124 C218 134, 232 118, 242 114 L242 102 Q242 96 226 96 L54 96 Q38 96 38 102 Z"
              fill="#FFF8FA"
            />
            <rect x="64" y="48" width="152" height="52" rx="14" fill="#F5BFD0" />
            <path
              d="M64 60 C78 72, 94 56, 110 68 C126 80, 142 56, 158 68 C174 80, 190 58, 216 62 L216 48 Q216 42 200 42 L80 42 Q64 42 64 48 Z"
              fill="#FFFFFF"
            />
            <circle cx="88" cy="46" r="4.5" fill="#E87A90" />
            <circle cx="140" cy="44" r="5" fill="#D49A9A" />
            <circle cx="192" cy="46" r="4.5" fill="#E87A90" />
            <circle cx="62" cy="144" r="3" fill="#FFF8FA" />
            <circle cx="98" cy="146" r="3" fill="#FFF8FA" />
            <circle cx="140" cy="147" r="3.5" fill="#FFF8FA" />
            <circle cx="182" cy="146" r="3" fill="#FFF8FA" />
            <circle cx="218" cy="144" r="3" fill="#FFF8FA" />
          </svg>
        </div>

        {/* Action Buttons */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          {anyLit ? (
            <>
              <MagneticButton
                onClick={handleMakeAWish}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#E8859A] to-[#C896CE] px-7 py-3.5 text-sm font-semibold text-white shadow-[0_10px_28px_-8px_rgba(216,112,138,0.55)] transition-all hover:shadow-[0_14px_32px_-6px_rgba(216,112,138,0.7)] focus-visible:ring-2 focus-visible:ring-[#E8859A] focus-visible:ring-offset-2 focus-visible:outline-none sm:text-base"
              >
                <Sparkles className="h-4 w-4" />
                <span>{BIRTHDAY_CAKE_CONTENT.buttonLabel}</span>
              </MagneticButton>

              <button
                type="button"
                onClick={startMicBlowDetection}
                className={`inline-flex items-center gap-2 rounded-full border px-5 py-3.5 text-sm font-medium transition-all ${
                  isListeningMic
                    ? 'border-[#E87A90] bg-[#FFE4EC] text-[#9E3D54] shadow-sm'
                    : 'border-[#E5B8C4] bg-white/80 text-[#8C4E5E] hover:bg-[#FFF0F4]'
                }`}
              >
                {isListeningMic ? (
                  <>
                    <MicOff className="h-4 w-4 animate-pulse" />
                    <span>Listening...</span>
                  </>
                ) : (
                  <>
                    <Mic className="h-4 w-4" />
                    <span>Blow with Mic</span>
                  </>
                )}
              </button>
            </>
          ) : (
            <button
              type="button"
              onClick={handleRelight}
              className="inline-flex items-center gap-2 rounded-full border border-[#E5B8C4] bg-white/80 px-5 py-2.5 text-sm font-medium text-[#8C4E5E] transition-colors hover:bg-[#FFF0F4]"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>Relight Candles</span>
            </button>
          )}
        </div>

        {micStatus && anyLit && (
          <p className="mt-3 text-xs font-medium text-[#9E5566]">{micStatus}</p>
        )}

        {/* Wish Message Reveal */}
        <AnimatePresence>
          {wishMade && (
            <motion.div
              initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 16, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="mx-auto mt-8 max-w-lg rounded-2xl border border-[#F3C8D4]/60 bg-gradient-to-br from-[#FFF4F7] to-[#F7F1FC] px-6 py-5 shadow-sm"
            >
              <p className="font-serif text-lg leading-relaxed text-[#4A2D38] sm:text-xl">
                {BIRTHDAY_CAKE_CONTENT.wishMessage}
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </section>
  );
}
