import { City } from "country-state-city";

export function searchCitiesForCountry(
  countryCode: string,
  query: string,
  limit = 60
) {
  if (!countryCode || query.trim().length < 2) return [];
  const all = City.getCitiesOfCountry(countryCode);
  if (!all?.length) return [];
  const lower = query.trim().toLowerCase();
  const out: typeof all = [];
  for (const c of all) {
    if (c.name.toLowerCase().includes(lower)) {
      out.push(c);
      if (out.length >= limit) break;
    }
  }
  return out;
}
