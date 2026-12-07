import { useState } from 'react';
import translations from '../translations';
import Header from './layout/Header';
import Footer from './layout/Footer';
import ContactFormModal from './layout/ContactFormModal';
import HeroSection from './sections/HeroSection';
import AboutSection from './sections/AboutSection';
import PlanningSection, { SampleItinerary } from './sections/PlanningSection';
import ServicesSection from './sections/ServicesSection';
import DestinationsSection from './sections/DestinationsSection';
import FAQSection from './sections/FAQSection';
import CTASection from './sections/CTASection';

export default function TravelMaximizers({ language }) {
  const [formMode, setFormMode] = useState(null);
  const openForm = (mode) => setFormMode(mode === 'advisory' ? mode : 'intro');
  const closeForm = () => setFormMode(null);
  const t = translations[language];

  return (
    <div className="min-h-screen bg-white">
      <Header t={t} language={language} />
      <main>
        <HeroSection t={t} onContactClick={openForm} />
        <PlanningSection t={t} />
        <ServicesSection t={t} onContactClick={openForm} />
        <SampleItinerary t={t} />
        <AboutSection t={t} language={language} onContactClick={openForm} />
        <DestinationsSection t={t} onContactClick={openForm} />
        <FAQSection t={t} onContactClick={openForm} />
        <CTASection t={t} onContactClick={openForm} />
      </main>
      <Footer t={t} onContactClick={openForm} />
      <ContactFormModal mode={formMode} onClose={closeForm} t={t} />
    </div>
  );
}
