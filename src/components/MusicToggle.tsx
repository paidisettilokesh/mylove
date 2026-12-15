import { useEffect, useRef, useState } from 'react';
import { Music, Pause, Play } from 'lucide-react';
import { BACKGROUND_MUSIC } from '../data/birthdayContent';

export function MusicToggle() {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  const musicSrc = BACKGROUND_MUSIC.trim();

  useEffect(() => {
    if (!musicSrc) return;
    const audio = new Audio(musicSrc);
    audio.loop = true;
    audio.volume = 0.45;

    const onError = () => setHasError(true);
    const onEnded = () => setIsPlaying(false);

    audio.addEventListener('error', onError);
    audio.addEventListener('ended', onEnded);
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.removeEventListener('error', onError);
      audio.removeEventListener('ended', onEnded);
      audioRef.current = null;
    };
  }, [musicSrc]);

  if (!musicSrc || hasError) {
    return null;
  }

  const togglePlay = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
    } else {
      try {
        await audio.play();
        setIsPlaying(true);
      } catch {
        setIsPlaying(false);
      }
    }
  };

  return (
    <div className="fixed right-5 bottom-5 z-40">
      <button
        type="button"
        onClick={togglePlay}
        aria-label={isPlaying ? 'Pause background music' : 'Play background music'}
        className="glass-card flex items-center gap-2.5 rounded-full px-4 py-2.5 text-xs font-medium text-[#4A2D38] shadow-lg transition-all hover:scale-105 focus-visible:ring-2 focus-visible:ring-[#E8859A] focus-visible:outline-none"
      >
        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-gradient-to-br from-[#E8859A] to-[#C896CE] text-white">
          {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="ml-0.5 h-3.5 w-3.5" />}
        </span>
        <span className="hidden sm:inline">{isPlaying ? 'Playing' : 'Play Music'}</span>
        <Music className={`h-3.5 w-3.5 text-[#C86D82] ${isPlaying ? 'animate-pulse' : ''}`} />
      </button>
    </div>
  );
}
