"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import type { Swiper as SwiperType } from "swiper";
import { Typography } from "@/components/common/Typography";
import { FALLBACK_IMAGE } from "@/constants/template-assets.constant";
import { allura, playfair } from "@/lib/fonts";

import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import "swiper/css/thumbs";

type Album004Props = {
  images: string[];
};

export const Album004: React.FC<Album004Props> = ({ images }) => {
  const safeImages = images && images.length > 0 ? images : Array(5).fill(FALLBACK_IMAGE);
  const [visibleSections, setVisibleSections] = useState(new Set<string>());
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});
  const [thumbsSwiper, setThumbsSwiper] = useState<SwiperType | null>(null);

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

  // Ảnh 0: hero background lớn
  // Ảnh 1-4: 4 ảnh nhỏ dọc bên phải
  // Tất cả: swiper slider bên dưới
  const heroImage = safeImages[0] || FALLBACK_IMAGE;
  const sideImages = safeImages.slice(1, 5);

  return (
    <div className="album-004 text-white py-8">
      {/* Hero section: ảnh lớn + 4 ảnh nhỏ bên phải + text "Beautiful chapter" */}
      <div
        ref={(el) => { sectionRefs.current["hero"] = el; }}
        className="relative w-full overflow-hidden mb-5"
        style={{
          height: "600px",
          opacity: isVisible("hero") ? 1 : 0,
          transform: isVisible("hero") ? "translateY(0)" : "translateY(-20px)",
          transition: "all 1s ease-out",
        }}
      >
        {/* Background image */}
        <Image
          src={heroImage}
          alt="Ảnh chính"
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "center center" }}
        />

        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/20" />

        {/* 4 side images - right column */}
        {sideImages.length > 0 && (
          <div
            ref={(el) => { sectionRefs.current["side"] = el; }}
            className="absolute top-0 right-[25px] h-full flex flex-col gap-2.5 py-2"
            style={{
              opacity: isVisible("side") ? 1 : 0,
              transform: isVisible("side") ? "translateX(0)" : "translateX(20px)",
              transition: "all 1s ease-out 0.3s",
            }}
          >
            {sideImages.map((src, i) => (
              <div key={i} className="relative w-[110px] flex-1 overflow-hidden rounded-sm shadow-md">
                <Image
                  src={src}
                  alt={`Ảnh ${i + 2}`}
                  fill
                  sizes="110px"
                  className="object-cover"
                  style={{ objectPosition: "center center" }}
                />
              </div>
            ))}
          </div>
        )}

        {/* "Beautiful chapter" text */}
        <div className="absolute bottom-5 left-7" style={{ transform: "rotate(-10deg)" }}>
          <Typography
            as="div"
            font={allura.style.fontFamily}
            size="6xl"
            color="#FFFFFF"
            weight={400}
            style={{ textShadow: "2px 2px 6px rgba(0,0,0,0.5)" }}
          >
            Beautiful
          </Typography>
          <Typography
            as="div"
            font={allura.style.fontFamily}
            size="6xl"
            color="#FFFFFF"
            weight={400}
            style={{ textShadow: "2px 2px 6px rgba(0,0,0,0.5)", marginTop: "-10px" }}
          >
            chapter
          </Typography>
        </div>
      </div>

      {/* Description */}
      <Typography
        as="p"
        font={playfair.style.fontFamily}
        size="sm"
        color="var(--theme-brand-primary, #866937)"
        lineHeight="1.7"
        className="px-4 py-4 text-center transition-all duration-1000 ease-out"
        style={{
          opacity: isVisible("intro") ? 1 : 0,
          transform: isVisible("intro") ? "translateY(0)" : "translateY(-20px)",
        }}
      >
        <span ref={(el) => { sectionRefs.current["intro"] = el; }}>
          Từng tấm ảnh là một lát cắt thời gian đầy cảm xúc – tất cả hòa quyện
          tạo nên bản giao hưởng ngọt ngào của tình yêu, niềm vui và những kỷ niệm
          mà chúng ta sẽ mãi nâng niu suốt cuộc đời.
        </span>
      </Typography>

      {/* Swiper slider with thumbs */}
      <div
        ref={(el) => { sectionRefs.current["slider"] = el; }}
        style={{
          opacity: isVisible("slider") ? 1 : 0,
          transform: isVisible("slider") ? "translateY(0)" : "translateY(20px)",
          transition: "all 1s ease-out",
        }}
      >
        {/* Main slider */}
        <Swiper
          style={{
            "--swiper-navigation-color": "#fff",
            "--swiper-pagination-color": "#fff",
            "--swiper-navigation-size": "25px",
          } as React.CSSProperties}
          spaceBetween={10}
          navigation
          loop
          thumbs={{ swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null }}
          modules={[FreeMode, Navigation, Thumbs]}
          className="mySwiper2"
        >
          {safeImages.map((src, i) => (
            <SwiperSlide key={i}>
              <div className="relative w-full" style={{ height: "600px" }}>
                <Image
                  src={src}
                  alt={`Slide ${i + 1}`}
                  fill
                  sizes="100vw"
                  className="object-cover"
                  style={{ objectPosition: "center center" }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Thumbs slider */}
        <Swiper
          onSwiper={setThumbsSwiper}
          spaceBetween={8}
          slidesPerView={5}
          modules={[FreeMode, Thumbs]}
          freeMode
          watchSlidesProgress
          className="mySwiper mt-2"
        >
          {safeImages.map((src, i) => (
            <SwiperSlide key={i}>
              <div className="relative w-[80px] h-[80px] cursor-pointer overflow-hidden">
                <Image
                  src={src}
                  alt={`Thumb ${i + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                  style={{ objectPosition: "center center" }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </div>
  );
};
