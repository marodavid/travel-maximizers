import test from 'node:test';
import assert from 'node:assert/strict';
import React from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { createServer } from 'vite';
import { getConsultancySchema } from '../src/utils/schema.js';

test('planning, pricing, FAQs, forms and structured data stay aligned across all locales', async () => {
  const vite = await createServer({ server: { middlewareMode: true, hmr: false }, appType: 'custom' });
  try {
    const { default: translations } = await vite.ssrLoadModule('/src/translations.jsx');
    const { default: Planning, SampleItinerary } = await vite.ssrLoadModule('/src/components/sections/PlanningSection.jsx');
    const { default: Services } = await vite.ssrLoadModule('/src/components/sections/ServicesSection.jsx');
    const { default: FAQ } = await vite.ssrLoadModule('/src/components/sections/FAQSection.jsx');
    const { default: Form } = await vite.ssrLoadModule('/src/components/layout/ContactFormModal.jsx');
    const { default: Hero } = await vite.ssrLoadModule('/src/components/sections/HeroSection.jsx');
    const render = (component, props) => renderToStaticMarkup(React.createElement(component, props));
    for (const [language, t] of Object.entries(translations)) {
      const props = { t, onContactClick() {} };
      const hero = render(Hero, props);
      const planning = render(Planning, props);
      const example = render(SampleItinerary, props);
      const services = render(Services, props);
      const faq = render(FAQ, props);
      const intro = render(Form, { t, mode: 'intro' });
      const advisory = render(Form, { t, mode: 'advisory' });
      const schema = getConsultancySchema(language, t);
      assert.match(hero, /href="#como-funciona"/);
      assert.equal((hero.match(/<h1 /g) || []).length, 1);
      assert.equal(t.process.steps.length, 4);
      assert.ok(t.process.steps.every(step => planning.includes(step.title)));
      assert.ok(planning.includes(t.process.youDoTitle));
      assert.ok(example.includes(t.sample.eyebrow));
      assert.equal(t.sample.stops.length, 3);
      assert.ok(t.sample.stops.every(stop => example.includes(stop.title)));
      assert.ok(example.indexOf('Shibuya Sky') < example.indexOf(t.sample.stops[1].title));
      assert.ok(example.indexOf(t.sample.stops[1].title) < example.indexOf(t.sample.stops[2].title));
      assert.match(example, /<time dateTime="10:30"/i);
      for (const reference of ['E22', 'E24', 'Z03', 'Z01', 'B6', '1F', 'F16', 'F15', 'Cat Street']) {
        assert.ok(example.includes(reference), `missing ${reference} in ${language}`);
      }
      assert.match(example, /https:\/\/www\.meijijingu\.or\.jp\/en\/opening\//);

      assert.ok(services.includes(t.services.consulting.highlight));
      assert.ok(services.includes(t.services.consulting.savingsMessage));
      assert.ok(services.includes(`${t.services.consulting.highlight}</p><p `));
      assert.match(services, /<p [^>]+data-pricing-savings="true">/);

      assert.ok(services.includes(t.services.consulting.weekendOffer));
      assert.ok(faq.includes(t.faq.q9));
      assert.ok(faq.indexOf(t.faq.q2) < faq.indexOf(t.faq.q9));
      assert.ok(faq.indexOf(t.faq.q9) < faq.indexOf(t.faq.q3));
      assert.ok(faq.indexOf(t.faq.q0) < faq.indexOf(t.faq.q1));
      assert.ok(faq.includes(t.faq.q5));
      assert.ok(faq.includes(t.faq.a0.split('\n\n')[0]));
      assert.match(planning, /WhatsApp/);
      assert.match(services, /WhatsApp/);
      assert.equal(t.services.advisory.summaryFeatures.some(feature => feature.includes('WhatsApp')), false);
      assert.ok(intro.includes(t.form.title) && intro.includes(t.form.submit));
      assert.ok(advisory.includes(t.form.advisoryTitle) && advisory.includes(t.form.advisorySubmit));
      assert.equal(schema['@graph'][0]['@type'], 'Organization');
      assert.equal(schema['@graph'].filter(node => node['@type'] === 'Service').length, 2);
      assert.equal(schema['@graph'].find(node => node['@type'] === 'WebPage').inLanguage, language);
      assert.ok(faq.includes(t.faq.a9));
      assert.ok(faq.includes(t.faq.a5));
    }
  } finally {
    await vite.close();
  }
});
