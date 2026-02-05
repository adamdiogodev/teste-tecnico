import CountriesExplorer from "@/components/CountriesExplorer";
import { getAllCountries } from "@/lib/countries";

export const revalidate = 86400;

export default async function Home() {
  const countries = await getAllCountries();

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-8">
          <span className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
            Catalogo
          </span>
          <h1 className="text-3xl font-semibold text-slate-900">
            Explore paises do mundo
          </h1>
          <p className="max-w-2xl text-sm text-slate-600">
            Descubra detalhes sobre cada pais, filtre por continente e idioma
            ou encontre rapidamente pelo nome.
          </p>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10">
        <CountriesExplorer countries={countries} />
      </main>
    </div>
  );
}
