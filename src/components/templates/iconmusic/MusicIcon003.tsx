"use client";

import MusicToggle from "@/components/common/MusicToggle";

interface MusicIconProps {
  audioSrc?: string | null;
}

export default function MusicIcon003({ audioSrc }: MusicIconProps) {
  if (!audioSrc) {
    // eslint-disable-next-line @next/next/no-img-element
    return <img src="/assets/icons/music-icon-09.png" alt="Music icon" className="w-14 h-14 rounded-full" />;
  }

  return <MusicToggle audioSrc={audioSrc} gifSrc="/assets/icons/music-icon-09.png" autoPlay />;
}
