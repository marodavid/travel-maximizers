import { getFaqs } from '../../utils/faq';
import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { trackFAQClick } from '../../utils/analytics';
/**
 * FAQSection Component - Preguntas Frecuentes
 * 
 * CORRECCIONES APLICADAS:
 * - ✅ Eliminado schema microdata (itemScope, itemProp) para evitar duplicación
 * - ✅ Schema.org ahora solo en SchemaOrg.jsx (JSON-LD - formato preferido por Google)
 * - ✅ Validación de FAQs para evitar undefined/null
 * - ✅ Google Analytics tracking agregado
 * 
 * Beneficios SEO:
 * - Featured Snippets eligibility (Google Position 0)
 * - "People Also Ask" optimization
 * - Aumenta tiempo en página
 * - Reduce bounce rate
 * - Long-tail keywords optimization
 * - Schema.org FAQPage (en SchemaOrg component via JSON-LD)
 * 
 * @param {Object} props
 * @param {Object} props.t - Traducciones del idioma actual desde translations.jsx
 */
export default function FAQSection({ t, onContactClick }) {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFAQ = (index) => {
    // Track FAQ clicks (si está abriendo, no cerrando)
    if (openIndex !== index) {
      const question = faqs[index]?.question || '';
      trackFAQClick(index + 1, question);
    }
    
    setOpenIndex(openIndex === index ? null : index);
  };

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

        {/* FAQ Items - SIN schema microdata (evita duplicación) */}
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <article 
              key={index}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-200"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-5 sm:px-6 py-4 sm:py-5 text-left flex justify-between items-start gap-4 hover:bg-gray-50 transition-colors duration-150 rounded-lg"
                aria-expanded={openIndex === index}
                aria-controls={`faq-answer-${index}`}
              >
                <h3 
                  className="text-base sm:text-lg font-semibold text-gray-900 pr-4 flex-1"
                >
                  {faq.question}
                </h3>
                <span className="flex-shrink-0 text-emerald-600">
                  {openIndex === index ? (
                    <ChevronUp size={24} aria-hidden="true" />
                  ) : (
                    <ChevronDown size={24} aria-hidden="true" />
                  )}
                </span>
              </button>

              {openIndex === index && (
                <div 
                  id={`faq-answer-${index}`}
                  className="px-5 sm:px-6 pb-4 sm:pb-5 pt-0"
                >
                  <p className="whitespace-pre-line text-sm sm:text-base text-gray-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </article>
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