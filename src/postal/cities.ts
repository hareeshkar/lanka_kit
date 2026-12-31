import { CITIES } from './data.js';
import { ALT_NAMES } from './alt-names.js';
import type { SriLankaCity } from './types.js';
import { getDistrictByName, getDistrictsByProvinceId } from './districts.js';

const sortByName = (cities: readonly SriLankaCity[]): SriLankaCity[] =>
  [...cities].sort((a, b) => a.name_en.localeCompare(b.name_en));

/**
 * Other English spellings for a town, such as "Negombo" for the register's "Negambo".
 * Empty for most towns. Search and `isListedCity` accept these.
 */
export const getCityAlternateNames = (city: SriLankaCity): string[] => [...(ALT_NAMES[city.id] ?? [])];

/** `query` must already be trimmed and lowercased. */
const nameIncludes = (city: SriLankaCity, query: string): boolean =>
  city.name_en.toLowerCase().includes(query) ||
  (ALT_NAMES[city.id]?.some((n) => n.toLowerCase().includes(query)) ?? false);

export const getAllCities = (): SriLankaCity[] => sortByName(CITIES);

export const getCitiesByDistrictId = (districtId: string): SriLankaCity[] =>
  sortByName(CITIES.filter((c) => c.district_id === districtId));

export const getCitiesByDistrictName = (districtNameEn: string): SriLankaCity[] => {
  const district = getDistrictByName(districtNameEn);
  if (!district) return [];
  return getCitiesByDistrictId(district.id);
};

export const getCitiesByProvinceId = (provinceId: string): SriLankaCity[] => {
  const districtIds = new Set(getDistrictsByProvinceId(provinceId).map((d) => d.id));
  return sortByName(CITIES.filter((c) => districtIds.has(c.district_id)));
};

export const searchCitiesInDistrict = (districtNameEn: string, query: string): SriLankaCity[] => {
  const trimmedQuery = query.trim().toLowerCase();
  const cities = getCitiesByDistrictName(districtNameEn);
  if (!trimmedQuery) return cities;
  return cities.filter((c) => nameIncludes(c, trimmedQuery));
};

/** Country-wide typeahead search, not scoped to a district. Matches name_en, an alternate spelling, or postcode. */
export const searchCities = (query: string, limit?: number): SriLankaCity[] => {
  const trimmedQuery = query.trim().toLowerCase();
  if (!trimmedQuery) {
    const all = sortByName(CITIES);
    return typeof limit === 'number' ? all.slice(0, limit) : all;
  }
  const matches = sortByName(
    CITIES.filter((c) => nameIncludes(c, trimmedQuery) || c.postcode.includes(trimmedQuery)),
  );
  return typeof limit === 'number' ? matches.slice(0, limit) : matches;
};

export const getCityById = (id: string): SriLankaCity | undefined =>
  CITIES.find((c) => c.id === id);

export const getCitiesByPostcode = (postcode: string): SriLankaCity[] =>
  sortByName(CITIES.filter((c) => c.postcode === postcode.trim()));
