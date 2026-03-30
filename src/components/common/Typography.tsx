"use client";

import React from "react";

/**
 * ─── Size presets ─────────────────────────────────────────────────
 *
 * Khớp 1:1 với Tailwind text-* (giá trị cố định px).
 * Nếu cần responsive theo viewport, dùng className:
 *   - text-vw-xs … text-vw-5xl  (globals.css, scale theo --viewport-width)
 *
 * Hoặc truyền size={number} để set px cố định.
 * Hoặc size="clamp(...)" để custom responsive.
 */

const SIZE_PRESETS = {
  xs:   "0.75rem",   // 12px  — Tailwind text-xs
  sm:   "0.875rem",  // 14px  — Tailwind text-sm
  base: "1rem",      // 16px  — Tailwind text-base
  lg:   "1.125rem",  // 18px  — Tailwind text-lg
  xl:   "1.25rem",   // 20px  — Tailwind text-xl
  "2xl":"1.5rem",    // 24px  — Tailwind text-2xl
  "3xl":"1.875rem",  // 30px  — Tailwind text-3xl
  "4xl":"2.25rem",   // 36px  — Tailwind text-4xl
  "5xl":"3rem",      // 48px  — Tailwind text-5xl
  "6xl":"3.75rem",   // 60px  — Tailwind text-6xl
  "7xl":"4.5rem",    // 72px  — Tailwind text-7xl
} as const;

type SizePreset = keyof typeof SIZE_PRESETS;

// ─── Variant presets ──────────────────────────────────────────────

type VariantConfig = {
  tag: keyof React.JSX.IntrinsicElements;
  font: "heading" | "primary";
  size: SizePreset;
  weight: number;
  tracking: string;
  lineHeight: string;
};

const VARIANTS: Record<string, VariantConfig> = {
  display:  { tag: "h1",   font: "heading", size: "5xl", weight: 300, tracking: "0.04em", lineHeight: "1.05" },
  h1:       { tag: "h1",   font: "heading", size: "3xl", weight: 400, tracking: "0.02em", lineHeight: "1.15" },
  h2:       { tag: "h2",   font: "heading", size: "2xl", weight: 400, tracking: "0.02em", lineHeight: "1.2"  },
  h3:       { tag: "h3",   font: "heading", size: "xl",  weight: 500, tracking: "0.01em", lineHeight: "1.25" },
  subtitle: { tag: "p",    font: "heading", size: "lg",  weight: 300, tracking: "0.05em", lineHeight: "1.4"  },
  body:     { tag: "p",    font: "primary", size: "base",weight: 400, tracking: "0.01em", lineHeight: "1.6"  },
  caption:  { tag: "span", font: "primary", size: "sm",  weight: 400, tracking: "0.02em", lineHeight: "1.4"  },
  label:    { tag: "span", font: "primary", size: "xs",  weight: 500, tracking: "0.2em",  lineHeight: "1.4"  },
};

type Variant = keyof typeof VARIANTS;

const FONT_MAP = {
  heading: "var(--font-playfair, 'Playfair Display', serif)",
  primary: "var(--font-manrope, 'Manrope', sans-serif)",
};

// ─── Props ────────────────────────────────────────────────────────

type TypographyProps = {
  variant?: Variant;
  as?: keyof React.JSX.IntrinsicElements;
  /**
   * Font size:
   * - Preset (= Tailwind): "xs" | "sm" | "base" | "lg" | "xl" | "2xl" … "7xl"
   * - Fixed px: 24
   * - Custom CSS: "clamp(20px, 5vw, 32px)"
   *
   * Responsive theo viewport: dùng className="text-vw-5xl" thay vì prop size.
   */
  size?: SizePreset | number | (string & {});
  color?: string;
  weight?: number;
  font?: "heading" | "primary" | (string & {});
  tracking?: string;
  lineHeight?: string;
  italic?: boolean;
  uppercase?: boolean;
  truncate?: boolean;
  maxLines?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  title?: string;
};

function resolveSize(size: TypographyProps["size"]): string {
  if (size == null) return "";
  if (typeof size === "number") return `${size}px`;
  if (size in SIZE_PRESETS) return SIZE_PRESETS[size as SizePreset];
  return size;
}

export function Typography({
  variant = "body",
  as,
  size,
  color,
  weight,
  font,
  tracking,
  lineHeight,
  italic,
  uppercase,
  truncate,
  maxLines,
  className,
  style,
  children,
  title,
}: TypographyProps) {
  const config = VARIANTS[variant] || VARIANTS.body;
  const Tag = (as || config.tag) as any;

  const resolvedFont = font
    ? (FONT_MAP[font as keyof typeof FONT_MAP] || font)
    : FONT_MAP[config.font];

  const resolvedSize = size != null
    ? resolveSize(size)
    : SIZE_PRESETS[config.size];

  let truncateClass = "";
  if (truncate) {
    truncateClass = "overflow-hidden text-ellipsis whitespace-nowrap";
  } else if (maxLines) {
    truncateClass = `overflow-hidden line-clamp-${maxLines}`;
  }

  const composedStyle: React.CSSProperties = {
    fontFamily: resolvedFont,
    fontSize: resolvedSize,
    fontWeight: weight ?? config.weight,
    letterSpacing: tracking ?? config.tracking,
    lineHeight: lineHeight ?? config.lineHeight,
    fontStyle: italic ? "italic" : undefined,
    textTransform: uppercase ? "uppercase" : undefined,
    color,
    ...style,
  };

  return (
    <Tag
      className={`${truncateClass} ${className || ""}`.trim() || undefined}
      style={composedStyle}
      title={title}
    >
      {children}
    </Tag>
  );
}
