/* eslint-disable @next/next/no-page-custom-font */
import type { Metadata } from 'next';
import '@/styles/globals.css';
import { Providers } from '@/stores/Providers';
import { manrope, playfair } from '@/lib/fonts';

export const metadata: Metadata = {
  title: 'Thiệp Thanh Bình',
  description:
    'Nền tảng thiệp cưới số: chỉnh sửa kéo thả, theo dõi RSVP, sổ lưu bút và kho mẫu thiệp đa dạng.',
  keywords: [
    'Thiệp Thanh Bình',
    'thiệp cưới',
    'thiệp mời số',
    'RSVP',
    'wedding invitation',
  ],
  icons: {
    icon: '/assets/images/face_icon.png',
    apple: '/assets/images/face_icon.png',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${manrope.variable} ${playfair.variable}`}>
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen antialiased">
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
