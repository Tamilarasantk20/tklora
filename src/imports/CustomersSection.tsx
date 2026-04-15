import { useCallback, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import imgPhoneCard from "figma:asset/45e8d78c13932b6c45624787937f5e0eb7a23a2b.png";

type Testimonial = {
  id: string;
  author: string;
  quote: string;
  image: string;
};

const TESTIMONIALS: Testimonial[] = [
  {
    id: "1",
    author: "Krzysztof Węcławowicz, Head of Fintech & Partnerships • Vola",
    quote:
      "Revolut Business really helped us get control over our finances and manage our cashflow much better. It's user-friendly and I love using it.",
    image: imgPhoneCard,
  },
  {
    id: "2",
    author: "Sarah Chen, VP Growth • Northwind Labs",
    quote:
      "Loraloop’s AI agents took our campaign planning from weeks to days. The team finally spends time on strategy instead of busywork.",
    image: imgPhoneCard,
  },
  {
    id: "3",
    author: "Marcus Webb, CMO • Harborline Retail",
    quote:
      "We plugged in our stack and saw consistent content across channels without hiring another coordinator. Clear ROI within the first quarter.",
    image: imgPhoneCard,
  },
  {
    id: "4",
    author: "Elena Rossi, Founder • Studio Forma",
    quote:
      "As a small team, we needed marketing that runs reliably. Loraloop feels like an embedded teammate that never drops the ball.",
    image: imgPhoneCard,
  },
];

export default function CustomersSection() {
  const [index, setIndex] = useState(0);
  const n = TESTIMONIALS.length;
  const t = TESTIMONIALS[index];

  const goPrev = useCallback(() => {
    setIndex((i) => (i - 1 + n) % n);
  }, [n]);

  const goNext = useCallback(() => {
    setIndex((i) => (i + 1) % n);
  }, [n]);

  return (
    <section
      className="w-full bg-white"
      aria-labelledby="customers-heading"
      data-name="Customers"
    >
      <div className="mx-auto flex w-full max-w-[1100px] flex-col items-center gap-10 sm:gap-12 lg:gap-14 px-4 sm:px-6 py-14 sm:py-16 lg:py-20">
        <div className="flex max-w-[640px] flex-col items-center gap-3 text-center">
          <p className="font-['General_Sans:Medium',sans-serif] text-[13px] font-medium uppercase tracking-[0.3px] text-[#14a148]">
            CUSTOMERS
          </p>
          <h2
            id="customers-heading"
            className="font-['Satoshi:Bold',sans-serif] text-balance text-[#111827] tracking-[-0.8px]"
            style={{ fontSize: "clamp(1.75rem, 4vw, 2.5rem)", lineHeight: 1.15 }}
          >
            Don&apos;t take our word for it
          </h2>
          <p className="font-['General_Sans:Medium',sans-serif] text-[16px] leading-[1.55] text-[#4b5563] sm:text-[17px] sm:leading-[1.6]">
            Here&apos;s what our customers think about AI agents.
          </p>
        </div>

        <div className="w-full max-w-[1002px] rounded-[28px] border border-[#e5e7eb] bg-white shadow-[0_1px_3px_rgba(0,0,0,0.05)] overflow-hidden">
          <div className="flex flex-col lg:flex-row lg:items-stretch">
            <div className="lg:w-[40%] shrink-0 p-4 sm:p-6 lg:p-8 lg:pr-4">
              <div className="relative h-[240px] sm:h-[280px] lg:h-full lg:min-h-[300px] w-full overflow-hidden rounded-[20px] bg-[#f3f4f6]">
                <img
                  alt=""
                  src={t.image}
                  className="h-full w-full object-cover object-center transition-opacity duration-300"
                  key={t.id}
                />
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between lg:w-[60%] px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-12 lg:pl-4">
              <div className="flex flex-col gap-6">
                <p className="font-['General_Sans:Medium',sans-serif] text-[15px] leading-[1.5] text-[#6b7280] sm:text-[16px] lg:text-[17px]">
                  {t.author}
                </p>
                <p
                  className="font-['Satoshi:Bold',sans-serif] text-[#1f2937] text-balance leading-[1.35] tracking-[-0.02em]"
                  style={{ fontSize: "clamp(1.125rem, 2.8vw, 1.75rem)" }}
                >
                  {t.quote}
                </p>
              </div>

              <div className="mt-10 flex items-center justify-end gap-3 sm:gap-4">
                <button
                  type="button"
                  onClick={goPrev}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e5e7eb] bg-[#f9fafb] text-[#6b7280] transition-colors hover:bg-[#f3f4f6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14a148]"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="h-5 w-5" strokeWidth={1.75} />
                </button>
                <span className="min-w-[3.5rem] text-center font-['General_Sans:Medium',sans-serif] text-[14px] tabular-nums text-[#6b7280]">
                  {index + 1} of {n}
                </span>
                <button
                  type="button"
                  onClick={goNext}
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#e5e7eb] bg-[#f9fafb] text-[#6b7280] transition-colors hover:bg-[#f3f4f6] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14a148]"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="h-5 w-5" strokeWidth={1.75} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
