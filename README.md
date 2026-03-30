# 💍 Thiệp Thanh Bình — Nền tảng thiệp cưới B2B

Nền tảng thiệp cưới số xây dựng với **Next.js 14**, gồm trình chỉnh sửa kéo thả, theo dõi RSVP, sổ lưu bút và kho mẫu thiệp.

## 🚀 Tech Stack

- **Framework**: Next.js 14+ (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS + Custom Design System
- **Fonts**: Manrope (Sans) + Playfair Display (Serif)
- **Icons**: Material Symbols Outlined
- **Image Optimization**: Next.js Image Component

## 📁 Project Structure

```
src/
├── app/                      # Next.js App Router
│   ├── layout.tsx           # Root layout with fonts
│   ├── page.tsx             # Landing page (/)
│   ├── auth/                # Authentication page
│   ├── dashboard/           # User dashboard
│   ├── gallery/             # Template gallery
│   ├── editor/              # Invitation editor
│   ├── preview/             # Preview invitation
│   ├── guestbook/           # Guestbook management
│   ├── guestlist/           # Guest list & RSVP
│   └── pricing/             # Pricing plans
├── components/
│   └── layout/              # Reusable layout components
│       ├── Navbar.tsx
│       └── Sidebar.tsx
├── lib/
│   ├── types.ts             # TypeScript type definitions
│   ├── constants.ts         # Mock data & constants
│   └── utils.ts             # Utility functions
└── styles/
    └── globals.css          # Global styles & Tailwind
```

## 🎨 Features

- ✨ **Modern UI/UX** - Beautiful, responsive design with smooth animations
- 🎯 **Template Gallery** - Browse and filter designer templates
- ✏️ **Visual Editor** - Drag-and-drop invitation editor with live preview
- 📊 **Dashboard** - Track views, RSVPs, and invitation analytics
- 👥 **Guest Management** - Manage guest lists with status tracking
- 💌 **Guestbook** - Collect and moderate guest messages
- 💰 **Pricing Tiers** - Free, Pro, and Premium plans
- 📱 **Mobile Preview** - Real-time mobile device preview in editor
- 🖼️ **Image Optimization** - Automatic image optimization with Next.js

## 🛠️ Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run development server:**
   ```bash
   npm run dev
   ```

3. **Open browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📝 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## 🎯 Key Routes

| Route | Description |
|-------|-------------|
| `/` | Landing page |
| `/auth` | Login/Register |
| `/dashboard` | User dashboard |
| `/gallery` | Template gallery |
| `/editor` | Invitation editor |
| `/preview` | Preview invitation |
| `/guestlist` | Manage guests |
| `/guestbook` | Manage messages |
| `/pricing` | Pricing plans |

## 🎨 Design System

### Colors
- **Primary**: `#f3b4c5` (Pink Pastel)
- **Background Light**: `#f8f6f6`
- **Text Main**: `#171213`

### Typography
- **Display**: Manrope (Sans-serif)
- **Serif**: Playfair Display

### Border Radius
- `xl`: 1.5rem
- `2xl`: 2rem
- `3xl`: 2.5rem

## 🔧 Configuration

- **next.config.mjs** - Next.js configuration
- **tailwind.config.ts** - Tailwind CSS configuration
- **tsconfig.json** - TypeScript configuration
- **.eslintrc.json** - ESLint configuration

## 📦 Dependencies

### Core
- `next` - React framework
- `react` & `react-dom` - React library
- `typescript` - Type safety

### Styling
- `tailwindcss` - Utility-first CSS
- `@tailwindcss/forms` - Form styles
- `clsx` & `tailwind-merge` - Class name utilities

## 🚀 Deployment

This project is ready to deploy on:
- **Vercel** (Recommended)
- **Netlify**
- **AWS Amplify**
- Any Node.js hosting platform

## 📄 License

MIT License - feel free to use for your projects!

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

---

Built with ❤️ using Next.js and TailwindCSS
