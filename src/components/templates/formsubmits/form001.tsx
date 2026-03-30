"use client";

import { useState } from "react";
import { WeddingResponsesService } from "@/lib/api/services/WeddingResponsesService";
import { CustomerCardsService } from "@/lib/api/services/CustomerCardsService";

type SubmitStatus = {
  type: "success" | "error";
  message: string;
} | null;

interface Form001Props {
  title?: string;
  introText?: string;
  submitButtonLabel?: string;
  namePlaceholder?: string;
  joinPlaceholder?: string;
  placePlaceholder?: string;
  countPlaceholder?: string;
  personPlaceholder?: string;
  messagePlaceholder?: string;
  successMessage?: string;
  customerBsId?: string;
  slug?: string;
  customerCardId?: string;
  /** Chỉ true khi xem thiệp khách (có card thật). Editor / xem mẫu template: false — chặn gửi API, không disable nút. */
  allowWeddingFormSubmit?: boolean;
}

const INITIAL_FORM_DATA = {
  name: "",
  join: "",
  place: "",
  count: "",
  person: "",
  message: "",
};

export default function Form001({
  title = "Xác nhận tham dự",
  introText = "Hãy xác nhận sự có mặt của bạn để chúng mình chuẩn bị đón tiếp một cách chu đáo nhất. Trân trọng!",
  submitButtonLabel = "Gửi xác nhận",
  namePlaceholder = "Tên của bạn",
  joinPlaceholder = "Bạn sẽ đến chứ?",
  placePlaceholder = "Bạn sẽ đến đâu?",
  countPlaceholder = "Số lượng tham dự",
  personPlaceholder = "Người đi cùng",
  messagePlaceholder = "Lời nhắn",
  successMessage = "Đã gửi xác nhận thành công! Cảm ơn bạn.",
  customerBsId = "",
  slug = "",
  customerCardId = "",
  allowWeddingFormSubmit = false,
}: Form001Props) {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>(null);

  const handleInputChange = (field: keyof typeof INITIAL_FORM_DATA, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus(null);

    if (!allowWeddingFormSubmit) {
      return;
    }

    if (!formData.name.trim()) {
      setStatus({ type: "error", message: "Vui lòng nhập họ và tên." });
      return;
    }

    if (!formData.join) {
      setStatus({ type: "error", message: "Vui lòng chọn xác nhận tham dự." });
      return;
    }

    if (formData.join === "Có" && (!formData.place || !formData.count)) {
      setStatus({
        type: "error",
        message: "Vui lòng chọn địa điểm và số lượng tham dự.",
      });
      return;
    }

    try {
      setSubmitting(true);

      // Always fetch latest card record on submit to get current slug/customerBsId.
      let resolvedSlug = slug?.trim() || "";
      let resolvedCustomerBsId = customerBsId?.trim() || "";

      if (customerCardId) {
        try {
          const cardRes: any = await CustomerCardsService.customerCardControllerFindOneCustomerCard({
            id: customerCardId,
          });
          const cardData = cardRes?.data ?? cardRes ?? {};
          resolvedSlug = cardData?.slug || resolvedSlug;
          resolvedCustomerBsId = cardData?.customerBsId || resolvedCustomerBsId;
        } catch {
          // Fallback to existing props if card lookup fails
        }
      }

      const baseForUnique =
        (resolvedSlug || "phan-hoi").replace(/[^a-zA-Z0-9-]/g, "-").toLowerCase().replace(/-+/g, "-").replace(/^-|-$/g, "") ||
        "phan-hoi";
      const uniqueResponseSlug = `${baseForUnique}-${typeof crypto !== "undefined" && crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).slice(2, 11)}`}`.slice(0, 255);

      await WeddingResponsesService.weddingResponseControllerCreate({
        requestBody: {
          customerBsId: resolvedCustomerBsId || undefined,
          customerCardId: customerCardId?.trim() || undefined,
          slug: uniqueResponseSlug,
          name: formData.name.trim(),
          join: formData.join,
          place: formData.join === "Có" ? formData.place : "Không tham dự",
          count: formData.join === "Có" ? formData.count : "0",
          person: formData.person.trim() || undefined,
          message: formData.message.trim() || undefined,
        },
      });

      setStatus({
        type: "success",
        message: successMessage,
      });
      setFormData(INITIAL_FORM_DATA);
    } catch (error: any) {
      const apiMessage = error?.body?.message || error?.message;
      setStatus({
        type: "error",
        message: typeof apiMessage === "string" ? apiMessage : "Gửi thất bại, vui lòng thử lại sau.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="RSVP" className="px-4 py-10 relative">
      <div className="mx-auto max-w-3xl rounded-[28px] border border-[#83040d]/15 bg-white/85 p-6 shadow-[0_24px_60px_rgba(131,4,13,0.08)] backdrop-blur-sm md:p-8">
        <div className="mb-6 text-center">
          <h2 className="text-3xl font-semibold text-[#83040d] md:text-4xl">{title}</h2>
          <p className="mt-3 text-sm italic leading-6 text-[#83040d]/80 md:text-base">{introText}</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            placeholder={namePlaceholder}
            value={formData.name}
            onChange={(e) => handleInputChange("name", e.target.value)}
            className="w-full rounded-xl border border-[#83040d]/30 px-4 py-3 text-sm outline-none transition focus:border-[#83040d]"
          />

          <select
            value={formData.join}
            onChange={(e) => handleInputChange("join", e.target.value)}
            className="w-full rounded-xl border border-[#83040d]/30 px-4 py-3 text-sm outline-none transition focus:border-[#83040d]"
          >
            <option value="">{joinPlaceholder}</option>
            <option value="Có">Có</option>
            <option value="Không">Không</option>
          </select>

          {formData.join === "Có" ? (
            <>
              <select
                value={formData.place}
                onChange={(e) => handleInputChange("place", e.target.value)}
                className="w-full rounded-xl border border-[#83040d]/30 px-4 py-3 text-sm outline-none transition focus:border-[#83040d]"
              >
                <option value="">{placePlaceholder}</option>
                <option value="Nhà trai">Nhà trai</option>
                <option value="Nhà gái">Nhà gái</option>
                <option value="Cả hai">Cả hai</option>
              </select>

              <input
                type="number"
                min="1"
                placeholder={countPlaceholder}
                value={formData.count}
                onChange={(e) => handleInputChange("count", e.target.value)}
                className="w-full rounded-xl border border-[#83040d]/30 px-4 py-3 text-sm outline-none transition focus:border-[#83040d]"
              />

              <input
                type="text"
                placeholder={personPlaceholder}
                value={formData.person}
                onChange={(e) => handleInputChange("person", e.target.value)}
                className="w-full rounded-xl border border-[#83040d]/30 px-4 py-3 text-sm outline-none transition focus:border-[#83040d]"
              />
            </>
          ) : null}

          <textarea
            placeholder={messagePlaceholder}
            value={formData.message}
            onChange={(e) => handleInputChange("message", e.target.value)}
            rows={4}
            className="w-full rounded-xl border border-[#83040d]/30 px-4 py-3 text-sm outline-none transition focus:border-[#83040d]"
          />

          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-xl bg-[#83040d] px-4 py-3 text-sm font-medium text-white transition hover:bg-[#6e030b] disabled:cursor-not-allowed disabled:opacity-70"
          >
            {submitting ? "Đang gửi..." : submitButtonLabel}
          </button>

          {status ? (
            <p className={`text-center text-sm ${status.type === "success" ? "text-green-600" : "text-red-600"}`}>
              {status.message}
            </p>
          ) : null}
        </form>
      </div>
    </section>
  );
}
