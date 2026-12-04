import { ArrowDown, ArrowRight } from 'lucide-react';

export default function HeroSection({ t, onContactClick }) {
  return (
    <section id="inicio" aria-labelledby="hero-heading" className="bg-gradient-to-br from-emerald-50 to-teal-50 pt-16">
      <div className="mx-auto grid max-w-7xl items-center gap-8 px-4 py-10 sm:px-6 sm:py-14 lg:grid-cols-[1.25fr_1fr] lg:gap-14 lg:px-8 lg:py-20">
        <div>
          <p className="mb-3 text-base font-semibold leading-relaxed text-emerald-800 sm:text-lg">{t.hero.tagline}</p>
          <h1 id="hero-heading" className="text-4xl font-bold leading-tight tracking-tight text-gray-900 sm:text-5xl xl:text-6xl">
            {t.hero.title1}
            <span className="block text-emerald-800">{t.hero.title2}</span>
          </h1>
          <p className="mt-5 max-w-xl leading-relaxed text-gray-700 sm:text-lg">{t.hero.description}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <button type="button" onClick={onContactClick} className="inline-flex items-center gap-2 rounded-full bg-emerald-800 px-5 py-3 font-semibold text-white hover:bg-emerald-900 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-800">
              {t.hero.cta1}<ArrowRight aria-hidden="true" size={18} />
            </button>
            <a href="#como-funciona" className="inline-flex items-center gap-2 rounded-full border border-emerald-700 px-5 py-3 font-semibold text-emerald-900 hover:bg-emerald-100">
              {t.hero.cta2}<ArrowDown aria-hidden="true" size={18} />
            </a>
          </div>
        </div>
        <figure className="overflow-hidden rounded-3xl bg-emerald-100">
          <img
            src="/images/laura-david-tailandia-640.webp"
            srcSet="/images/laura-david-tailandia-640.webp 640w, /images/laura-david-tailandia-1200.webp 1200w"
            sizes="(min-width: 1280px) 515px, (min-width: 1024px) 42vw, calc(100vw - 32px)"
            width="640" height="480" alt={t.heroPhoto} fetchpriority="high"
            className="aspect-[4/3] w-full object-cover"
          />
          <figcaption className="px-4 py-2 text-sm text-emerald-950">{t.heroPhoto}</figcaption>
        </figure>
      </div>
    </section>
  );
}
