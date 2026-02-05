export type Country = {
  code: string;
  name: string;
  officialName: string;
  region: string;
  subregion: string | null;
  population: number;
  flagUrl: string;
  flagAlt: string;
  languages: string[];
  currencies: string[];
};

type CountryApi = {
  cca3?: string;
  name?: {
    common?: string;
    official?: string;
  };
  translations?: {
    por?: {
      common?: string;
      official?: string;
    };
  };
  region?: string;
  subregion?: string;
  population?: number;
  flags?: {
    png?: string;
    svg?: string;
    alt?: string;
  };
  languages?: Record<string, string>;
  currencies?: Record<
    string,
    {
      name?: string;
      symbol?: string;
    }
  >;
};

const API_BASE_URL = "https://restcountries.com/v3.1";
const FIELDS =
  "cca3,name,translations,region,subregion,population,flags,languages,currencies";

const getPortugueseName = (country: CountryApi) =>
  country.translations?.por?.common ??
  country.name?.common ??
  "Nome indisponivel";

const getPortugueseOfficialName = (country: CountryApi) =>
  country.translations?.por?.official ??
  country.name?.official ??
  getPortugueseName(country);

const getLanguages = (country: CountryApi) =>
  Object.values(country.languages ?? {});

const getCurrencies = (country: CountryApi) => {
  const entries = Object.values(country.currencies ?? {});
  const names = entries.map((currency) => {
    if (!currency?.name) {
      return "";
    }

    if (currency.symbol) {
      return `${currency.name} (${currency.symbol})`;
    }

    return currency.name;
  });

  return names.filter(Boolean);
};

const mapCountry = (country: CountryApi): Country => {
  const flagUrl = country.flags?.png ?? country.flags?.svg ?? "";
  const fallbackAlt = country.name?.common
    ? `Bandeira de ${country.name.common}`
    : "Bandeira do pais";

  return {
    code: country.cca3 ?? "",
    name: getPortugueseName(country),
    officialName: getPortugueseOfficialName(country),
    region: country.region ?? "Nao informado",
    subregion: country.subregion ?? null,
    population: country.population ?? 0,
    flagUrl,
    flagAlt: country.flags?.alt ?? fallbackAlt,
    languages: getLanguages(country),
    currencies: getCurrencies(country),
  };
};

export async function getAllCountries(): Promise<Country[]> {
  const response = await fetch(`${API_BASE_URL}/all?fields=${FIELDS}`, {
    cache: "force-cache",
  });

  if (!response.ok) {
    throw new Error("Falha ao carregar a lista de paises.");
  }

  const data = (await response.json()) as CountryApi[];

  return data
    .map(mapCountry)
    .filter((country) => country.code)
    .sort((a, b) => a.name.localeCompare(b.name, "pt-BR"));
}

export async function getCountryByCode(
  code: string,
): Promise<Country | null> {
  const response = await fetch(
    `${API_BASE_URL}/alpha/${code}?fields=${FIELDS}`,
    {
      cache: "force-cache",
    },
  );

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Falha ao carregar o pais selecionado.");
  }

  const data = (await response.json()) as CountryApi | CountryApi[];
  const country = Array.isArray(data) ? data[0] : data;

  if (!country) {
    return null;
  }

  return mapCountry(country);
}
