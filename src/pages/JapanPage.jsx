import { useState } from 'react';
import { languages, paths } from '../utils/routes';
import translations from '../translations';
import { japanCopy } from './japanCopy';
import { SampleItinerary } from '../components/sections/PlanningSection';
import ContactFormModal from '../components/layout/ContactFormModal';

export default function JapanPage({ language }) {
  const [formMode, setFormMode] = useState(null);
  const t = translations[language];
  const copy = japanCopy[language];
  const titleClass = 'mt-8 text-2xl font-bold text-gray-900 sm:text-3xl';
  return (
    <div className="min-h-screen bg-white text-gray-800">
      <header className="border-b border-emerald-100 bg-white">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-3 px-5 py-5">
          <a className="text-xl font-bold text-emerald-800" href={paths.home[language]}>Travel Maximizers</a>
          <nav className="flex flex-wrap gap-3 text-sm" aria-label={copy.variants}>
            {languages.map(({ code, name }) => (
              <a key={code} href={paths.japan[code]} hrefLang={code} lang={code} aria-current={code === language ? 'page' : undefined} className="text-emerald-900 underline underline-offset-4">{name}</a>
            ))}
          </nav>
        </div>
      </header>
      <main>
        <section className="mx-auto max-w-4xl px-6 pb-3 pt-10 sm:px-8 sm:pt-14">
          <h1 className="text-4xl font-bold tracking-tight text-gray-950 sm:text-5xl">{copy.heading}</h1>
          <p className="mt-4 max-w-3xl text-lg leading-relaxed">{copy.intro}</p>
          <h2 className={titleClass}>{copy.choices}</h2>
          <div className="mt-4 grid gap-4 sm:grid-cols-3">
            {copy.tips.map(([heading, detail]) => (
              <div key={heading} className="rounded-2xl bg-emerald-50 p-4">
                <h3 className="font-bold text-emerald-950">{heading}</h3>
                <p className="mt-2 leading-relaxed">{detail}</p>
              </div>
            ))}
          </div>
        </section>
        <SampleItinerary t={t} />
        <section className="mx-auto max-w-4xl px-6 pb-12 sm:px-8">
          <h2 className={titleClass}>{copy.deliverable}</h2>
          <p className="mt-3 max-w-3xl leading-relaxed">{copy.support}</p>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <button type="button" className="rounded-full bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-900" onClick={() => setFormMode('intro')}>{t.hero.cta1}</button>
            <a className="font-semibold text-emerald-800 underline underline-offset-4" href={paths.home[language] + '#servicios'}>{copy.back}</a>
          </div>
        </section>
      </main>
      <ContactFormModal mode={formMode} onClose={() => setFormMode(null)} t={t} />
    </div>
  );
}
