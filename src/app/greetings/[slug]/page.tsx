import type { Metadata } from "next";
import { CustomerCardGreetingsView } from "@/domain/greetings/CustomerCardGreetingsView";

type Props = { params: { slug: string } };

export function generateMetadata({ params }: Props): Metadata {
  const slug = params.slug?.trim() || "card";
  return {
    title: `Lời chúc — ${slug} | Thiệp Thanh Bình`,
    description: "Danh sách lời chúc và xác nhận tham dự",
  };
}

export default function GreetingsBySlugPage({ params }: Props) {
  const raw = params.slug ?? "";
  const slug = decodeURIComponent(raw);
  return <CustomerCardGreetingsView slug={slug} />;
}
