export function getFaqs(faq) {
  return Array.from({ length: 9 }, (_, index) => ({
    question: faq?.['q' + index],
    answer: faq?.['a' + index]
  })).filter(({ question, answer }) => question?.trim() && answer?.trim());
}
