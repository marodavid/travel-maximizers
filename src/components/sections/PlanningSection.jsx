import { ArrowRight, Check, Compass, Footprints, MapPin, MessageCircle, Sun, Train, Trees, Utensils } from 'lucide-react';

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

const dayIcons = [Sun, Utensils, Trees];
const lineBadges = { E: 'bg-fuchsia-800', Z: 'bg-violet-800', F: 'bg-amber-900' };

function MetroRoute({ route }) {
  return (
    <div className="mt-4 rounded-xl border border-stone-200 bg-stone-50 p-4">
      <p className="flex items-center gap-2 text-sm font-bold text-stone-900">
        <Train aria-hidden="true" size={17} /> {route.label}
      </p>
      <ol className="mt-3 space-y-3">
        {route.legs.map(({ line, name, stations, direction }) => (
          <li key={line} className="flex items-start gap-3 text-sm leading-relaxed">
            <span className={`mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold text-white ${lineBadges[line]}`}>{line}</span>
            <div className="min-w-0">
              <p className="font-semibold text-stone-900">{name} <span className="font-normal text-stone-700">· {direction}</span></p>
              <p className="text-stone-700">{stations}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

export function SampleItinerary({ t }) {
  const { sample } = t;
  return (
    <section id="ejemplo" aria-labelledby="sample-title" className="scroll-mt-20 bg-white px-4 py-12 sm:px-6 lg:py-16">
      <article className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-stone-200 bg-stone-50 shadow-sm">
        <header className="bg-gradient-to-br from-emerald-950 to-teal-900 px-6 py-8 text-white sm:px-10 sm:py-10">
          <p className="mb-3 flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-emerald-100">
            <Compass aria-hidden="true" size={18} className="shrink-0" /> {sample.eyebrow}
          </p>
          <h2 id="sample-title" className="text-3xl font-bold tracking-tight sm:text-4xl">{sample.title}</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-emerald-100 sm:text-base">{sample.description}</p>
        </header>
        <div className="px-4 py-6 sm:px-8 sm:py-8">
          <ol className="relative space-y-4 before:absolute before:inset-y-5 before:left-[15px] before:w-px before:bg-emerald-200 sm:space-y-5 sm:before:left-[19px]">
            {sample.stops.map(({ period, title, time, description, route, detail, noteLink, extra }, index) => {
              const Icon = dayIcons[index];
              return (
                <li key={period} className="relative grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-3 sm:grid-cols-[2.5rem_minmax(0,1fr)] sm:gap-4">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-800 text-white ring-4 ring-stone-50 sm:h-10 sm:w-10"><Icon aria-hidden="true" size={17} /></span>
                  <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5">
                    <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                      <p className="text-xs font-bold uppercase tracking-wider text-emerald-800">{period}</p>
                      {time && <time dateTime={time} className="rounded-full bg-emerald-100 px-2.5 py-0.5 text-xs font-bold text-emerald-950">{time}</time>}
                    </div>
                    <h3 className="mt-1 text-xl font-bold text-stone-950">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-700">{description}{noteLink && <> <a href={noteLink.href} className="font-semibold text-emerald-800 underline underline-offset-2">{noteLink.label}</a></>}</p>
                    {route && <MetroRoute route={route} />}
                    {detail && <div className="mt-4 flex items-start gap-2 text-sm leading-relaxed text-stone-700">
                      <MapPin aria-hidden="true" size={17} className="mt-0.5 shrink-0 text-emerald-800" />
                      <p><strong className="text-stone-900">{detail.label}:</strong>{' '}{detail.text}</p>
                    </div>}
                    {extra && <aside className="mt-4 flex items-start gap-2 rounded-xl bg-emerald-50 p-3 text-sm leading-relaxed text-emerald-950">
                      <Footprints aria-hidden="true" size={17} className="mt-0.5 shrink-0" />
                      <p><strong>{extra.label}:</strong>{' '}{extra.text}</p>
                    </aside>}
                  </div>
                </li>
              );
            })}
          </ol>
        </div>
      </article>
    </section>
  );
}
