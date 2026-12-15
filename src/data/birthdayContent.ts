/**
 * ============================================================================
 * CENTRALIZED PERSONALIZATION CONFIGURATION
 * ============================================================================
 * Edit only this file to customize names, dates, messages, photos, and music.
 * No need to touch any React components!
 */

export const HER_NAME = '[HER_NAME]';
export const YOUR_NAME = '[YOUR_NAME]';
export const BIRTHDAY_DATE = '[BIRTHDAY_DATE]';

export const HERO_TITLE = 'Hey, Birthday Girl! ❤️';
export const HERO_SUBTITLE = 'Someone has a little surprise waiting for you...';
export const HERO_CTA_LABEL = 'Open Your Surprise ✨';

/**
 * Replace "[YOUR_PERSONAL_MESSAGE]" with your own note, or leave it as-is
 * to use the default heartfelt birthday letter below.
 */
export const PERSONAL_MESSAGE = '[YOUR_PERSONAL_MESSAGE]';

export const DEFAULT_LOVE_LETTER = `Hey you!

I don't know how to explain this perfectly, but I just wanted to make your birthday a little more special.

You have this lovely way of making people smile, and I hope today gives you a thousand reasons to smile too.

Keep being your amazing self.

And yes... someone out here thinks you're pretty special. 😉

Happy Birthday! ❤️`;

export interface GalleryPhoto {
  id: string;
  src: string;
  caption: string;
  dateLabel?: string;
  accent?: string;
}

/**
 * PHOTO GALLERY:
 * 1. Place your photos inside `public/photos/` (e.g. `public/photos/photo-1.jpg`).
 * 2. Add them to `GALLERY_IMAGES` below:
 *    export const GALLERY_IMAGES: GalleryPhoto[] = [
 *      { id: '1', src: '/photos/photo-1.jpg', caption: 'Golden hour smiles', dateLabel: 'Favorite day' },
 *      ...
 *    ];
 * Leave empty (`[]`) to display the built-in aesthetic placeholder frames.
 */
export const GALLERY_IMAGES: GalleryPhoto[] = [];

/**
 * BACKGROUND MUSIC:
 * 1. Place an MP3/M4A file in `public/audio/` (e.g. `public/audio/birthday-song.mp3`).
 * 2. Set `BACKGROUND_MUSIC = '/audio/birthday-song.mp3'`.
 * Leave empty (`""`) to hide the music toggle automatically.
 */
export const BACKGROUND_MUSIC = '';

export const BIRTHDAY_CAKE_CONTENT = {
  heading: 'Today is all about you! 🎂',
  subheading: 'Tap the candles to blow them out, or make your birthday wish.',
  buttonLabel: 'Make a Wish ✨',
  wishMessage:
    'May your days be filled with happiness, your dreams come true, and may you always have a reason to smile. Happy Birthday! ❤️',
};

export interface SpecialCardItem {
  id: string;
  title: string;
  emoji: string;
  description: string;
  secretNote: string;
  badge: string;
  gradient: string;
}

export const SPECIAL_CARDS_CONTENT = {
  heading: 'Things That Make You Special ✨',
  subheading: 'Tap any card to flip it and uncover a little secret note.',
  cards: [
    {
      id: 'smile',
      title: 'Your Smile',
      emoji: '😊',
      description: 'Some smiles have the power to make an ordinary day feel special.',
      secretNote: 'Honestly, it’s unfair how effortlessly you brighten up a room.',
      badge: '01',
      gradient: 'from-[#FFE4EC] via-[#FFF6F8] to-[#F5EEFD]',
    },
    {
      id: 'vibe',
      title: 'Your Vibe',
      emoji: '🌷',
      description: 'Honestly, your vibe is a little difficult to forget.',
      secretNote: '10/10 energy. Talking to you is always the best part of the day.',
      badge: '02',
      gradient: 'from-[#F4ECFD] via-[#FFF9FB] to-[#FFE8EE]',
    },
    {
      id: 'personality',
      title: 'Your Personality',
      emoji: '💗',
      description: 'There is something about you that makes you stand out.',
      secretNote: 'Sweet, funny, and dangerously charming — a rare combination.',
      badge: '03',
      gradient: 'from-[#FFE9E4] via-[#FFF8F6] to-[#F7ECFC]',
    },
    {
      id: 'presence',
      title: 'Your Presence',
      emoji: '✨',
      description: 'Some people just make the world feel a little brighter.',
      secretNote: 'Even a quick moment around you feels like a favorite memory.',
      badge: '04',
      gradient: 'from-[#FCE7F3] via-[#FFFBF8] to-[#EDE9FE]',
    },
  ] satisfies SpecialCardItem[],
};

export interface WishStarItem {
  id: string;
  x: number; // percentage 10-90
  y: number; // percentage 15-82
  note: string;
  emoji: string;
}

export const WISH_SKY_CONTENT = {
  heading: 'Catch a Wish in Your Sky 🌙',
  subheading: 'Tap the glowing stars to discover 6 little reasons you’re pretty unforgettable.',
  completionTitle: 'You found every wish! ✨',
  completionMessage: 'May every single one of your wishes this year come true — especially the secret ones.',
  stars: [
    { id: 's1', x: 18, y: 28, emoji: '✨', note: 'Your laugh is genuinely contagious.' },
    { id: 's2', x: 46, y: 20, emoji: '🌷', note: 'You make ordinary moments feel like a scene from a movie.' },
    { id: 's3', x: 76, y: 30, emoji: '💫', note: 'Main character energy, without even trying.' },
    { id: 's4', x: 28, y: 62, emoji: '💗', note: 'Still thinking about how effortlessly cool you are.' },
    { id: 's5', x: 58, y: 54, emoji: '🌙', note: 'You deserve all the soft, happy things in the world.' },
    { id: 's6', x: 82, y: 68, emoji: '😉', note: 'Spoiler: someone was smiling the whole time making this.' },
  ] satisfies WishStarItem[],
};

export const LOVE_LETTER_CONTENT = {
  heading: 'A Little Note For You 💌',
  prompt: 'Tap the envelope to open your note',
  closingHint: 'From someone who appreciates you',
};

export const FINAL_SURPRISE_CONTENT = {
  heading: 'One Last Thing...',
  buttonLabel: 'Reveal It ❤️',
  message: `Out of all the ordinary days in a year, today is a little more special because it's yours.

Keep smiling, keep shining, and never stop being you.

Happy Birthday, Beautiful! 🌸`,
};

/**
 * Helper to resolve display values cleanly without exposing raw placeholder brackets.
 */
export function getResolvedHerName(): string | null {
  const trimmed = HER_NAME.trim();
  if (!trimmed || trimmed === '[HER_NAME]') return null;
  return trimmed;
}

export function getResolvedYourName(): string | null {
  const trimmed = YOUR_NAME.trim();
  if (!trimmed || trimmed === '[YOUR_NAME]') return null;
  return trimmed;
}

export function getResolvedBirthdayDate(): string | null {
  const trimmed = BIRTHDAY_DATE.trim();
  if (!trimmed || trimmed === '[BIRTHDAY_DATE]') return null;
  return trimmed;
}

export function getResolvedLetter(): string {
  const trimmed = PERSONAL_MESSAGE.trim();
  if (!trimmed || trimmed === '[YOUR_PERSONAL_MESSAGE]') {
    return DEFAULT_LOVE_LETTER;
  }
  return trimmed;
}
