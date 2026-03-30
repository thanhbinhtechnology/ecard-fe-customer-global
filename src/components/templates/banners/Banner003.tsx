"use client";

import Image from "next/image";
import React, { useEffect, useMemo, useState } from "react";
import { Typography } from "@/components/common/Typography";
import { FALLBACK_BACKGROUND } from "@/constants/template-assets.constant";
import { allura } from "@/lib/fonts";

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

export const Banner003: React.FC<TemplateProps> = ({
  imageUrl,
  groomName = "Chú rể",
  brideName = "Cô dâu",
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
    <div className="banner-003 relative w-full overflow-hidden h-90vh">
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
      <div className="z-10 absolute bottom-8 left-1/2 -translate-x-1/2 text-white text-center md:bottom-4">
        <div style={{ width: "300px" }}>
          <div style={{ marginBottom: "40px" }}>
            {/* Groom name */}
            <Typography
              as="div"
              font={allura.style.fontFamily}
              color="#FFFFFF"
              size={64}
              lineHeight="1.2"
              className="opacity-0 animate-fade-in-up"
              style={{
                animationDelay: "0.5s",
                animationFillMode: "forwards",
                marginLeft: "-4rem",
                marginBottom: "-1rem",
              }}
            >
              {groomName}
            </Typography>

            {/* & */}
            <Typography
              as="div"
              font={allura.style.fontFamily}
              color="#FFFFFF"
              size={64}
              italic
              className="opacity-0 animate-fade-in-up"
              style={{
                animationDelay: "1.5s",
                animationFillMode: "forwards",
                marginBottom: "0.5rem",
              }}
            >
              &amp;
            </Typography>

            {/* Bride name */}
            <Typography
              as="div"
              font={allura.style.fontFamily}
              color="#FFFFFF"
              size={64}
              lineHeight="1.2"
              className="whitespace-nowrap"
              style={{
                animationDelay: "2s",
                animationFillMode: "forwards",
                marginLeft: "3rem",
              }}
            >
              {brideName}
            </Typography>
          </div>

          {/* Date */}
          {weddingDate && (
            <Typography
              as="div"
              font={allura.style.fontFamily}
              color="#FFFFFF"
              size={20}
              lineHeight="1.2"
            >
              {formatWeddingDate(weddingDate)}
            </Typography>
          )}
        </div>
      </div>
    </div>
  );
};
