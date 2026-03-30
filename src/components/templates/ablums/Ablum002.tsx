"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import useEmblaCarousel from "embla-carousel-react";
import { Typography } from "@/components/common/Typography";
import { FALLBACK_IMAGE } from "@/constants/template-assets.constant";
import { parisienne } from "@/lib/fonts";

type Album002Props = {
  images: string[];
  groomName?: string;
  brideName?: string;
};

// ─── Film Strip (CSS thuần, animation cuộn) ──────────────────────

function FilmStrip({ images }: { images: string[] }) {
  // Nhân đôi ảnh để animation loop liền mạch
  const filmImages = Array.from({ length: 10 }, (_, i) => images[i % images.length] || FALLBACK_IMAGE);

  return (
    <div className="relative h-[100px] w-full overflow-x-hidden" style={{ backgroundColor: "#7a6d4f" }}>
      {/* Film perforations - top */}
      <div className="absolute top-0 left-0 right-0 h-[14px] z-10 flex items-center justify-around px-1">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={`t${i}`} className="w-[10px] h-[7px] rounded-[1px] bg-white" />
        ))}
      </div>

      {/* Film perforations - bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-[14px] z-10 flex items-center justify-around px-1">
        {Array.from({ length: 20 }).map((_, i) => (
          <div key={`b${i}`} className="w-[10px] h-[7px] rounded-[1px] bg-white" />
        ))}
      </div>

      {/* Scrolling photos */}
      <div className="absolute top-[14px] bottom-[14px] left-0 flex animate-film-scroll">
        {filmImages.map((src, i) => (
          <div key={i} className="relative flex-shrink-0 w-[90px] h-full mx-[3px]">
            <Image
              src={src}
              alt={`Film ${i + 1}`}
              fill
              sizes="90px"
              className="object-cover rounded-[2px]"
              style={{ objectPosition: "center center" }}
            />
          </div>
        ))}
      </div>

      {/* Film strip CSS animation */}
      <style jsx>{`
        @keyframes filmScroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-film-scroll {
          animation: filmScroll 20s linear infinite;
        }
      `}</style>
    </div>
  );
}

// ─── Banner (The Album of Love + 2 polaroid photos) ──────────────

function AlbumBanner({
  images,
  groomName,
  brideName,
}: {
  images: string[];
  groomName?: string;
  brideName?: string;
}) {
  const photo1 = images[0] || FALLBACK_IMAGE;
  const photo2 = images[1] || FALLBACK_IMAGE;

  return (
    <div
      className="relative w-full overflow-x-hidden"
      style={{
        height: "460px",
        backgroundColor: "var(--theme-brand-s10, rgba(146,131,98,0.1))",
      }}
    >
      {/* The */}
      <Typography
        as="div"
        font={parisienne.style.fontFamily}
        size="6xl"
        color="var(--theme-brand-primary, #928362)"
        italic
        weight={600}
        lineHeight="1.6"
        className="absolute"
        style={{ left: "20px", top: "10px" }}
      >
        The
      </Typography>

      {/* ALBUM */}
      <Typography
        as="div"
        size="3xl"
        color="var(--theme-brand-primary, #928362)"
        weight={300}
        lineHeight="1.6"
        className="absolute"
        style={{ left: "40px", top: "80px" }}
      >
        ALBUM
      </Typography>

      {/* OF */}
      <Typography
        as="div"
        size="3xl"
        color="var(--theme-brand-primary, #928362)"
        weight={300}
        lineHeight="1.6"
        className="absolute"
        style={{ left: "280px", top: "280px" }}
      >
        OF
      </Typography>

      {/* LOVE */}
      <Typography
        as="div"
        size="3xl"
        color="var(--theme-brand-primary, #928362)"
        weight={300}
        lineHeight="1.6"
        className="absolute"
        style={{ left: "282px", top: "314px" }}
      >
        LOVE
      </Typography>

      {/* Names */}
      {(groomName || brideName) && (
        <Typography
          as="div"
          font={parisienne.style.fontFamily}
          size="lg"
          color="var(--theme-brand-s70, #928362)"
          italic
          className="absolute"
          style={{ left: "240px", top: "360px" }}
        >
          {groomName} &amp; {brideName}
        </Typography>
      )}

      {/* Polaroid photo 1 */}
      <div className="absolute left-[30px] top-[180px] z-0 bg-white p-2 shadow-lg -rotate-[10deg] hover:rotate-0 transition-transform duration-500">
        <div className="relative w-[180px] h-[180px] overflow-hidden">
          <Image
            src={photo1}
            alt="Ảnh 1"
            fill
            sizes="180px"
            className="object-cover"
            style={{ objectPosition: "center center" }}
          />
        </div>
      </div>

      {/* Polaroid photo 2 */}
      <div className="absolute right-[10px] top-[20px] z-10 bg-white p-2 shadow-lg rotate-[12deg] hover:rotate-0 transition-transform duration-500 overflow-x-hidden">
        <div className="relative w-[180px] h-[180px] overflow-x-hidden">
          <Image
            src={photo2}
            alt="Ảnh 2"
            fill
            sizes="220px"
            className="object-cover"
            style={{ objectPosition: "center center" }}
          />
        </div>
      </div>
    </div>
  );
}

// ─── Carousel Slide ──────────────────────────────────────────────

function SlideCarousel({ images }: { images: string[] }) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, slidesToScroll: 1 });
  const [slideIndex, setSlideIndex] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", () => setSlideIndex(emblaApi.selectedScrollSnap()));
  }, [emblaApi]);

  useEffect(() => {
    if (lightboxIdx === null) return;
    const onKeyDown = (e: KeyboardEvent) => { if (e.key === "Escape") setLightboxIdx(null); };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIdx]);

  if (images.length === 0) return null;

  return (
    <section className="pt-3 pb-6" style={{ backgroundColor: "var(--theme-brand-s10, rgba(146,131,98,0.1))" }}>
      <div className="max-w-6xl mx-auto px-4">
        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {images.map((src, idx) => (
              <div className="min-w-0 flex-[0_0_86%] px-2" key={idx}>
                <div className="rounded-xl shadow-sm cursor-pointer" onClick={() => setLightboxIdx(idx)}>
                  <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                    <Image
                      src={src}
                      alt={`Ảnh ${idx + 1}`}
                      fill
                      sizes="(max-width:768px) 80vw, 33vw"
                      className="object-cover"
                      style={{ objectPosition: "center center" }}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots - ăn theo theme */}
        <div className="mt-4 flex justify-center gap-2">
          {images.map((_, i) => (
            <button
              key={i}
              aria-label={`Ảnh ${i + 1}`}
              onClick={() => emblaApi && emblaApi.scrollTo(i)}
              className="h-2.5 w-2.5 rounded-full transition-colors"
              style={{
                backgroundColor: i === slideIndex
                  ? "var(--theme-brand-primary, #928362)"
                  : "var(--theme-brand-s20, rgba(146,131,98,0.2))",
              }}
            />
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxIdx !== null && (
        <div
          className="fixed top-0 left-0 w-screen h-screen z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={() => setLightboxIdx(null)}
        >
          <button
            type="button"
            aria-label="Đóng ảnh"
            className="absolute top-4 right-4 z-[10000] w-10 h-10 rounded-full bg-white/90 text-gray-800 shadow hover:bg-white flex items-center justify-center"
            onClick={(e) => { e.stopPropagation(); setLightboxIdx(null); }}
          >
            <span className="material-symbols-outlined">close</span>
          </button>
          <div className="relative w-full max-w-3xl h-[80vh]">
            <Image
              src={images[lightboxIdx]}
              alt={`Ảnh ${lightboxIdx + 1}`}
              fill
              sizes="100vw"
              className="object-contain"
              style={{ objectPosition: "center center" }}
              priority
            />
          </div>
        </div>
      )}
    </section>
  );
}

// ─── Main Album002 ───────────────────────────────────────────────

export const Album002: React.FC<Album002Props> = ({
  images,
  groomName,
  brideName,
}) => {
  const safeImages = images && images.length > 0 ? images : [FALLBACK_IMAGE];

  const bannerImages = safeImages.slice(0, 2);
  const slideImages = safeImages.length > 2 ? safeImages.slice(2) : safeImages;

  return (
    <div className="album-002 relative w-full">
      <FilmStrip images={safeImages} />
      <AlbumBanner images={bannerImages} groomName={groomName} brideName={brideName} />
      <SlideCarousel images={slideImages} />
    </div>
  );
};
