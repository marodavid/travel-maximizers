import { getFaqs } from '../../utils/faq';
import { ChevronDown } from 'lucide-react';
import { trackFAQClick } from '../../utils/analytics';

export default function FAQSection({ t, onContactClick }) {
  const faqs = getFaqs(t.faq);

  // Si no hay FAQs válidas, no renderizar la sección
  if (faqs.length === 0) {
    return null;
  }

  return (
    <section
      id="faq"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-white to-gray-50"
      aria-labelledby="faq-heading"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-12">
          <h2
            id="faq-heading"
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-900 mb-3 sm:mb-4"
          >
            {t.faq?.title}
          </h2>
          <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto">
            {t.faq?.subtitle}
          </p>
        </div>


        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <details key={faq.question} name="travel-faq" open={index === 0} className="group rounded-lg bg-white shadow-md transition-shadow hover:shadow-lg">
              <summary
                onClick={event => {
                  if (!event.currentTarget.parentElement.open) trackFAQClick(index + 1, faq.question);
                }}
                className="flex cursor-pointer list-none items-start justify-between gap-4 rounded-lg px-5 py-4 text-left hover:bg-gray-50 sm:px-6 sm:py-5 [&::-webkit-details-marker]:hidden"
              >
                <span className="flex-1 pr-4 text-base font-semibold text-gray-900 sm:text-lg">{faq.question}</span>
                <ChevronDown size={24} aria-hidden="true" className="shrink-0 text-emerald-600 group-open:rotate-180" />
              </summary>
              <p className="whitespace-pre-line px-5 pb-4 text-sm leading-relaxed text-gray-700 sm:px-6 sm:pb-5 sm:text-base">
                {faq.answer}
              </p>
            </details>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-10 sm:mt-12 text-center">
          <p className="text-base sm:text-lg text-gray-600 mb-4">
            {t.services.ctaSection.title}
          </p>
          <button
            type="button"
            onClick={onContactClick}
            className="inline-flex items-center bg-gradient-to-r from-emerald-600 to-teal-700 text-white px-6 sm:px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all text-sm sm:text-base"
          >
            {t.hero.cta1}
          </button>
        </div>
      </div>
    </section>
  );
}