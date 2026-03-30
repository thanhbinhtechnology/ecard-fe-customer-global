"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Typography } from "@/components/common/Typography";
import { greatVibes, playfair } from "@/lib/fonts";

type Thanks001Props = {
  imageUrl?: string;
  message?: string;
  thankYouText?: string;
  overlayOpacity?: number;
};

export const Thanks001: React.FC<Thanks001Props> = ({
  imageUrl,
  message = "Cảm ơn bạn đã dành tình cảm cho chúng mình! Sự hiện diện của bạn chính là món quà ý nghĩa nhất, và chúng mình vô cùng trân quý khi được cùng bạn chia sẻ niềm hạnh phúc trong ngày trọng đại này.",
  thankYouText = "Thank you!",
  overlayOpacity = 50,
}) => {
  const [visibleSections, setVisibleSections] = useState(new Set<string>());
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const [imgError, setImgError] = useState(false);

  const hasImage = !!imageUrl && !imgError;
  const hasMessage = !!message?.trim();

  useEffect(() => {
    setImgError(false);
  }, [imageUrl]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];
    Object.entries(sectionRefs.current).forEach(([key, element]) => {
      if (!element) return;
      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(key));
          }
        },
        { threshold: 0.1, rootMargin: "50px" }
      );
      observer.observe(element);
      observers.push(observer);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const isVisible = (key: string) => visibleSections.has(key);

  const opacity = Math.max(0, Math.min(100, overlayOpacity)) / 100;

  return (
    <footer
      className="thanks-001 relative text-white py-16 px-4 overflow-hidden"
      style={{
        backgroundColor: hasImage ? undefined : "var(--theme-brand-primary, #83040d)",
      }}
    >
      {/* Background image */}
      {hasImage && (
        <>
          <div className="absolute inset-0">
            <Image
              src={imageUrl!}
              alt="Ảnh nền cảm ơn"
              fill
              sizes="100vw"
              className="object-cover"
              style={{ objectPosition: "center 25%" }}
              onError={() => setImgError(true)}
            />
          </div>
          <div
            className="absolute inset-0"
            style={{ backgroundColor: `rgba(0, 0, 0, ${opacity})` }}
          />
        </>
      )}

      {/* Content */}
      <div className="max-w-4xl mx-auto text-center relative z-10">
        {hasMessage && (
          <Typography
            as="p"
            font={playfair.style.fontFamily}
            size="sm"
            color="#FFFFFF"
            lineHeight="1.7"
            className="mb-4 transition-all duration-1000 ease-out"
            style={{
              opacity: isVisible("message") ? 1 : 0,
              transform: isVisible("message") ? "translateY(0)" : "translateY(30px)",
            }}
          >
            <span ref={(el) => { sectionRefs.current["message"] = el; }}>
              {message}
            </span>
          </Typography>
        )}

        <Typography
          as="p"
          font={greatVibes.style.fontFamily}
          size={hasMessage ? "2xl" : "5xl"}
          color="#FFFFFF"
          italic
          weight={600}
          className="transition-all duration-1000 ease-out"
          style={{
            opacity: isVisible("thankyou") ? 1 : 0,
            transform: isVisible("thankyou") ? "scale(1)" : "scale(0.8)",
            transitionDelay: "0.3s",
          }}
        >
          <span ref={(el) => { sectionRefs.current["thankyou"] = el; }}>
            {thankYouText}
          </span>
        </Typography>
      </div>
    </footer>
  );
};
