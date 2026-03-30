"use client";

import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";
import { Typography } from "@/components/common/Typography";
import { FALLBACK_BACKGROUND } from "@/constants/template-assets.constant";
import { pinyonScript, playfair, allura } from "@/lib/fonts";

type TemplateProps = {
  imageUrl?: string;
  groomName?: string;
  brideName?: string;
  weddingDate?: string;
};

export const Banner004: React.FC<TemplateProps> = ({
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
    <div className="banner-004 relative w-full overflow-hidden h-90vh">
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
          background: "linear-gradient(to top, rgba(0, 0, 0, 0.6), transparent)",
        }}
      />

      {/* Content */}
      <div className="z-10 absolute bottom-8 w-full text-white text-center md:bottom-12 px-4">
        <h1 className="font-light tracking-wider leading-tight relative">
          {/* Big & watermark */}
          <div
            className="absolute top-[90%] left-1/2 -translate-x-1/2 -translate-y-1/2 opacity-20 pointer-events-none"
            style={{ zIndex: -1 }}
          >
            <Typography
              as="span"
              font={allura.style.fontFamily}
              size={144}
              color="#FFFFFF"
              lineHeight="1"
            >
              &amp;
            </Typography>
          </div>

          {/* We get married! */}
          <Typography
            as="div"
            font={pinyonScript.style.fontFamily}
            size="5xl"
            color="#FFFFFF"
            lineHeight="1.6"
            className="mb-4 opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.3s", animationFillMode: "forwards" }}
          >
            We get married!
          </Typography>

          {/* Bride name */}
          <Typography
            as="div"
            font={playfair.style.fontFamily}
            size="xl"
            color="#FFFFFF"
            uppercase
            className="mb-3 opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.6s", animationFillMode: "forwards" }}
          >
            {brideName}
          </Typography>

          {/* Groom name */}
          <Typography
            as="div"
            font={playfair.style.fontFamily}
            size="xl"
            color="#FFFFFF"
            uppercase
            className="opacity-0 animate-fade-in-up"
            style={{ animationDelay: "0.9s", animationFillMode: "forwards" }}
          >
            {groomName}
          </Typography>
        </h1>
      </div>
    </div>
  );
};
