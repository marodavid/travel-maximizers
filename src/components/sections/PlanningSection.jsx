import { ArrowRight, Check, Compass, MessageCircle } from 'lucide-react';

export default function PlanningSection({ t }) {
  const { process } = t;
  return (
    <section id="como-funciona" aria-labelledby="process-title" className="scroll-mt-20 bg-white px-4 py-14 sm:px-6 lg:py-20">
      <div className="mx-auto max-w-6xl">
        <h2 id="process-title" className="text-center text-3xl font-bold text-gray-900 sm:text-4xl">{process.title}</h2>
        <p className="mx-auto mt-3 max-w-2xl text-center text-gray-700">{process.subtitle}</p>
        <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {process.steps.map(({ title, description }, index) => (
            <li key={title} className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
              <span aria-hidden="true" className="mb-4 inline-flex h-9 w-9 items-center justify-center rounded-full bg-emerald-800 font-semibold text-white">{index + 1}</span>
              <h3 className="text-lg font-bold text-gray-900">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-700">{description}</p>
            </li>
          ))}
        </ol>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {[[Check, process.weDoTitle, process.weDo], [ArrowRight, process.youDoTitle, process.youDo]].map(([Icon, title, description]) => (
            <div key={title} className="flex items-start gap-3 rounded-xl border border-gray-200 p-5">
              <Icon aria-hidden="true" className="mt-1 shrink-0 text-emerald-800" size={20} />
              <div>
                <h3 className="font-bold text-gray-900">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-gray-700">{description}</p>
              </div>
            </div>
          ))}
        </div>
        <aside className="mt-4 flex items-start gap-3 rounded-xl bg-emerald-50 p-5">
          <MessageCircle aria-hidden="true" className="mt-1 shrink-0 text-emerald-800" size={20} />
          <div>
            <h3 className="font-bold text-gray-900">{process.supportTitle}</h3>
            <p className="mt-1 text-sm leading-relaxed text-gray-700">{process.support}</p>
          </div>
        </aside>
      </div>
    </section>
  );
}

export function SampleItinerary({ t }) {
  const { sample } = t;
  return (
    <section id="ejemplo" aria-labelledby="sample-title" className="scroll-mt-20 bg-white px-4 py-12 sm:px-6 lg:py-16">
      <article className="mx-auto max-w-5xl rounded-3xl bg-emerald-950 px-6 py-8 text-white sm:px-10 sm:py-10">
        <div className="mb-3 flex items-center gap-2 text-sm font-semibold text-emerald-200">
          <Compass aria-hidden="true" size={18} /> {sample.eyebrow}
        </div>
        <h2 id="sample-title" className="text-2xl font-bold sm:text-3xl">{sample.title}</h2>
        <p className="mt-2 text-emerald-100">{sample.description}</p>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {sample.items.map(item => <li key={item} className="rounded-xl border border-emerald-700 px-4 py-3 text-sm leading-relaxed">{item}</li>)}
        </ul>
      </article>
    </section>
  );
}
