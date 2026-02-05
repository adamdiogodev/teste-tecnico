import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getCountryByCode } from "@/lib/countries";
import { formatList, formatPopulation } from "@/lib/format";

type CountryPageProps = {
  params: Promise<{ code: string }>;
};

export const revalidate = 86400;

export default async function CountryPage({ params }: CountryPageProps) {
  const { code } = await params;
  const country = await getCountryByCode(code);

  if (!country) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between gap-4 px-4 py-6">
          <div>
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Detalhes
            </span>
            <h1 className="text-2xl font-semibold text-slate-900">
              {country.name}
            </h1>
          </div>
          <Link
            href="/"
            className="rounded-full border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-300 hover:text-slate-900"
          >
            Voltar
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-10">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="relative aspect-[4/3] bg-slate-100">
              {country.flagUrl ? (
                <Image
                  src={country.flagUrl}
                  alt={country.flagAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-slate-500">
                  Sem bandeira
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-400">
                Nome oficial
              </p>
              <p className="mt-2 text-2xl font-semibold text-slate-900">
                {country.officialName}
              </p>
            </div>

            <dl className="grid gap-4 rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-700 shadow-sm">
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Populacao
                </dt>
                <dd className="mt-1 text-lg font-semibold text-slate-900">
                  {formatPopulation(country.population)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Moeda
                </dt>
                <dd className="mt-1 text-base text-slate-800">
                  {formatList(country.currencies)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Linguas
                </dt>
                <dd className="mt-1 text-base text-slate-800">
                  {formatList(country.languages)}
                </dd>
              </div>
              <div>
                <dt className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
                  Regiao
                </dt>
                <dd className="mt-1 text-base text-slate-800">
                  {country.region}
                  {country.subregion ? ` / ${country.subregion}` : ""}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </main>
    </div>
  );
}
