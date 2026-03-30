/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Avoid dev-time crashes when remote placeholders are unreachable.
    unoptimized: process.env.NODE_ENV === 'development',
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'www.google.com',
      },
      {
        protocol: 'https',
        hostname: 'w.ladicdn.com',
      },
      {
        protocol: 'https',
        hostname: 'res.cloudinary.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.example.com',
      }
    ],
  },
  // Enable React strict mode for better development experience
  reactStrictMode: false,
  // Optimize fonts
  optimizeFonts: true,
};

export default nextConfig;
