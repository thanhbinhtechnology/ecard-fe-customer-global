"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { Typography } from "@/components/common/Typography";
import { FALLBACK_IMAGE } from "@/constants/template-assets.constant";
import { greatVibes } from "@/lib/fonts";

type Album003Props = {
  images: string[];
};

export const Album003: React.FC<Album003Props> = ({ images }) => {
  const safeImages = images && images.length > 0 ? images : Array(7).fill(FALLBACK_IMAGE);
  const [visibleSections, setVisibleSections] = useState(new Set<string>());
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  // Carousel cho ảnh thừa (từ ảnh thứ 8 trở đi)
  const carouselImages = safeImages.length > 7 ? safeImages.slice(7) : [];
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, slidesToScroll: 1 });
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", () => setSlideIndex(emblaApi.selectedScrollSnap()));
  }, [emblaApi]);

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
    return () => observers.forEach((observer) => observer.disconnect());
  }, []);

  const isVisible = (key: string) => visibleSections.has(key);

  // Ảnh phân bố:
  // [0] = ảnh lớn trên cùng
  // [1] = ảnh nhỏ trái trên (cạnh label)
  // [2] = ảnh dưới label
  // [3] = ảnh dọc phải trên
  // [4] = ảnh vuông phải dưới
  // [5],[6] = 2 ảnh hàng cuối
  const img = (i: number) => safeImages[i % safeImages.length] || FALLBACK_IMAGE;

  return (
    <div className="album-003 pb-8 px-4" style={{ backgroundColor: "var(--theme-brand-s10, rgba(131,4,13,0.05))" }}>
      <div className="max-w-4xl mx-auto">
        {/* Main hero image */}
        <div
          ref={(el) => { sectionRefs.current["hero"] = el; }}
          style={{
            opacity: isVisible("hero") ? 1 : 0,
            transform: isVisible("hero") ? "scale(1)" : "scale(0.95)",
            transition: "all 1s ease-out",
          }}
        >
          <Image
            src={img(0)}
            alt="Ảnh chính"
            className="w-full h-full object-cover"
            width={500}
            height={320}
            style={{ objectPosition: "center center" }}
          />
        </div>

        {/* Grid: 2 columns */}
        <div
          ref={(el) => { sectionRefs.current["grid"] = el; }}
          className="flex gap-2 mt-2"
          style={{
            opacity: isVisible("grid") ? 1 : 0,
            transform: isVisible("grid") ? "translateY(0)" : "translateY(20px)",
            transition: "all 1s ease-out 0.2s",
          }}
        >
          {/* Left column */}
          <div className="flex-[2] flex flex-col gap-2">
            {/* Top row: image + label */}
            <div className="flex w-full">
              <div className="w-[50%] aspect-square relative overflow-hidden">
                <Image
                  src={img(1)}
                  alt="Ảnh 2"
                  fill
                  sizes="150px"
                  className="object-cover"
                  style={{ objectPosition: "center center" }}
                />
              </div>
              <div
                className="w-[50%] aspect-square flex flex-col justify-center items-center gap-1 px-2"
                style={{ backgroundColor: "var(--theme-brand-primary, #83040d)" }}
              >
                <Typography
                  as="span"
                  font={greatVibes.style.fontFamily}
                  size="3xl"
                  color="rgba(255,255,255,0.8)"
                  lineHeight="1"
                >
                  The
                </Typography>
                <Typography
                  as="span"
                  font={greatVibes.style.fontFamily}
                  size="4xl"
                  color="#FFFFFF"
                  lineHeight="1.1"
                >
                  Album
                </Typography>
              </div>
            </div>
            {/* Bottom image */}
            <div className="w-full">
              <Image
                src={img(2)}
                alt="Ảnh 3"
                className="w-full h-full object-cover"
                width={500}
                height={320}
                style={{ objectPosition: "center center" }}
              />
            </div>
          </div>

          {/* Right column */}
          <div className="flex-1 flex flex-col gap-2">
            <div className="w-full flex-1 relative min-h-[180px]">
              <Image
                src={img(3)}
                alt="Ảnh 4"
                fill
                sizes="180px"
                className="object-cover"
                style={{ objectPosition: "center center" }}
              />
            </div>
            <div className="w-full aspect-square relative overflow-hidden">
              <Image
                src={img(4)}
                alt="Ảnh 5"
                fill
                sizes="150px"
                className="object-cover"
                style={{ objectPosition: "center center" }}
              />
            </div>
          </div>
        </div>

        {/* Bottom 2 images */}
        {safeImages.length > 5 && (
          <div
            ref={(el) => { sectionRefs.current["bottom"] = el; }}
            className="flex gap-2 mt-2"
            style={{
              opacity: isVisible("bottom") ? 1 : 0,
              transform: isVisible("bottom") ? "translateY(0)" : "translateY(20px)",
              transition: "all 1s ease-out 0.3s",
            }}
          >
            <div className="flex-1 relative aspect-[4/3] overflow-hidden">
              <Image
                src={img(5)}
                alt="Ảnh 6"
                fill
                sizes="200px"
                className="object-cover"
                style={{ objectPosition: "center center" }}
              />
            </div>
            {safeImages.length > 6 && (
              <div className="flex-1 relative aspect-[4/3] overflow-hidden">
                <Image
                  src={img(6)}
                  alt="Ảnh 7"
                  fill
                  sizes="200px"
                  className="object-cover"
                  style={{ objectPosition: "center center" }}
                />
              </div>
            )}
          </div>
        )}

        {/* Carousel cho ảnh thừa */}
        {carouselImages.length > 0 && (
          <div
            ref={(el) => { sectionRefs.current["carousel"] = el; }}
            className="mt-4"
            style={{
              opacity: isVisible("carousel") ? 1 : 0,
              transform: isVisible("carousel") ? "translateY(0)" : "translateY(30px)",
              transition: "all 1s ease-out",
            }}
          >
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {carouselImages.map((src, idx) => (
                  <div className="min-w-0 flex-[0_0_86%] px-2" key={idx}>
                    <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                      <Image
                        src={src}
                        alt={`Ảnh ${idx + 8}`}
                        fill
                        sizes="(max-width:768px) 80vw, 33vw"
                        className="object-cover"
                        style={{ objectPosition: "center center" }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="mt-3 flex justify-center gap-2">
              {carouselImages.map((_, i) => (
                <button
                  key={i}
                  aria-label={`Ảnh ${i + 8}`}
                  onClick={() => emblaApi && emblaApi.scrollTo(i)}
                  className="h-2.5 w-2.5 rounded-full transition-colors"
                  style={{
                    backgroundColor: i === slideIndex
                      ? "var(--theme-brand-primary, #83040d)"
                      : "var(--theme-brand-s20, rgba(131,4,13,0.2))",
                  }}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
