import { useEffect, useState } from "react";
import { createPqcGeoCatalog, type PqcGeoCatalog, type RawGeoCatalog } from "@/lib/pqc-geo-catalog-core";

export const PQC_GEO_CATALOG_URL = "/pqc-index/geo-catalog.json";

let pending: Promise<PqcGeoCatalog> | null = null;

/** Fetches the minified catalogue once per page; keeps it out of the JS bundle. */
export function loadPqcGeoCatalog(): Promise<PqcGeoCatalog> {
  pending ??= fetch(PQC_GEO_CATALOG_URL)
    .then((r) => {
      if (!r.ok) throw new Error(`Catalog ${r.status}`);
      return r.json() as Promise<RawGeoCatalog>;
    })
    .then(createPqcGeoCatalog)
    .catch((err: unknown) => {
      pending = null;
      throw err;
    });
  return pending;
}

export function usePqcGeoCatalog(): PqcGeoCatalog | null {
  const [catalog, setCatalog] = useState<PqcGeoCatalog | null>(null);
  useEffect(() => {
    let alive = true;
    loadPqcGeoCatalog().then((c) => { if (alive) setCatalog(c); }, () => {});
    return () => { alive = false; };
  }, []);
  return catalog;
}
