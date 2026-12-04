import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { loadEmailJS } from '../../utils/emailjs';

export default function ContactFormModal({ mode, onClose, t }) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    whatsapp: '',
    dream: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitState, setSubmitState] = useState(null);
  const panel = useRef(null);
  const closeButton = useRef(null);
  const isAdvisory = mode === 'advisory';

  useEffect(() => {
    if (!mode) return;
    const previouslyFocused = document.activeElement;
    closeButton.current?.focus();
    return () => previouslyFocused?.focus();
  }, [mode]);

  const handleKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault();
      handleClose();
    }
    if (event.key !== 'Tab') return;
    const focusable = panel.current?.querySelectorAll('button:not(:disabled), input, textarea, a[href]');
    if (!focusable?.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitState(null);
    
    try {
      // Configuración de EmailJS
      const serviceID = 'service_jj938fo';
      const templateID = 'template_682geyg';
      const publicKey = 'NoLb_T8VJzvbVkLvt';

      // Parámetros del template
      const templateParams = {
        from_name: formData.name,
        from_email: formData.email,
        whatsapp: formData.whatsapp || 'No proporcionado',
        dream_trip: (isAdvisory ? t.form.advisoryTitle : t.form.title) + "\n\n" + formData.dream,
        to_email: 'travelmaximizers@gmail.com',
        reply_to: formData.email
      };

      // Enviar email usando EmailJS
      const emailjs = await loadEmailJS();
      const response = await emailjs.send(
        serviceID,
        templateID,
        templateParams,
        { publicKey }
      );

      if (response.status !== 200) throw new Error('Unexpected request status');
      setSubmitState('success');
      setFormData({ name: '', email: '', whatsapp: '', dream: '' });
    } catch (error) {
      console.error('Error al enviar el formulario:', error);
      setSubmitState('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClose = () => {
    if (isSubmitting) return;
    setSubmitState(null);
    onClose();
  };

  // No renderizar si no está abierto
  if (!mode) return null;

  return (
    <div 
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={handleClose}
      onKeyDown={handleKeyDown}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      aria-describedby="modal-description"
    >
      <div 
        ref={panel}
        className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-gradient-to-r from-emerald-600 to-teal-700 text-white p-6 rounded-t-2xl">
          <div className="flex justify-between items-start">
            <div>
              <h3 id="modal-title" className="text-2xl font-bold mb-2">
                {isAdvisory ? t.form.advisoryTitle : t.form.title}
              </h3>
              <p id="modal-description" className="text-emerald-100 text-sm">
                {isAdvisory ? t.form.advisorySubtitle : t.form.subtitle}
              </p>
            </div>
            <button 
              ref={closeButton}
              type="button"
              onClick={handleClose}
              className="text-white hover:bg-white/20 p-2 rounded-full transition-colors"
              aria-label={t.form.close}
            >
              <X size={24} />
            </button>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          {/* Success/Error Message */}
          {submitState && (
            <div 
              className="bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-3 rounded-lg"
              role="alert"
            >
              {submitState === "error" ? t.form.errorMessage : isAdvisory ? t.form.advisorySuccess : t.form.successMessage}
            </div>
          )}

          {/* Name Field */}
          <div>
            <label 
              htmlFor="name" 
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              {t.form.name} <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              required
              placeholder={t.form.namePlaceholder}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          {/* Email Field */}
          <div>
            <label 
              htmlFor="email" 
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              {t.form.email} <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              required
              placeholder={t.form.emailPlaceholder}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          {/* WhatsApp Field */}
          <div>
            <label 
              htmlFor="whatsapp" 
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              {t.form.whatsapp}
            </label>
            <input
              type="tel"
              id="whatsapp"
              name="whatsapp"
              value={formData.whatsapp}
              onChange={handleInputChange}
              placeholder={t.form.whatsappPlaceholder}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
            />
          </div>

          {/* Dream Trip Field */}
          <div>
            <label 
              htmlFor="dream" 
              className="block text-sm font-semibold text-gray-700 mb-2"
            >
              {t.form.dream} <span className="text-red-500">*</span>
            </label>
            <textarea
              id="dream"
              name="dream"
              value={formData.dream}
              onChange={handleInputChange}
              required
              rows="5"
              placeholder={t.form.dreamPlaceholder}
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all resize-none"
            />
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              disabled={isSubmitting || submitState === "success"}
              className="flex-1 bg-gradient-to-r from-emerald-600 to-teal-700 text-white px-6 py-3 rounded-full font-semibold hover:shadow-lg transform hover:-translate-y-1 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              {isSubmitting ? t.form.submitting : isAdvisory ? t.form.advisorySubmit : t.form.submit}
            </button>
            <button
              type="button"
              onClick={handleClose}
              className="px-6 py-3 border-2 border-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-50 transition-colors"
            >
              {t.form.close}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}