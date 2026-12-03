export function getFaqs(faq) {
  return Array.from({ length: 8 }, (_, index) => ({
    question: faq?.['q' + (index + 1)],
    answer: faq?.['a' + (index + 1)]
  })).filter(({ question, answer }) => question?.trim() && answer?.trim());
}
