"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { Typography } from "@/components/common/Typography";
import { FALLBACK_IMAGE } from "@/constants/template-assets.constant";
import { pinyonScript, playfair } from "@/lib/fonts";

type Album001Props = {
  images: string[];
};

export const Album001: React.FC<Album001Props> = ({ images }) => {
  const [syncedImages, setSyncedImages] = useState<string[]>(
    images && images.length > 0 ? images : [FALLBACK_IMAGE]
  );
  const [visibleSections, setVisibleSections] = useState(new Set<string>());
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    slidesToScroll: 1,
  });
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    setSyncedImages(images && images.length > 0 ? images : [FALLBACK_IMAGE]);
  }, [images]);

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

  if (!syncedImages.length) return null;

  return (
    <div
      className="album-001 text-white py-8 px-4"
      style={{ backgroundColor: "var(--theme-brand-primary, #928362)" }}
    >
      <div className="max-w-4xl mx-auto">
        {/* Title */}
        <Typography
          as="h2"
          font={pinyonScript.style.fontFamily}
          size="4xl"
          color="#FFFFFF"
          italic
          className="mb-4 text-center transition-all duration-1000 ease-out md:text-5xl"
          style={{
            opacity: isVisible("title") ? 1 : 0,
            transform: isVisible("title") ? "translateY(0)" : "translateY(-30px)",
          }}
        >
          <span ref={(el) => { sectionRefs.current["title"] = el; }}>
            Ký ức của chúng mình
          </span>
        </Typography>

        {/* Description */}
        <Typography
          as="p"
          font={playfair.style.fontFamily}
          size={12}
          color="rgba(255,255,255,0.85)"
          lineHeight="1.8"
          className="mb-6 transition-all duration-1000 ease-out"
          style={{
            textAlign: "justify",
            opacity: isVisible("description") ? 1 : 0,
            transform: isVisible("description") ? "translateY(0)" : "translateY(20px)",
          }}
        >
          <span ref={(el) => { sectionRefs.current["description"] = el; }}>
            Album này lưu giữ những khoảnh khắc đẹp nhất trong ngày trọng đại của
            chúng mình — tràn đầy yêu thương, hạnh phúc và những kỷ niệm không thể
            quên. Từ lời thề nguyện chân thành đến điệu nhảy đầu tiên, từng bức
            ảnh đều kể câu chuyện về hành trình tình yêu của hai đứa.
          </span>
        </Typography>

        {/* Main image grid */}
        <div
          ref={(el) => { sectionRefs.current["main-image"] = el; }}
          style={{
            opacity: isVisible("main-image") ? 1 : 0,
            transform: isVisible("main-image") ? "scale(1)" : "scale(0.95)",
            transition: "all 1s ease-out",
          }}
        >
          <div>
            <Image
              src={syncedImages[0]}
              alt="Ảnh chính"
              className="w-full h-full object-cover"
              width={500}
              height={320}
              style={{ objectPosition: "center center" }}
            />
          </div>
          <div className="flex gap-2 mt-2 max-h-[340px]">
            <div
              style={{
                opacity: isVisible("main-image") ? 1 : 0,
                transform: isVisible("main-image") ? "translateX(0)" : "translateX(-30px)",
                transition: "all 1s ease-out 0.2s",
              }}
            >
              <Image
                src={syncedImages[1] || FALLBACK_IMAGE}
                alt="Ảnh phụ 1"
                className="w-full h-full object-cover"
                width={500}
                height={320}
                style={{ objectPosition: "center center" }}
              />
            </div>
            <div
              style={{
                opacity: isVisible("main-image") ? 1 : 0,
                transform: isVisible("main-image") ? "translateX(0)" : "translateX(30px)",
                transition: "all 1s ease-out 0.2s",
              }}
            >
              <Image
                src={syncedImages[2] || FALLBACK_IMAGE}
                alt="Ảnh phụ 2"
                className="w-full h-full object-cover"
                width={500}
                height={320}
                style={{ objectPosition: "center center" }}
              />
            </div>
          </div>
        </div>

        {/* Slide carousel */}
        {syncedImages.length > 3 && (
          <div
            ref={(el) => { sectionRefs.current["carousel"] = el; }}
            className="mt-8"
            style={{
              opacity: isVisible("carousel") ? 1 : 0,
              transform: isVisible("carousel") ? "translateY(0)" : "translateY(40px)",
              transition: "all 1s ease-out",
            }}
          >
            <div className="overflow-hidden" ref={emblaRef}>
              <div className="flex">
                {syncedImages.slice(3).map((image, idx) => (
                  <div className="min-w-0 flex-[0_0_86%] px-2" key={`${image}-${idx}`}>
                    <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                      <Image
                        src={image}
                        alt={`Ảnh ${idx + 4}`}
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
            <div className="mt-4 flex justify-center gap-2">
              {syncedImages.slice(3).map((_, i) => (
                <button
                  key={i}
                  aria-label={`Ảnh ${i + 4}`}
                  onClick={() => emblaApi && emblaApi.scrollTo(i)}
                  className={`h-2.5 w-2.5 rounded-full transition-colors ${
                    i === slideIndex ? "bg-white" : "bg-white/30"
                  }`}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
