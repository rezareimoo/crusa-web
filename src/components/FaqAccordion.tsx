import Link from "next/link";
import type { FaqItem } from "@/lib/faq-schema";

function Answer({ item }: { item: FaqItem }) {
  const index = item.link ? item.answer.indexOf(item.link.text) : -1;
  if (!item.link || index === -1) return <>{item.answer}</>;
  const end = index + item.link.text.length;
  return (
    <>
      {item.answer.slice(0, index)}
      <Link
        href={item.link.href}
        className="text-primary-green hover:text-primary-green-dark font-semibold"
      >
        {item.link.text}
      </Link>
      {item.answer.slice(end)}
    </>
  );
}

type FaqAccordionProps = {
  items: readonly FaqItem[];
};

export default function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="space-y-3">
      {items.map((item) => (
        <details
          key={item.question}
          className="group border border-gray-200 rounded-xl bg-white shadow-sm open:shadow-md transition-shadow"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-4 py-4 sm:px-5 sm:py-[1.125rem] text-left text-base font-semibold text-gray-900 marker:content-none min-h-[44px] [&::-webkit-details-marker]:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-green focus-visible:ring-offset-2 rounded-xl">
            <span className="pr-2">{item.question}</span>
            <span className="flex-shrink-0 text-primary-green transition-transform group-open:rotate-180">
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                aria-hidden
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M19 9l-7 7-7-7"
                />
              </svg>
            </span>
          </summary>
          <div className="px-4 pb-5 sm:px-5 border-t border-gray-100 pt-4 text-gray-700 leading-relaxed">
            <Answer item={item} />
          </div>
        </details>
      ))}
    </div>
  );
}
