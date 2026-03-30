# Template Component Rules

Quy tắc bắt buộc khi viết template component (Banner, Album, Thanks, Form,...).

---

## 1. Text - Bắt buộc dùng `<Typography>`

```tsx
import { Typography } from "@/components/common/Typography";
```

### Tại sao?
- Font family quản lý tập trung qua CSS variables
- Responsive size tự động theo `--viewport-width`
- Nhất quán font, weight, tracking trên mọi template

### Cách dùng

```tsx
// Tên cô dâu / chú rể
<Typography variant="display" color="#FFFFFF" truncate>
  {groomName}
</Typography>

// Ngày cưới
<Typography variant="subtitle" size="lg" color="#FFFFFF">
  12.06.2025
</Typography>

// Body text trên nền sáng
<Typography variant="body" color="var(--theme-brand-primary)">
  Mô tả nội dung...
</Typography>

// Label uppercase
<Typography variant="label" uppercase color="var(--theme-brand-s60)">
  We're getting married
</Typography>

// Custom font đặc biệt (xem phần Font bên dưới)
<Typography variant="display" font={fonts.greatVibes.style.fontFamily}>
  {groomName}
</Typography>
```

### Size presets (responsive theo viewport)

| Preset | Range | Dùng cho |
|--------|-------|----------|
| `xs` | 10-12px | Caption rất nhỏ |
| `sm` | 12-14px | Caption, footnote |
| `base` | 14-16px | Body text |
| `md` | 16-20px | Body lớn |
| `lg` | 20-24px | Subtitle, ngày cưới |
| `xl` | 24-32px | Heading nhỏ |
| `2xl` | 28-40px | Heading |
| `3xl` | 32-48px | Heading lớn |
| `4xl` | 40-56px | Tên (display) |
| `5xl` | 48-64px | Display khổng lồ |

### KHÔNG ĐƯỢC

```tsx
// SAI - inline font, size thủ công
<h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "48px" }}>

// SAI - import font riêng lẻ trong component
import { Dancing_Script } from "next/font/google";

// ĐÚNG - dùng Typography + font registry
import { Typography } from "@/components/common/Typography";
import { fonts } from "@/lib/fonts";
```

---

## 2. Font - Bắt buộc dùng font registry `@/lib/fonts`

```tsx
import { fonts } from "@/lib/fonts";
// hoặc import trực tiếp
import { dancingScript, greatVibes } from "@/lib/fonts";
```

### Tại sao?
- Next.js tự download + self-host font → không phụ thuộc CDN, load nhanh
- Khai báo 1 lần, dùng nhiều nơi, không duplicate

### Fonts có sẵn

**Heading / Serif** (tiêu đề, tên):
| Key | Font | Phong cách |
|-----|------|------------|
| `playfair` | Playfair Display | Sang trọng, cổ điển |
| `cormorant` | Cormorant Garamond | Thanh lịch, mảnh |
| `libreBaskerville` | Libre Baskerville | Trang trọng |
| `merriweather` | Merriweather | Dễ đọc, ấm |

**Script / Handwriting** (viết tay, lịch sự - phù hợp thiệp cưới):
| Key | Font | Phong cách |
|-----|------|------------|
| `dancingScript` | Dancing Script | Viết tay vui, mềm |
| `greatVibes` | Great Vibes | Viết tay sang trọng |
| `alexBrush` | Alex Brush | Brush nhẹ nhàng |
| `allura` | Allura | Script thanh thoát |
| `parisienne` | Parisienne | Pháp, lãng mạn |
| `pinyonScript` | Pinyon Script | Script cổ điển |
| `sacramento` | Sacramento | Script tự nhiên |
| `tangerine` | Tangerine | Script mảnh, cao |
| `amaticSC` | Amatic SC | Viết tay playful |

**Sans-serif** (body text, mô tả):
| Key | Font | Phong cách |
|-----|------|------------|
| `manrope` | Manrope | UI font chính |
| `openSans` | Open Sans | Trung tính, dễ đọc |
| `roboto` | Roboto | Hiện đại |
| `trirong` | Trirong | Thai-Latin |
| `balooBhai2` | Baloo Bhai 2 | Tròn, thân thiện |

### Cách dùng

```tsx
// Cách 1: className (khuyến khích)
<h1 className={fonts.greatVibes.className}>Tên</h1>

// Cách 2: inline style
<div style={{ fontFamily: fonts.dancingScript.style.fontFamily }}>

// Cách 3: với Typography component
<Typography variant="display" font={fonts.allura.style.fontFamily}>
  {groomName}
</Typography>
```

### Mặc định (không cần import font)
- `font="heading"` → Playfair Display (đã load sẵn qua layout.tsx)
- `font="primary"` → Manrope (đã load sẵn qua layout.tsx)

---

## 3. Image - Bắt buộc dùng `next/image`

```tsx
import Image from "next/image";
import { FALLBACK_BACKGROUND } from "@/constants/template-assets.constant";
```

### Quy tắc

- **Luôn dùng** `next/image`
- **Bắt buộc** `style={{ objectPosition: "center 50%" }}` hoặc giá trị phù hợp
- **Bắt buộc** `sizes` prop
- **Bắt buộc** `onError` handler để fallback
- **Fallback ảnh** dùng constant chung, KHÔNG khai báo lại trong component

```tsx
// Ảnh nền full-bleed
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
```

---

## 4. Animation - Ưu tiên Tailwind + CSS classes có sẵn

Dùng animation đã khai báo trong `globals.css`:

| Class | Hiệu ứng |
|-------|-----------|
| `animate-fade-in-up` | Fade in + slide up |
| `animate-pulse` | Pulse nhẹ |
| `animate-bounce-smooth` | Bounce mượt |
| `animate-heartBeat` | Heart beat |
| `animate-spin-slow` | Xoay chậm |
| `reveal` + `is-visible` | Scroll reveal |

Dùng inline style cho delay:
```tsx
style={{ animationDelay: "0.5s", animationFillMode: "forwards" }}
```

KHÔNG tự viết `@keyframes` mới nếu đã có animation tương tự.

---

## 5. Quy tắc chung

### className định danh
Mỗi component bắt buộc có className ở root element:
```
banner-001, banner-002, album-001, thanks-001, ...
```

### Màu chữ
- **Có background tối (ảnh, gradient):** `color="#FFFFFF"` cố định
- **Không có background:** `color="var(--theme-brand-primary)"` hoặc shade `var(--theme-brand-s60)`

### Fallback assets
```tsx
import { FALLBACK_BACKGROUND, FALLBACK_IMAGE } from "@/constants/template-assets.constant";
```
