"use client";

import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";
import { Typography } from "@/components/common/Typography";
import { FALLBACK_BACKGROUND } from "@/constants/template-assets.constant";

type TemplateProps = {
  imageUrl?: string;
  groomName?: string;
  brideName?: string;
  weddingDate?: string;
};

export const Banner001: React.FC<TemplateProps> = ({
  imageUrl,
  groomName,
  brideName,
}) => {
  const [backgroundSrc, setBackgroundSrc] = useState(imageUrl || FALLBACK_BACKGROUND);

  useEffect(() => {
    setBackgroundSrc(imageUrl || FALLBACK_BACKGROUND);
  }, [imageUrl]);

  const isImageBackground = useMemo(() => {
    if (!backgroundSrc) return false;
    return (
      backgroundSrc.startsWith("http") ||
      backgroundSrc.startsWith("/") ||
      backgroundSrc.startsWith("data:image")
    );
  }, [backgroundSrc]);

  const handleImageError = () => {
    if (backgroundSrc !== FALLBACK_BACKGROUND) {
      setBackgroundSrc(FALLBACK_BACKGROUND);
    }
  };

  return (
    <div className="banner-001 relative w-full overflow-hidden h-90vh">
      {isImageBackground ? (
        <div className="absolute inset-0 overflow-hidden">
          <Image
            src={backgroundSrc}
            alt="Banner background"
            fill
            priority
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: "center 50%" }}
            onError={handleImageError}
          />
        </div>
      ) : (
        <div className="absolute inset-0 bg-black" />
      )}

      {/* Gradient Overlay */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/2"
        style={{
          background: "linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent)",
        }}
      />

      {/* Content */}
      <div className="z-10 absolute bottom-8 left-1/2 -translate-x-1/2 text-white text-center md:bottom-12">
        <h1 className="font-light tracking-wider leading-tight text-left">
          {/* Groom name */}
          <Typography
            variant="display"
            as="div"
            size="5xl"
            color="#FFFFFF"
            weight={500}
            className="mb-8 opacity-0 animate-fade-in-up whitespace-nowrap"
            style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
          >
            {groomName}
          </Typography>

          {/* & Bride name */}
          <div
            className="flex items-center justify-center gap-4 my-2 opacity-0 animate-fade-in-up"
            style={{
              animationDelay: "1.5s",
              animationFillMode: "forwards",
              marginLeft: "2rem",
            }}
          >
            <Typography
              variant="display"
              as="span"
              size="6xl"
              color="#FFFFFF"
              weight={500}
              italic
            >
              &amp;
            </Typography>
            <Typography
              variant="display"
              as="span"
              size="5xl"
              color="#FFFFFF"
              weight={500}
              className="text-right whitespace-nowrap"
            >
              {brideName}
            </Typography>
          </div>
        </h1>
      </div>
    </div>
  );
};
