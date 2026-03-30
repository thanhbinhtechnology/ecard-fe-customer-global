# 🚀 Quick Start Guide

## ✅ Migration Complete!

Your project has been successfully converted from Vite + React to **Next.js 14 with App Router**.

## 📦 What's New?

### Project Structure
```
src/
├── app/              # Next.js App Router (all pages)
├── components/       # Reusable components
├── lib/             # Types, constants, utilities
└── styles/          # Global styles
```

### All Features Working
✅ Landing page with hero section  
✅ Authentication page (Login/Register)  
✅ Dashboard with stats and invitations  
✅ Template gallery with filters  
✅ Invitation editor with mobile preview  
✅ Preview page for guest view  
✅ Guest list management with RSVP tracking  
✅ Guestbook for managing messages  
✅ Pricing page with 3 tiers  

## 🎯 Next Steps

### 1. Start Development Server
```bash
npm run dev
```
Then open: http://localhost:3000

### 2. Test All Routes
- `/` - Landing page
- `/auth` - Login/Register
- `/dashboard` - Dashboard
- `/gallery` - Templates
- `/editor` - Editor
- `/preview` - Preview
- `/guestlist` - Guest List
- `/guestbook` - Guestbook
- `/pricing` - Pricing

### 3. Build for Production
```bash
npm run build
npm start
```

## 📝 Key Differences from Old Codebase

### Navigation
**Old:** `onNavigate('dashboard')`  
**New:** `<Link href="/dashboard">Dashboard</Link>`

### Images
**Old:** `<img src="..." />`  
**New:** `<Image src="..." width={} height={} />`

### Client Components
Add `'use client'` at top of files that use:
- `useState`
- `useEffect`
- Event handlers
- Browser APIs

## 🛠️ Available Commands

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server |
| `npm run build` | Build for production |
| `npm start` | Run production build |
| `npm run lint` | Run ESLint |
| `npm run type-check` | Check TypeScript |

## 📚 Documentation

- **Full Migration Guide:** See [MIGRATION.md](./MIGRATION.md)
- **Project README:** See [README.md](./README.md)
- **Next.js Docs:** https://nextjs.org/docs

## 🎨 Design System

All your custom colors, fonts, and styles have been preserved:
- Primary color: `#f3b4c5` (pink)
- Fonts: Manrope + Playfair Display
- Tailwind custom config maintained

## ⚠️ Important Notes

1. **Development server runs on port 3000** (not 5173)
2. **All images are optimized automatically** by Next.js
3. **Client components** marked with `'use client'` directive
4. **No more manual routing** - Next.js handles it automatically

## 🎉 You're Ready!

Run `npm run dev` and start building! 

For detailed migration info, see [MIGRATION.md](./MIGRATION.md)
