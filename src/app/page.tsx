"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { TEMPLATES } from "@/lib/constants";

const NAV_LINKS = [
  { label: "Mẫu thiệp", href: "/gallery" },
  { label: "Bảng giá", href: "/pricing" },
  { label: "Tính năng", href: "#features" },
  { label: "Cảm hứng", href: "#inspiration" },
];

const STEPS = [
  {
    num: "01",
    title: "Chọn mẫu thiệp",
    desc: "Khám phá bộ sưu tập hàng trăm mẫu thiệp được thiết kế bởi nghệ nhân — từ cổ điển, hiện đại đến tối giản.",
    icon: (
      <svg
        width="28"
        height="28"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.6}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M4 5a1 1 0 011-1h4a1 1 0 011 1v5a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM14 5a1 1 0 011-1h4a1 1 0 011 1v2a1 1 0 01-1 1h-4a1 1 0 01-1-1V5zM4 15a1 1 0 011-1h4a1 1 0 011 1v4a1 1 0 01-1 1H5a1 1 0 01-1-1v-4zM14 13a1 1 0 011-1h4a1 1 0 011 1v6a1 1 0 01-1 1h-4a1 1 0 01-1-1v-6z"
        />
      </svg>
    ),
  },
  {
    num: "02",
    title: "Cá nhân hoá nội dung",
    desc: "Thêm ảnh, thông tin tiệc cưới, nhạc nền và liên kết quà tặng — dễ dàng chỉ trong vài phút.",
    icon: (
      <svg
        width="28"
        height="28"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.6}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z"
        />
      </svg>
    ),
  },
  {
    num: "03",
    title: "Gửi và theo dõi",
    desc: "Gửi ngay qua email hoặc SMS, xem phản hồi khách mời theo thời gian thực trên dashboard.",
    icon: (
      <svg
        width="28"
        height="28"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.6}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
        />
      </svg>
    ),
  },
];

const FEATURES = [
  {
    title: "Hàng trăm mẫu thiệp",
    desc: "Được thiết kế bởi các nghệ nhân chuyên nghiệp, phù hợp mọi phong cách.",
  },
  {
    title: "Dashboard RSVP",
    desc: "Theo dõi xác nhận khách mời theo thời gian thực, xuất danh sách CSV dễ dàng.",
  },
  {
    title: "Gửi đa kênh",
    desc: "Email, SMS, WhatsApp hay QR Code — linh hoạt theo nhu cầu.",
  },
  {
    title: "Bảo mật & riêng tư",
    desc: "Dữ liệu khách mời được mã hoá và lưu trữ an toàn theo tiêu chuẩn GDPR.",
  },
  {
    title: "Nhạc nền & hiệu ứng",
    desc: "Thêm âm nhạc và animation để tạo trải nghiệm thiệp mời đáng nhớ.",
  },
  {
    title: "Hỗ trợ 24/7",
    desc: "Đội ngũ hỗ trợ tận tâm sẵn sàng đồng hành cùng ngày trọng đại của bạn.",
  },
];

const FILTERS = ["Tất cả", "Hoa lá", "Hiện đại", "Rustic", "Tối giản"];

const TESTIMONIALS = [
  {
    name: "Minh Châu & Tuấn Anh",
    date: "Tháng 3, 2025",
    text: "Thiệp Thanh Bình giúp chúng mình tiết kiệm được rất nhiều thời gian. Mẫu thiệp đẹp, dễ chỉnh sửa và khách mời ai cũng khen!",
    avatar: "MC",
  },
  {
    name: "Thảo Linh & Đức Huy",
    date: "Tháng 5, 2025",
    text: "Dashboard theo dõi RSVP thực sự tuyệt vời. Biết ngay ai đã xác nhận, ai còn đang chờ. Rất tiện lợi cho việc lên kế hoạch.",
    avatar: "TL",
  },
  {
    name: "Phương Anh & Minh Khoa",
    date: "Tháng 7, 2025",
    text: "Mình không giỏi công nghệ nhưng vẫn tạo được thiệp đẹp chỉ trong 20 phút. Dịch vụ hỗ trợ cực kỳ nhiệt tình.",
    avatar: "PA",
  },
];

export default function HomePage() {
  const [activeFilter, setActiveFilter] = useState("Tất cả");

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;900&family=Be+Vietnam+Pro:wght@300;400;500;600&display=swap');

        :root {
          --blue: #235DE6;
          --blue-dark: #1a48c0;
          --blue-light: #EEF3FD;
          --blue-mid: #C7D7FA;
          --text: #0a0f1e;
          --muted: #6b7280;
          --border: #e5e9f2;
          --bg: #f9fafb;
          --white: #ffffff;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; }

        .page {
          font-family: 'Be Vietnam Pro', sans-serif;
          color: var(--text);
          background: var(--white);
          -webkit-font-smoothing: antialiased;
        }

        /* ── NAV ── */
        .nav {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(255,255,255,0.94);
          backdrop-filter: blur(12px);
          border-bottom: 1px solid var(--border);
        }
        .nav-inner {
          max-width: 1280px;
          margin: 0 auto;
          padding: 0 40px;
          height: 64px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .nav-brand {
          display: flex;
          align-items: center;
          gap: 10px;
          text-decoration: none;
        }
        .nav-brand-icon {
          width: 36px;
          height: 36px;
          background: var(--blue);
          border-radius: 10px;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .nav-brand-icon svg { color: white; }
        .nav-brand-name {
          font-family: 'Playfair Display', serif;
          font-size: 18px;
          font-weight: 700;
          color: var(--text);
          letter-spacing: -0.3px;
        }
        .nav-links { display: flex; align-items: center; gap: 36px; }
        .nav-links a, .nav-links button {
          font-size: 14px;
          font-weight: 500;
          color: var(--muted);
          text-decoration: none;
          background: none;
          border: none;
          cursor: pointer;
          transition: color 0.15s;
          font-family: inherit;
        }
        .nav-links a:hover, .nav-links button:hover { color: var(--blue); }
        .nav-cta { display: flex; gap: 10px; align-items: center; }
        .btn-ghost {
          height: 38px; padding: 0 18px;
          background: transparent;
          border: 1px solid var(--border);
          border-radius: 9px;
          font-size: 13.5px;
          font-weight: 600;
          color: var(--text);
          cursor: pointer;
          text-decoration: none;
          display: flex; align-items: center;
          font-family: inherit;
          transition: border-color 0.15s, background 0.15s;
        }
        .btn-ghost:hover { border-color: var(--blue); color: var(--blue); }
        .btn-primary {
          height: 38px; padding: 0 18px;
          background: var(--blue);
          border: none;
          border-radius: 9px;
          font-size: 13.5px;
          font-weight: 600;
          color: white;
          cursor: pointer;
          text-decoration: none;
          display: flex; align-items: center;
          font-family: inherit;
          transition: background 0.15s, transform 0.15s;
          box-shadow: 0 2px 12px rgba(35,93,230,0.30);
        }
        .btn-primary:hover { background: var(--blue-dark); transform: translateY(-1px); }

        /* ── HERO ── */
        .hero {
          max-width: 1280px;
          margin: 0 auto;
          padding: 80px 40px 100px;
          display: flex;
          align-items: center;
          gap: 80px;
        }
        .hero-left { flex: 1; }
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 6px;
          background: var(--blue-light);
          border: 1px solid var(--blue-mid);
          border-radius: 99px;
          padding: 5px 14px;
          font-size: 12.5px;
          font-weight: 600;
          color: var(--blue);
          margin-bottom: 24px;
        }
        .hero-badge-dot {
          width: 6px; height: 6px;
          background: var(--blue);
          border-radius: 50%;
        }
        .hero-title {
          font-family: 'Playfair Display', serif;
          font-size: 62px;
          font-weight: 900;
          line-height: 1.10;
          letter-spacing: -1.5px;
          color: var(--text);
          margin-bottom: 20px;
        }
        .hero-title em {
          font-style: italic;
          color: var(--blue);
        }
        .hero-desc {
          font-size: 17px;
          color: var(--muted);
          line-height: 1.75;
          max-width: 480px;
          margin-bottom: 36px;
          font-weight: 400;
        }
        .hero-actions { display: flex; gap: 14px; flex-wrap: wrap; align-items: center; margin-bottom: 48px; }
        .hero-btn-main {
          height: 52px; padding: 0 32px;
          background: var(--blue);
          border: none; border-radius: 12px;
          font-size: 15px; font-weight: 600;
          color: white; cursor: pointer;
          text-decoration: none; display: inline-flex; align-items: center; gap: 8px;
          font-family: inherit;
          box-shadow: 0 4px 20px rgba(35,93,230,0.35);
          transition: all 0.2s;
        }
        .hero-btn-main:hover { background: var(--blue-dark); transform: translateY(-2px); box-shadow: 0 8px 28px rgba(35,93,230,0.40); }
        .hero-btn-sec {
          height: 52px; padding: 0 28px;
          background: white;
          border: 1.5px solid var(--border); border-radius: 12px;
          font-size: 15px; font-weight: 600;
          color: var(--text); cursor: pointer;
          text-decoration: none; display: inline-flex; align-items: center; gap: 8px;
          font-family: inherit;
          transition: border-color 0.15s, color 0.15s;
        }
        .hero-btn-sec:hover { border-color: var(--blue); color: var(--blue); }
        .hero-trust {
          display: flex; align-items: center; gap: 10px;
          font-size: 13.5px; color: var(--muted); font-weight: 500;
        }
        .hero-avatars { display: flex; }
        .hero-avatar {
          width: 32px; height: 32px; border-radius: 50%;
          border: 2px solid white;
          background: var(--blue-mid);
          display: flex; align-items: center; justify-content: center;
          font-size: 10px; font-weight: 700; color: var(--blue);
          margin-right: -8px;
          overflow: hidden;
        }

        .hero-right { flex: 1; position: relative; }
        .hero-image-wrap {
          border-radius: 24px;
          overflow: hidden;
          box-shadow: 0 32px 80px rgba(35,93,230,0.18), 0 2px 12px rgba(0,0,0,0.08);
          aspect-ratio: 4/3;
          position: relative;
        }
        .hero-image-wrap img { width: 100%; height: 100%; object-fit: cover; }
        .hero-card-float {
          position: absolute;
          bottom: 28px; left: -32px;
          background: white;
          border-radius: 16px;
          padding: 16px 20px;
          box-shadow: 0 12px 40px rgba(0,0,0,0.12);
          border: 1px solid var(--border);
          width: 240px;
        }
        .hero-card-header { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; }
        .hero-card-icon {
          width: 36px; height: 36px;
          background: var(--blue-light);
          border-radius: 9px;
          display: flex; align-items: center; justify-content: center;
          color: var(--blue);
          flex-shrink: 0;
        }
        .hero-card-title { font-size: 12px; font-weight: 700; color: var(--text); }
        .hero-card-sub { font-size: 11px; color: var(--muted); }
        .rsvp-bar { width: 100%; height: 6px; background: var(--border); border-radius: 99px; overflow: hidden; }
        .rsvp-bar-fill { height: 100%; width: 75%; background: var(--blue); border-radius: 99px; }
        .rsvp-nums { display: flex; justify-content: space-between; margin-top: 6px; }
        .rsvp-nums span { font-size: 10.5px; color: var(--muted); font-weight: 500; }

        .hero-card-float-2 {
          position: absolute;
          top: 24px; right: -24px;
          background: var(--blue);
          border-radius: 16px;
          padding: 14px 18px;
          box-shadow: 0 8px 28px rgba(35,93,230,0.35);
          color: white;
          text-align: center;
        }
        .float-2-num { font-family: 'Playfair Display', serif; font-size: 28px; font-weight: 900; line-height: 1; }
        .float-2-lbl { font-size: 11px; font-weight: 500; opacity: 0.75; margin-top: 3px; }

        /* ── SOCIAL PROOF STRIP ── */
        .proof-strip {
          border-top: 1px solid var(--border);
          border-bottom: 1px solid var(--border);
          background: var(--bg);
          padding: 20px 40px;
        }
        .proof-inner {
          max-width: 1280px; margin: 0 auto;
          display: flex; align-items: center; justify-content: center;
          gap: 48px; flex-wrap: wrap;
        }
        .proof-item { display: flex; align-items: center; gap: 10px; }
        .proof-num { font-size: 22px; font-weight: 700; color: var(--text); font-family: 'Playfair Display', serif; }
        .proof-lbl { font-size: 13px; color: var(--muted); }
        .proof-sep { width: 1px; height: 36px; background: var(--border); }

        /* ── STEPS ── */
        .steps-section { padding: 100px 40px; max-width: 1280px; margin: 0 auto; }
        .section-eyebrow {
          font-size: 12px; font-weight: 600;
          letter-spacing: 2px; text-transform: uppercase;
          color: var(--blue); margin-bottom: 12px;
        }
        .section-title {
          font-family: 'Playfair Display', serif;
          font-size: 42px; font-weight: 700;
          line-height: 1.18; letter-spacing: -0.8px;
          color: var(--text); margin-bottom: 12px;
        }
        .section-sub { font-size: 16px; color: var(--muted); line-height: 1.7; max-width: 520px; }
        .steps-header { margin-bottom: 64px; }

        .steps-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 2px; position: relative; }
        .steps-grid::before {
          content: '';
          position: absolute;
          top: 52px; left: calc(16.66% + 24px); right: calc(16.66% + 24px);
          height: 1px;
          background: repeating-linear-gradient(90deg, var(--blue-mid) 0, var(--blue-mid) 8px, transparent 8px, transparent 16px);
        }
        .step-card {
          padding: 36px 32px;
          background: white;
          border: 1px solid var(--border);
          border-radius: 16px;
          position: relative;
          transition: border-color 0.2s, box-shadow 0.2s;
        }
        .step-card:hover { border-color: var(--blue-mid); box-shadow: 0 8px 32px rgba(35,93,230,0.10); }
        .step-num-badge {
          width: 48px; height: 48px;
          background: var(--blue-light);
          border-radius: 12px;
          display: flex; align-items: center; justify-content: center;
          color: var(--blue);
          margin-bottom: 24px;
        }
        .step-num {
          position: absolute;
          top: 16px; right: 20px;
          font-family: 'Playfair Display', serif;
          font-size: 52px; font-weight: 900;
          color: var(--blue-light);
          line-height: 1;
          letter-spacing: -2px;
        }
        .step-title { font-size: 18px; font-weight: 700; color: var(--text); margin-bottom: 10px; }
        .step-desc { font-size: 14px; color: var(--muted); line-height: 1.7; }

        /* ── TEMPLATES ── */
        .templates-section { background: var(--bg); padding: 100px 40px; }
        .templates-inner { max-width: 1280px; margin: 0 auto; }
        .templates-header-row {
          display: flex; align-items: flex-end;
          justify-content: space-between; gap: 24px;
          margin-bottom: 40px;
        }
        .filter-row { display: flex; gap: 8px; flex-wrap: wrap; }
        .filter-btn {
          height: 36px; padding: 0 18px;
          background: white;
          border: 1px solid var(--border);
          border-radius: 99px;
          font-size: 13px; font-weight: 500;
          color: var(--muted); cursor: pointer;
          font-family: inherit;
          transition: all 0.15s;
        }
        .filter-btn:hover { border-color: var(--blue); color: var(--blue); }
        .filter-btn.active {
          background: var(--blue); border-color: var(--blue);
          color: white; font-weight: 600;
          box-shadow: 0 2px 12px rgba(35,93,230,0.28);
        }
        .templates-grid { display: grid; grid-template-columns: repeat(4, 1fr); gap: 20px; }
        .template-card {
          position: relative;
          aspect-ratio: 3/4;
          border-radius: 16px;
          overflow: hidden;
          cursor: pointer;
          box-shadow: 0 2px 12px rgba(0,0,0,0.08);
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .template-card:hover { transform: translateY(-6px); box-shadow: 0 20px 48px rgba(0,0,0,0.16); }
        .template-card img { width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s; }
        .template-card:hover img { transform: scale(1.06); }
        .template-overlay {
          position: absolute; inset: 0;
          background: linear-gradient(to top, rgba(10,15,30,0.85) 0%, transparent 50%);
          opacity: 0; transition: opacity 0.3s;
          display: flex; flex-direction: column; justify-content: flex-end;
          padding: 24px;
        }
        .template-card:hover .template-overlay { opacity: 1; }
        .template-name { color: white; font-size: 16px; font-weight: 700; }
        .template-tag { color: rgba(255,255,255,0.65); font-size: 12px; margin-top: 3px; }
        .template-use-btn {
          margin-top: 12px;
          height: 34px; padding: 0 16px;
          background: white; border: none;
          border-radius: 8px;
          font-size: 12.5px; font-weight: 600;
          color: var(--blue); cursor: pointer;
          display: inline-flex; align-items: center; gap: 6px;
          align-self: flex-start;
          font-family: inherit;
        }

        /* ── FEATURES ── */
        .features-section { padding: 100px 40px; max-width: 1280px; margin: 0 auto; }
        .features-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1px; background: var(--border); border-radius: 20px; overflow: hidden; margin-top: 64px; }
        .feature-cell {
          background: white; padding: 40px 36px;
          transition: background 0.2s;
        }
        .feature-cell:hover { background: var(--blue-light); }
        .feature-icon {
          width: 44px; height: 44px;
          background: var(--blue-light); border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          color: var(--blue); margin-bottom: 20px;
          transition: background 0.2s;
        }
        .feature-cell:hover .feature-icon { background: white; }
        .feature-title { font-size: 16px; font-weight: 700; color: var(--text); margin-bottom: 8px; }
        .feature-desc { font-size: 13.5px; color: var(--muted); line-height: 1.7; }

        /* ── TESTIMONIALS ── */
        .testimonials-section { background: var(--bg); padding: 100px 40px; }
        .testimonials-inner { max-width: 1280px; margin: 0 auto; }
        .testimonials-header { margin-bottom: 56px; }
        .testimonials-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 24px; }
        .testimonial-card {
          background: white; border: 1px solid var(--border);
          border-radius: 16px; padding: 32px;
          transition: box-shadow 0.2s, border-color 0.2s;
        }
        .testimonial-card:hover { border-color: var(--blue-mid); box-shadow: 0 8px 32px rgba(35,93,230,0.09); }
        .testimonial-stars { color: var(--blue); font-size: 16px; letter-spacing: 2px; margin-bottom: 16px; }
        .testimonial-text { font-size: 14.5px; color: var(--text); line-height: 1.75; margin-bottom: 24px; font-style: italic; }
        .testimonial-author { display: flex; align-items: center; gap: 12px; }
        .testimonial-avatar {
          width: 40px; height: 40px; border-radius: 50%;
          background: var(--blue); color: white;
          display: flex; align-items: center; justify-content: center;
          font-size: 13px; font-weight: 700;
        }
        .testimonial-name { font-size: 14px; font-weight: 700; color: var(--text); }
        .testimonial-date { font-size: 12px; color: var(--muted); }

        /* ── CTA ── */
        .cta-section {
          padding: 100px 40px;
          background: var(--blue);
          position: relative;
          overflow: hidden;
        }
        .cta-section::before {
          content: '';
          position: absolute;
          top: -100px; right: -100px;
          width: 500px; height: 500px;
          background: radial-gradient(circle, rgba(255,255,255,0.10) 0%, transparent 65%);
        }
        .cta-section::after {
          content: '';
          position: absolute;
          bottom: -80px; left: -60px;
          width: 360px; height: 360px;
          background: radial-gradient(circle, rgba(255,255,255,0.07) 0%, transparent 65%);
        }
        .cta-inner { max-width: 680px; margin: 0 auto; text-align: center; position: relative; z-index: 1; }
        .cta-title {
          font-family: 'Playfair Display', serif;
          font-size: 48px; font-weight: 900;
          color: white; line-height: 1.12; letter-spacing: -1px;
          margin-bottom: 16px;
        }
        .cta-sub { font-size: 17px; color: rgba(255,255,255,0.75); line-height: 1.7; margin-bottom: 40px; }
        .cta-actions { display: flex; gap: 14px; justify-content: center; flex-wrap: wrap; }
        .cta-btn-white {
          height: 52px; padding: 0 32px;
          background: white; border: none;
          border-radius: 12px; font-size: 15px; font-weight: 700;
          color: var(--blue); cursor: pointer;
          text-decoration: none; display: inline-flex; align-items: center; gap: 8px;
          font-family: inherit;
          box-shadow: 0 4px 20px rgba(0,0,0,0.15);
          transition: all 0.2s;
        }
        .cta-btn-white:hover { transform: translateY(-2px); box-shadow: 0 10px 32px rgba(0,0,0,0.20); }
        .cta-btn-outline {
          height: 52px; padding: 0 28px;
          background: transparent;
          border: 1.5px solid rgba(255,255,255,0.40);
          border-radius: 12px; font-size: 15px; font-weight: 600;
          color: white; cursor: pointer;
          text-decoration: none; display: inline-flex; align-items: center;
          font-family: inherit;
          transition: border-color 0.15s, background 0.15s;
        }
        .cta-btn-outline:hover { border-color: white; background: rgba(255,255,255,0.08); }

        /* ── FOOTER ── */
        .footer { background: #0a0f1e; padding: 72px 40px 40px; }
        .footer-inner { max-width: 1280px; margin: 0 auto; }
        .footer-top { display: grid; grid-template-columns: 1.8fr 1fr 1fr 1fr; gap: 48px; margin-bottom: 56px; }
        .footer-brand-icon {
          width: 40px; height: 40px;
          background: var(--blue); border-radius: 10px;
          display: flex; align-items: center; justify-content: center;
          margin-bottom: 16px;
        }
        .footer-brand-name {
          font-family: 'Playfair Display', serif;
          font-size: 20px; font-weight: 700; color: white; margin-bottom: 10px;
        }
        .footer-brand-desc { font-size: 13.5px; color: #64748b; line-height: 1.7; max-width: 280px; margin-bottom: 24px; }
        .footer-socials { display: flex; gap: 10px; }
        .footer-social {
          width: 36px; height: 36px; border-radius: 9px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.08);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; transition: background 0.15s, border-color 0.15s;
          color: #64748b;
        }
        .footer-social:hover { background: var(--blue); border-color: var(--blue); color: white; }
        .footer-col-title { font-size: 13px; font-weight: 700; color: white; margin-bottom: 20px; letter-spacing: 0.3px; }
        .footer-links { list-style: none; display: flex; flex-direction: column; gap: 12px; }
        .footer-links a { font-size: 13.5px; color: #64748b; text-decoration: none; transition: color 0.15s; }
        .footer-links a:hover { color: white; }
        .footer-bottom {
          border-top: 1px solid rgba(255,255,255,0.07);
          padding-top: 28px;
          display: flex; align-items: center; justify-content: space-between;
        }
        .footer-copy { font-size: 13px; color: #475569; }
        .footer-bottom-links { display: flex; gap: 24px; }
        .footer-bottom-links a { font-size: 13px; color: #475569; text-decoration: none; transition: color 0.15s; }
        .footer-bottom-links a:hover { color: white; }

        @media (max-width: 1024px) {
          .hero { flex-direction: column; padding: 60px 24px 80px; gap: 48px; }
          .hero-title { font-size: 48px; }
          .steps-grid { grid-template-columns: 1fr; }
          .steps-grid::before { display: none; }
          .templates-grid { grid-template-columns: repeat(2, 1fr); }
          .features-grid { grid-template-columns: repeat(2, 1fr); }
          .testimonials-grid { grid-template-columns: 1fr; }
          .footer-top { grid-template-columns: 1fr 1fr; }
          .nav-links { display: none; }
          .nav-inner { padding: 0 24px; }
        }
      `}</style>

      <div className="page">
        {/* NAV */}
        <nav className="nav">
          <div className="nav-inner">
            <Link href="/" className="nav-brand">
              <div className="nav-brand-icon">
                <Image
                  src="/assets/images/avatar.jpg"
                  alt="Thiệp Thanh Bình"
                  width={80}
                  height={80}
                />
              </div>
              <span className="nav-brand-name">Thiệp Thanh Bình</span>
            </Link>

            <div className="nav-links">
              {NAV_LINKS.map((l) => (
                <Link key={l.label} href={l.href}>
                  {l.label}
                </Link>
              ))}
            </div>

            <div className="nav-cta">
              <Link href="/studio/auth" className="btn-ghost">
                Đăng nhập
              </Link>
              <Link href="/studio/auth" className="btn-primary">
                Dùng miễn phí
              </Link>
            </div>
          </div>
        </nav>

        {/* HERO */}
        <section>
          <div className="hero">
            <div className="hero-left">
              <div className="hero-badge">
                <span className="hero-badge-dot" />
                Hơn 10.000 cặp đôi đã tin chọn
              </div>
              <h1 className="hero-title">
                Thiệp mời <em>tinh tế</em>
                <br />
                trong vài phút
              </h1>
              <p className="hero-desc">
                Thiết kế đẳng cấp, theo dõi RSVP dễ dàng. Cách hiện đại và không
                căng thẳng để mời khách với phong cách và sự tinh tế.
              </p>
              <div className="hero-actions">
                <Link href="/studio/auth" className="hero-btn-main">
                  Bắt đầu miễn phí
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </Link>
                <Link href="/gallery" className="hero-btn-sec">
                  <svg
                    width="16"
                    height="16"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  Xem mẫu thiệp
                </Link>
              </div>
              <div className="hero-trust">
                <div className="hero-avatars">
                  {["MC", "TL", "PA", "BH"].map((a) => (
                    <div key={a} className="hero-avatar">
                      {a}
                    </div>
                  ))}
                </div>
                <span style={{ marginLeft: 16 }}>
                  Được tin dùng bởi 10.000+ cặp đôi hạnh phúc
                </span>
              </div>
            </div>

            <div className="hero-right">
              <div className="hero-image-wrap">
                <Image
                  src="/assets/images/banner.jpg"
                  alt="Wedding invitation mockup"
                  width={800}
                  height={600}
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <div className="hero-card-float">
                <div className="hero-card-header">
                  <div className="hero-card-icon">
                    <svg
                      width="18"
                      height="18"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"
                      />
                    </svg>
                  </div>
                  <div>
                    <div className="hero-card-title">
                      RSVP mới — Sarah & Tom vừa xác nhận
                    </div>
                    <div className="hero-card-sub">2 phút trước</div>
                  </div>
                </div>
                <div className="rsvp-bar">
                  <div className="rsvp-bar-fill" />
                </div>
                <div className="rsvp-nums">
                  <span>75 Đã xác nhận</span>
                  <span>12 Chờ phản hồi</span>
                </div>
              </div>
              <div className="hero-card-float-2">
                <div className="float-2-num">4.9</div>
                <div className="float-2-lbl">⭐ Đánh giá</div>
              </div>
            </div>
          </div>
        </section>

        {/* PROOF STRIP */}
        <div className="proof-strip">
          <div className="proof-inner">
            <div className="proof-item">
              <span className="proof-num">10.000+</span>
              <span className="proof-lbl">Cặp đôi tin dùng</span>
            </div>
            <div className="proof-sep" />
            <div className="proof-item">
              <span className="proof-num">500+</span>
              <span className="proof-lbl">Mẫu thiệp độc đáo</span>
            </div>
            <div className="proof-sep" />
            <div className="proof-item">
              <span className="proof-num">2M+</span>
              <span className="proof-lbl">Thiệp đã gửi</span>
            </div>
            <div className="proof-sep" />
            <div className="proof-item">
              <span className="proof-num">4.9/5</span>
              <span className="proof-lbl">Điểm hài lòng</span>
            </div>
          </div>
        </div>

        {/* STEPS */}
        <section>
          <div className="steps-section">
            <div className="steps-header">
              <div className="section-eyebrow">Quy trình đơn giản</div>
              <h2 className="section-title">
                Thiệp hoàn hảo
                <br />
                trong 3 bước
              </h2>
              <p className="section-sub">
                Chúng tôi tối ưu hoá mọi bước để bạn tập trung vào điều quan
                trọng — buổi lễ trọng đại của mình.
              </p>
            </div>
            <div className="steps-grid">
              {STEPS.map((s) => (
                <div key={s.num} className="step-card">
                  <div className="step-num">{s.num}</div>
                  <div className="step-num-badge">{s.icon}</div>
                  <h3 className="step-title">{s.title}</h3>
                  <p className="step-desc">{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TEMPLATES */}
        <section className="templates-section">
          <div className="templates-inner">
            <div className="templates-header-row">
              <div>
                <div className="section-eyebrow">Bộ sưu tập</div>
                <h2 className="section-title" style={{ marginBottom: 6 }}>
                  Mẫu thiệp nổi bật
                </h2>
                <p style={{ fontSize: 15, color: "var(--muted)" }}>
                  Câu chuyện tình yêu của bạn — qua từng đường nét.
                </p>
              </div>
              <div className="filter-row">
                {FILTERS.map((f) => (
                  <button
                    key={f}
                    className={`filter-btn${activeFilter === f ? " active" : ""}`}
                    onClick={() => setActiveFilter(f)}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <div className="templates-grid">
              {TEMPLATES.map((t) => (
                <div key={t.id} className="template-card">
                  <Image
                    src={t.image}
                    alt={t.name}
                    width={400}
                    height={533}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                    }}
                  />
                  <div className="template-overlay">
                    <div className="template-name">{t.name}</div>
                    <div className="template-tag">
                      {t.category?.join(" · ")}
                    </div>
                    <button className="template-use-btn">
                      Dùng mẫu này
                      <svg
                        width="12"
                        height="12"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2.5}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M17 8l4 4m0 0l-4 4m4-4H3"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FEATURES */}
        <section>
          <div className="features-section">
            <div style={{ textAlign: "center", marginBottom: 0 }}>
              <div
                className="section-eyebrow"
                style={{ justifyContent: "center", display: "flex" }}
              >
                Tính năng
              </div>
              <h2 className="section-title" style={{ textAlign: "center" }}>
                Tất cả những gì bạn cần
              </h2>
              <p
                className="section-sub"
                style={{ margin: "0 auto", textAlign: "center" }}
              >
                Một nền tảng đầy đủ để lên kế hoạch và gửi thiệp mời đám cưới.
              </p>
            </div>
            <div className="features-grid">
              {FEATURES.map((f) => (
                <div key={f.title} className="feature-cell">
                  <div className="feature-icon">
                    <svg
                      width="22"
                      height="22"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.8}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M5 13l4 4L19 7"
                      />
                    </svg>
                  </div>
                  <div className="feature-title">{f.title}</div>
                  <div className="feature-desc">{f.desc}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="testimonials-section">
          <div className="testimonials-inner">
            <div className="testimonials-header">
              <div className="section-eyebrow">Đánh giá</div>
              <h2 className="section-title">Khách hàng nói gì?</h2>
              <p className="section-sub">
                Những câu chuyện thật từ những cặp đôi đã chọn Thiệp Thanh Bình.
              </p>
            </div>
            <div className="testimonials-grid">
              {TESTIMONIALS.map((t) => (
                <div key={t.name} className="testimonial-card">
                  <div className="testimonial-stars">★★★★★</div>
                  <p className="testimonial-text">&quot;{t.text}&quot;</p>
                  <div className="testimonial-author">
                    <div className="testimonial-avatar">{t.avatar}</div>
                    <div>
                      <div className="testimonial-name">{t.name}</div>
                      <div className="testimonial-date">{t.date}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-section">
          <div className="cta-inner">
            <h2 className="cta-title">
              Sẵn sàng tạo thiệp
              <br />
              mời hoàn hảo?
            </h2>
            <p className="cta-sub">
              Tham gia cùng hơn 10.000 cặp đôi đã làm nên khoảnh khắc đáng nhớ.
              Bắt đầu miễn phí, không cần thẻ tín dụng.
            </p>
            <div className="cta-actions">
              <Link href="/studio/auth" className="cta-btn-white">
                Tạo thiệp miễn phí
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2.5}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M17 8l4 4m0 0l-4 4m4-4H3"
                  />
                </svg>
              </Link>
              <Link href="/gallery" className="cta-btn-outline">
                Xem mẫu thiệp
              </Link>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="footer">
          <div className="footer-inner">
            <div className="footer-top">
              <div>
                <div className="footer-brand-icon">
                  <svg
                    width="22"
                    height="22"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="white"
                    strokeWidth={2}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                    />
                  </svg>
                </div>
                <div className="footer-brand-name">Thiệp Thanh Bình</div>
                <p className="footer-brand-desc">
                  Làm cho việc lên kế hoạch đám cưới đơn giản hơn, xanh hơn và
                  đẹp hơn — từng chiếc thiệp một.
                </p>
                <div className="footer-socials">
                  {["fb", "ig", "tw"].map((s) => (
                    <button key={s} className="footer-social">
                      <svg
                        width="16"
                        height="16"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={1.8}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                        />
                      </svg>
                    </button>
                  ))}
                </div>
              </div>

              {[
                {
                  title: "Sản phẩm",
                  links: ["Mẫu thiệp", "Bảng giá", "Tính năng", "API"],
                },
                {
                  title: "Tài nguyên",
                  links: ["Hướng dẫn", "Blog cưới", "Hỗ trợ", "Cộng đồng"],
                },
                {
                  title: "Công ty",
                  links: ["Về chúng tôi", "Tuyển dụng", "Đối tác", "Liên hệ"],
                },
              ].map((col) => (
                <div key={col.title}>
                  <div className="footer-col-title">{col.title}</div>
                  <ul className="footer-links">
                    {col.links.map((l) => (
                      <li key={l}>
                        <a href="#">{l}</a>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            <div className="footer-bottom">
              <span className="footer-copy">
                © 2025 Thiệp Thanh Bình. Bảo lưu mọi quyền.
              </span>
              <div className="footer-bottom-links">
                <a href="#">Điều khoản</a>
                <a href="#">Bảo mật</a>
                <a href="#">Cookie</a>
              </div>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
