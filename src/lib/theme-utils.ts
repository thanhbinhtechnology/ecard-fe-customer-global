import type { Theme } from '@/types/theme';

/**
 * Convert Theme object thành CSS custom properties.
 *
 * CHÚ Ý: Không set font ở đây.
 * Font được set 1 lần trong globals.css qua --theme-font-heading / --theme-font-primary
 * và link tới Next.js font variables (--font-playfair, --font-manrope).
 * Nếu set lại ở đây qua inline style, nested var() sẽ không resolve đúng.
 */
export function themeToCSS(theme: Theme): React.CSSProperties {
  return {
    '--theme-brand-primary': theme.colors.brand.primary,
    '--theme-brand-secondary': theme.colors.brand.secondary,
    '--theme-brand-accent': theme.colors.brand.accent,
    '--theme-brand-s10': theme.colors.brand.s10,
    '--theme-brand-s20': theme.colors.brand.s20,
    '--theme-brand-s30': theme.colors.brand.s30,
    '--theme-brand-s40': theme.colors.brand.s40,
    '--theme-brand-s50': theme.colors.brand.s50,
    '--theme-brand-s60': theme.colors.brand.s60,
    '--theme-brand-s70': theme.colors.brand.s70,
    '--theme-brand-s80': theme.colors.brand.s80,
    '--theme-brand-s90': theme.colors.brand.s90,
  } as React.CSSProperties;
}