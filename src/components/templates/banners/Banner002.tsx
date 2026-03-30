"use client";

import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";
import { Typography } from "@/components/common/Typography";
import { FALLBACK_BACKGROUND } from "@/constants/template-assets.constant";
import { dancingScript, playfair } from "@/lib/fonts";

type TemplateProps = {
  imageUrl?: string;
  groomName?: string;
  brideName?: string;
  weddingDate?: string;
};

const formatWeddingDate = (dateString: string | undefined) => {
  if (!dateString) return "";
  if (dateString.includes("-")) {
    const [year, month, day] = dateString.split("-");
    return `${day}.${month}.${year}`;
  }
  if (dateString.includes("/")) {
    return dateString.replace(/\//g, ".");
  }
  return dateString;
};

export const Banner002: React.FC<TemplateProps> = ({
  imageUrl,
  groomName,
  brideName,
  weddingDate,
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
    <div className="banner-002 relative w-full overflow-hidden h-90vh">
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

      {/* Gradient Overlay - Bottom */}
      <div
        className="absolute inset-x-0 bottom-0 h-1/2"
        style={{
          background: "linear-gradient(to top, rgba(0, 0, 0, 0.8), transparent)",
        }}
      />

      {/* We're getting married - Top */}
      <div className="absolute top-8 md:top-9 left-0 right-0 z-10 text-white text-center">
        <Typography
          as="h2"
          size="4xl"
          color="#FFFFFF"
          weight={400}
          font={dancingScript.style.fontFamily}
          className="opacity-0 animate-fade-in-up md:text-5xl"
          style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
        >
          We&apos;re getting married!
        </Typography>
      </div>

      {/* Names and Date - Bottom */}
      <div className="absolute bottom-8 left-0 right-0 z-10 text-white text-center">
        {/* Names */}
        <Typography
          as="h1"
          color="#FFFFFF"
          weight={400}
          font={playfair.style.fontFamily}
          size={21}
          lineHeight="1.4"
          tracking="0.5px"
          className="opacity-0 animate-fade-in-up mb-2"
          style={{ animationDelay: "1s", animationFillMode: "forwards" }}
        >
          {groomName?.toUpperCase()} &amp; {brideName?.toUpperCase()}
        </Typography>

        {/* Date */}
        {weddingDate && (
          <Typography
            as="p"
            color="#FFFFFF"
            weight={400}
            font={playfair.style.fontFamily}
            size={19}
            lineHeight="1.4"
            className="opacity-0 animate-fade-in-up"
            style={{ animationDelay: "1.5s", animationFillMode: "forwards" }}
          >
            {formatWeddingDate(weddingDate)}
          </Typography>
        )}
      </div>
    </div>
  );
};
