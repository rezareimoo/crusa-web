export type FaqItem = {
  readonly question: string;
  readonly answer: string;
  /**
   * Optional phrase inside `answer` to render as a link on the page. The
   * visible text stays identical to the JSON-LD answer.
   */
  readonly link?: { readonly text: string; readonly href: string };
};

/** FAQPage JSON-LD built from the same array the page renders. */
export function faqPageSchema(items: readonly FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
