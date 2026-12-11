// Server and test entry: bundles the full catalogue JSON. Browser components
// must use loadPqcGeoCatalog() from src/lib/pqc-geo-catalog-client.ts instead.
import rawCatalog from "./pqc-geo-catalog.json";
import { createPqcGeoCatalog, type RawGeoCatalog } from "@/lib/pqc-geo-catalog-core";

export { pqcGeoLevelLabels, type PqcGeoLevel, type PqcGeoUnit } from "@/lib/pqc-geo-catalog-core";

export const pqcGeoCatalog = createPqcGeoCatalog(rawCatalog as RawGeoCatalog);

export const pqcGeoCatalogMeta = pqcGeoCatalog.meta;
export const pqcCountries = pqcGeoCatalog.countries;
export const pqcSubnationalRegions = pqcGeoCatalog.regions;
export const pqcCountriesOrdered = pqcGeoCatalog.countriesOrdered;
export const {
  findGeoUnitByCode,
  findGeoUnitByMapCode,
  getAncestorChain,
  findNearestSupportedUnit,
  getSubnationalUnitsForCountry,
} = pqcGeoCatalog;
