import type { SriLankaCity } from './types.js';
/**
 * Other English spellings for a town, such as "Negombo" for the register's "Negambo".
 * Empty for most towns. Search and `isListedCity` accept these. Some are
 * spellings (including misprints) from version 1.0.0, kept so stored values still match,
 * so do not show them to users as official names.
 */
export declare const getCityAlternateNames: (city: SriLankaCity) => string[];
export declare const getAllCities: () => SriLankaCity[];
export declare const getCitiesByDistrictId: (districtId: string) => SriLankaCity[];
export declare const getCitiesByDistrictName: (districtNameEn: string) => SriLankaCity[];
export declare const getCitiesByProvinceId: (provinceId: string) => SriLankaCity[];
export declare const searchCitiesInDistrict: (districtNameEn: string, query: string) => SriLankaCity[];
/** Country-wide typeahead search, not scoped to a district. Matches name_en, an alternate spelling, or postcode. */
export declare const searchCities: (query: string, limit?: number) => SriLankaCity[];
export declare const getCityById: (id: string) => SriLankaCity | undefined;
export declare const getCitiesByPostcode: (postcode: string) => SriLankaCity[];
