export default function NotFound() {
  return (
    <main className="mx-auto max-w-xl px-6 py-24 text-gray-900">
      <p className="font-semibold text-emerald-800">Travel Maximizers · 404</p>
      <h1 className="mt-3 text-4xl font-bold">Página no encontrada</h1>
      <p className="mt-4">This page could not be found. Diese Seite wurde nicht gefunden.</p>
      <nav className="mt-6 flex gap-4" aria-label="Idiomas">
        <a className="underline" href="/" hrefLang="es">Español</a>
        <a className="underline" href="/en" hrefLang="en">English</a>
        <a className="underline" href="/de" hrefLang="de">Deutsch</a>
      </nav>
    </main>
  );
}
