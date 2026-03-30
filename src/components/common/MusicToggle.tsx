/* eslint-disable @next/next/no-img-element */
"use client";

import Image from "next/image";
import React, { useState, useRef, useEffect } from "react";

interface MusicToggleProps {
  audioSrc: string;
  gifSrc?: string;
  autoPlay?: boolean;
}

const MusicToggle: React.FC<MusicToggleProps> = ({
  audioSrc,
  gifSrc = "/images/template-001/section-1/gif-nhacgreen.gif",
  autoPlay = true,
}) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [isMuted, setIsMuted] = useState(autoPlay);
  const [hasAutoplayBlocked, setHasAutoplayBlocked] = useState(false);
  const [shouldLoadAudio, setShouldLoadAudio] = useState(autoPlay);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    if (!audioRef.current) return;

    // Keep audio loading lazy until needed
    if (!autoPlay) {
      setShouldLoadAudio(false);
      setIsMuted(false);
      setHasAutoplayBlocked(false);
      return;
    }

    setShouldLoadAudio(true);

    // Browser-safe strategy: try muted autoplay first
    const audio = audioRef.current;
    audio.muted = true;
    setIsMuted(true);

    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setHasAutoplayBlocked(false);
      })
      .catch(() => {
        setIsPlaying(false);
        setHasAutoplayBlocked(true);
      });
  }, [audioSrc, autoPlay]);

  useEffect(() => {
    if (!autoPlay) return;

    const handleFirstInteraction = () => {
      const audio = audioRef.current;
      if (!audio) return;

      setHasInteracted(true);

      // On iOS/mobile, sound usually requires a user gesture
      audio.muted = false;
      setIsMuted(false);

      if (!isPlaying) {
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            setHasAutoplayBlocked(false);
          })
          .catch(() => {
            setHasAutoplayBlocked(true);
          });
      } else {
        setHasAutoplayBlocked(false);
      }
    };

    const events = ['click', 'touchstart', 'keydown'];
    events.forEach(event => {
      document.addEventListener(event, handleFirstInteraction, { once: true });
    });

    return () => {
      events.forEach(event => {
        document.removeEventListener(event, handleFirstInteraction);
      });
    };
  }, [autoPlay, isPlaying]);

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;

    setHasInteracted(true);
    setShouldLoadAudio(true);

    if (isPlaying) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    // User-triggered play should try with sound
    audio.muted = false;
    setIsMuted(false);

    audio
      .play()
      .then(() => {
        setIsPlaying(true);
        setHasAutoplayBlocked(false);
      })
      .catch((error) => {
        console.error("Play error:", error);
        setHasAutoplayBlocked(true);
      });
  };

  return (
    <>
      <style>
        {`
        .custom-music-toggle {
            position: fixed;
            bottom: 20px;
            right: 50%;
            transform: translateX(50%);
            max-width: 420px;
            width: 100%;
            height: auto;
            z-index: 9999;
            pointer-events: none;
        }

        .custom-music-toggle-inner {
            position: absolute;
            bottom: 0;
            right: 20px;
            cursor: pointer;
            transition: transform 0.3s ease, opacity 0.3s ease;
            pointer-events: all;
        }

        .custom-music-toggle-inner:hover {
            transform: scale(1.05);
        }

        .custom-music-toggle-inner:active {
            transform: scale(0.98);
        }

        .music-button-container {
            position: relative;
            display: inline-block;
        }

        .music-button-container img {
            display: block;
            width: auto;
            height: 50px;
            width: 50px;
            object-fit: contain;
            transition: opacity 0.3s ease;
        }

        .music-text-overlay {
            position: absolute;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            pointer-events: none;
        }

        .music-text {
            font-family: "Crimson Text", "Times New Roman", serif;
            font-size: 9px;
            font-weight: 700;
            color: #ffffff;
            text-align: center;
            line-height: 1.3;
            text-shadow: 0px 1px 2px rgba(0, 0, 0, 0.6);
            letter-spacing: 0.3px;
            white-space: nowrap;
        }

        /* Spin animation cho music icon */
        @keyframes spin-music-slow {
            from { transform: rotate(0deg); }
            to   { transform: rotate(360deg); }
        }

        @keyframes spin-music-fast {
            from { transform: rotate(0deg); }
            to   { transform: rotate(360deg); }
        }

        .music-icon-img {
            border-radius: 50%;
            object-fit: cover;
            animation: spin-music-slow 8s linear infinite;
            box-shadow: 0 4px 16px rgba(0,0,0,0.28), 0 1px 4px rgba(0,0,0,0.18);
        }

        .music-icon-img.is-playing {
            animation: spin-music-fast 4s linear infinite;
            box-shadow: 0 6px 24px rgba(0,0,0,0.35), 0 2px 8px rgba(0,0,0,0.2);
        }
        `}
      </style>

      <audio
        ref={audioRef}
        src={shouldLoadAudio ? audioSrc : undefined}
        loop
        muted={isMuted}
        preload={hasInteracted || isPlaying ? "metadata" : "none"}
        playsInline
      />

      <div className="custom-music-toggle">
        <div
          className="custom-music-toggle-inner"
          title="Bật / Tắt nhạc"
          onClick={toggleMusic}
          style={{
            opacity: isPlaying ? 1 : 0.85,
          }}
        >
          <div className="music-button-container">
            <Image
              src={gifSrc}
              alt="Music Toggle"
              key={isPlaying ? 'playing' : 'paused'}
              width={50}
              height={50}
              className={`music-icon-img${isPlaying ? ' is-playing' : ''}`}
            />
          </div>
          {hasAutoplayBlocked && !hasInteracted && (
            <div
              style={{
                position: "absolute",
                bottom: "58px",
                right: "0",
                background: "rgba(0,0,0,0.72)",
                color: "#fff",
                borderRadius: "8px",
                padding: "6px 8px",
                fontSize: "10px",
                lineHeight: 1.2,
                whiteSpace: "nowrap",
              }}
            >
              Chạm để bật nhạc
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default MusicToggle;
