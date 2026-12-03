export function getFaqs(faq) {
  return [0, 1, 2, 9, 3, 4, 5, 6, 7, 8].map(index => ({
    question: faq?.['q' + index],
    answer: faq?.['a' + index]
  })).filter(({ question, answer }) => question?.trim() && answer?.trim());
}
