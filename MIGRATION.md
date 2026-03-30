# 🔄 Migration Guide: Vite React → Next.js 14

## ✅ What Has Been Done

### 1. **Configuration Files Updated**
- ✅ Created `next.config.mjs` with image optimization for external domains
- ✅ Updated `package.json` with Next.js dependencies and scripts
- ✅ Converted `tsconfig.json` to Next.js standards
- ✅ Created `tailwind.config.ts` with custom design system
- ✅ Added `postcss.config.mjs` for Tailwind processing
- ✅ Created `.eslintrc.json` for Next.js linting

### 2. **Project Structure Reorganized**
```
Old Structure → New Structure
─────────────────────────────
/components/      →  /src/components/layout/
/views/           →  /src/app/[route]/page.tsx
types.ts          →  /src/lib/types.ts
constants.tsx     →  /src/lib/constants.ts
App.tsx           →  /src/app/layout.tsx + page.tsx
index.tsx         →  [removed - Next.js handles entry]
index.html        →  [removed - Next.js handles HTML]
vite.config.ts    →  [removed - replaced with next.config.mjs]
```

### 3. **App Router Implementation**
All views converted to Next.js App Router pages:

| Old View | New Route | Type |
|----------|-----------|------|
| `Landing.tsx` | `/` | Server Component |
| `Auth.tsx` | `/auth` | Client Component |
| `Dashboard.tsx` | `/dashboard` | Server Component |
| `TemplateGallery.tsx` | `/gallery` | Client Component |
| `Editor.tsx` | `/editor` | Client Component |
| `Preview.tsx` | `/preview` | Server Component |
| `Guestbook.tsx` | `/guestbook` | Server Component |
| `GuestList.tsx` | `/guestlist` | Server Component |
| `Pricing.tsx` | `/pricing` | Server Component |

### 4. **Key Changes**

#### Navigation
**Before (Vite/React):**
```tsx
const [view, setView] = useState<AppView>('landing');
<button onClick={() => onNavigate('auth')}>Login</button>
```

**After (Next.js):**
```tsx
import Link from 'next/link';
<Link href="/auth">Login</Link>
```

#### Images
**Before:**
```tsx
<img src="..." alt="..." />
```

**After:**
```tsx
import Image from 'next/image';
<Image src="..." alt="..." width={800} height={600} />
```

#### Client Components
Components with interactivity need `'use client'` directive:
```tsx
'use client';  // Add this at top of file

import { useState } from 'react';
// ... rest of component
```

### 5. **Font Loading**
**Before (CDN in HTML):**
```html
<link href="https://fonts.googleapis.com/css2?family=Manrope..." />
```

**After (Next.js Font Optimization):**
```tsx
import { Manrope, Playfair_Display } from 'next/font/google';

const manrope = Manrope({ subsets: ['latin'], variable: '--font-manrope' });
```

### 6. **Utilities Added**
- `cn()` - Merge Tailwind classes intelligently
- `formatNumber()` - Format numbers with commas
- `getInitials()` - Extract initials from names

## 🚀 Getting Started

### Install Dependencies
```bash
npm install
```

### Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000)

### Build for Production
```bash
npm run build
npm start
```

## 📝 Important Notes

### 1. **Server vs Client Components**
- **Server Components** (default): Better performance, can't use hooks
- **Client Components**: Need `'use client'`, can use useState, useEffect, etc.

Files that need `'use client'`:
- `/src/app/auth/page.tsx` (uses useState)
- `/src/app/gallery/page.tsx` (uses useState)
- `/src/app/editor/page.tsx` (uses useState)
- `/src/components/layout/Sidebar.tsx` (uses usePathname)

### 2. **Image Optimization**
All images from external sources must be configured in `next.config.mjs`:
```js
images: {
  remotePatterns: [
    { protocol: 'https', hostname: 'images.unsplash.com' },
    { protocol: 'https', hostname: 'lh3.googleusercontent.com' },
  ],
}
```

### 3. **Routing**
- No more `useState` for routing
- Use `<Link>` for navigation
- Use `useRouter()` for programmatic navigation
- Use `usePathname()` to get current route

### 4. **Styling**
- Tailwind classes work the same
- Global styles in `/src/styles/globals.css`
- CSS variables automatically available

## 🎯 Next Steps

### Recommended Enhancements

1. **Add API Routes**
   ```
   /src/app/api/
   ├── invitations/route.ts
   ├── guests/route.ts
   └── rsvp/route.ts
   ```

2. **Add Database Integration**
   - Prisma + PostgreSQL
   - Supabase
   - MongoDB

3. **Add Authentication**
   - NextAuth.js
   - Clerk
   - Supabase Auth

4. **Add State Management**
   - Zustand (recommended)
   - Redux Toolkit
   - Jotai

5. **Add Form Validation**
   - React Hook Form + Zod
   - Formik

6. **Add Testing**
   ```bash
   npm install -D jest @testing-library/react @testing-library/jest-dom
   ```

7. **Environment Variables**
   Create `.env.local`:
   ```env
   NEXT_PUBLIC_API_URL=
   DATABASE_URL=
   NEXTAUTH_SECRET=
   ```

## 🐛 Troubleshooting

### Port Already in Use
```bash
# Kill process on port 3000
npx kill-port 3000
```

### Module Not Found
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json .next
npm install
```

### TypeScript Errors
```bash
# Regenerate types
npm run build
```

### Image Loading Issues
Check `next.config.mjs` has correct domains configured.

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)
- [TailwindCSS Docs](https://tailwindcss.com/docs)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## ✨ Benefits of Migration

1. ⚡ **Better Performance** - Server Components, automatic code splitting
2. 🔍 **SEO Optimized** - Server-side rendering by default
3. 🖼️ **Image Optimization** - Automatic WebP conversion, lazy loading
4. 📦 **Smaller Bundles** - Better tree-shaking, route-based splitting
5. 🚀 **Faster Page Loads** - Prefetching, optimistic UI updates
6. 🎯 **Type Safety** - Better TypeScript integration
7. 📱 **Better Mobile** - Improved Core Web Vitals scores

---

**Migration completed successfully! 🎉**

Your project is now running on Next.js 14 with modern best practices.

## generate api
npm run generate:api