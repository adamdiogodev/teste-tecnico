"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

import type { Country } from "@/lib/countries";

const REGIONS = [
  "Africa",
  "Americas",
  "Antarctic",
  "Asia",
  "Europe",
  "Oceania",
];

type CountriesExplorerProps = {
  countries: Country[];
};

export default function CountriesExplorer({
  countries,
}: CountriesExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedRegions, setSelectedRegions] = useState<string[]>([]);
  const [selectedLanguage, setSelectedLanguage] = useState("");

  const availableRegions = useMemo(() => {
    const available = new Set(
      countries.map((country) => country.region).filter(Boolean),
    );
    return REGIONS.filter((region) => available.has(region));
  }, [countries]);

  const languages = useMemo(() => {
    const available = new Set<string>();
    countries.forEach((country) => {
      country.languages.forEach((language) => available.add(language));
    });

    return Array.from(available).sort((a, b) => a.localeCompare(b, "pt-BR"));
  }, [countries]);

  const filteredCountries = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();

    return countries.filter((country) => {
      const matchesName =
        !normalizedQuery ||
        country.name.toLowerCase().includes(normalizedQuery) ||
        country.officialName.toLowerCase().includes(normalizedQuery);

      const matchesRegion =
        selectedRegions.length === 0 ||
        selectedRegions.includes(country.region);

      const matchesLanguage =
        !selectedLanguage || country.languages.includes(selectedLanguage);

      return matchesName && matchesRegion && matchesLanguage;
    });
  }, [countries, query, selectedRegions, selectedLanguage]);

  const hasFilters =
    query.trim().length > 0 ||
    selectedRegions.length > 0 ||
    selectedLanguage.length > 0;

  const toggleRegion = (region: string) => {
    setSelectedRegions((previous) =>
      previous.includes(region)
        ? previous.filter((item) => item !== region)
        : [...previous, region],
    );
  };

  const handleClearFilters = () => {
    setQuery("");
    setSelectedRegions([]);
    setSelectedLanguage("");
  };

  return (
    <div className="flex flex-col gap-8 lg:flex-row">
      <aside className="w-full lg:max-w-xs">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-slate-900">Filtros</h2>
            {hasFilters ? (
              <button
                type="button"
                onClick={handleClearFilters}
                className="text-sm font-medium text-slate-600 transition hover:text-slate-900"
              >
                Limpar
              </button>
            ) : null}
          </div>

          <div className="mt-5 space-y-6">
            <div>
              <label
                htmlFor="search"
                className="text-sm font-semibold text-slate-700"
              >
                Buscar por nome
              </label>
              <input
                id="search"
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Digite o nome do pais"
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-slate-400"
              />
            </div>

            <fieldset>
              <legend className="text-sm font-semibold text-slate-700">
                Continentes
              </legend>
              <div className="mt-3 grid grid-cols-2 gap-2">
                {availableRegions.map((region) => (
                  <label
                    key={region}
                    className="flex items-center gap-2 text-sm text-slate-700"
                  >
                    <input
                      type="checkbox"
                      checked={selectedRegions.includes(region)}
                      onChange={() => toggleRegion(region)}
                      className="h-4 w-4 rounded border-slate-300 text-slate-900"
                    />
                    {region}
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <label
                htmlFor="language"
                className="text-sm font-semibold text-slate-700"
              >
                Idioma
              </label>
              <select
                id="language"
                value={selectedLanguage}
                onChange={(event) => setSelectedLanguage(event.target.value)}
                className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 outline-none transition focus:border-slate-400"
              >
                <option value="">Todos</option>
                {languages.map((language) => (
                  <option key={language} value={language}>
                    {language}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </aside>

      <section className="flex-1">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-xl font-semibold text-slate-900">
            Paises encontrados
          </h2>
          <span className="text-sm text-slate-600">
            {filteredCountries.length} resultados
          </span>
        </div>

        {filteredCountries.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-200 bg-white p-10 text-center text-sm text-slate-500">
            Nenhum pais encontrado. Tente ajustar os filtros.
          </div>
        ) : (
          <ul className="mt-6 grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
            {filteredCountries.map((country) => (
              <li key={country.code}>
                <Link
                  href={`/pais/${country.code}`}
                  className="group block overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative h-36 bg-slate-100">
                    {country.flagUrl ? (
                      <Image
                        src={country.flagUrl}
                        alt={country.flagAlt}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
                      />
                    ) : (
                      <div className="flex h-full items-center justify-center text-xs text-slate-500">
                        Sem bandeira
                      </div>
                    )}
                  </div>
                  <div className="p-4">
                    <h3 className="text-lg font-semibold text-slate-900">
                      {country.name}
                    </h3>
                    <p className="text-sm text-slate-600">{country.region}</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
