import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { QueryClient } from "@tanstack/react-query";
import { createRouter, rootRouteId } from "@tanstack/react-router";
import { describe, expect, it } from "vitest";
import {
  findGeoUnitByCode,
  pqcCountries,
  pqcGeoCatalogMeta,
  pqcSubnationalRegions,
} from "@/content/pqc-geo-catalog";
import {
  getPqcRegion,
  pqcDatasetMeta,
  pqcGlobalStats,
  pqcRegions,
} from "@/content/pqc-index";
import {
  computeConfidence95,
  computeProjectedTargetMoe95,
  computeTargetSampleSize,
} from "@/lib/pqc-stats";
import {
  buildTalvaRegionRequestPayload,
  DEFAULT_TALVA_PQC_FORM_SUBMIT_URL,
  regionRequestSchema,
} from "@/lib/pqc-request";
import { routeTree } from "@/routeTree.gen";

const sitemap = readFileSync(
  resolve(__dirname, "../../public/sitemap.xml"),
  "utf8",
);
const llms = readFileSync(resolve(__dirname, "../../public/llms.txt"), "utf8");
const rawJson = readFileSync(
  resolve(__dirname, "../content/pqc-index-data.json"),
  "utf8",
);
const rawGeoCatalog = readFileSync(
  resolve(__dirname, "../content/pqc-geo-catalog.json"),
  "utf8",
);

describe("PQC Readiness Index dataset & privacy", () => {
  it("loads all 33 verified Sweden v4 regional editions with strict partial sampling & aggregate-only verification", () => {
    expect(pqcDatasetMeta.aggregateOnlyVerified).toBe(true);
    expect(pqcRegions).toHaveLength(33);
    expect(pqcGlobalStats).toMatchObject({
      totalRegions: 33,
      totalHomepages: 9048,
      totalOperational: 3826,
      totalEndpoints: 12874,
    });
    for (const r of pqcRegions) {
      expect(r.samplingMetadata.samplingMethod).toBe("stratified_probability");
      expect(
        r.samplingMetadata.sampledN / r.samplingMetadata.frameSizeN,
      ).toBeLessThanOrEqual(0.7001);
      expect(r.samplingMetadata.sampledN).toBeGreaterThanOrEqual(50);
    }
  });

  it("never leaks individual organization domains, registry IDs, or endpoint rows in public dataset JSON", () => {
    expect(rawJson).not.toContain('"endpoints"');
    expect(rawJson).not.toContain('"probed_host"');
    expect(rawJson).not.toContain('"registry_id"');
    expect(rawJson).not.toContain('"org_name"');
    expect(rawJson).not.toContain("sparbankenskane.se");
    expect(rawJson).not.toContain("axis.com");
    expect(rawJson).not.toContain("malmo.se");
    for (const r of pqcRegions) {
      expect(
        r.samplingMetadata.cohortFingerprint.length,
        r.slug,
      ).toBeGreaterThanOrEqual(16);
    }
  });

  it("includes Sweden & Skåne stratified probability datasets and neutral SV/EN press charts on disk", () => {
    const skane = getPqcRegion("se224-skane-lan");
    expect(skane).toBeDefined();
    expect(skane?.hasDualLayer).toBe(true);
    expect(skane?.samplingMetadata.samplingMethod).toBe(
      "stratified_probability",
    );
    expect(skane?.samplingMetadata.sampledN).toBe(500);
    expect(skane?.summary.reachable).toBeGreaterThanOrEqual(450);
    expect(skane?.operationalSummary?.reachable).toBeGreaterThanOrEqual(200);
    expect(skane?.tiers).toHaveLength(2);
    expect(skane?.operationalCategories).toHaveLength(5);

    const varmland = getPqcRegion("se311-varmlands-lan");
    expect(varmland).toBeDefined();
    expect(varmland?.samplingMetadata.sampledN).toBe(500);
    expect(varmland?.samplingMetadata.frameSizeN).toBe(988);
    expect(varmland?.samplingMetadata.suppressedBreakdowns?.tiers).toBe(1);

    for (const region of pqcRegions) {
      for (const locale of region.locales) {
        const assets = region.charts[locale];
        expect(assets?.svg, `${region.slug}:${locale} svg`).toBeTruthy();
        expect(assets?.png, `${region.slug}:${locale} png`).toBeTruthy();
        expect(
          existsSync(resolve(__dirname, "../../public", assets!.svg!.slice(1))),
          `missing ${assets!.svg}`,
        ).toBe(true);
        expect(
          existsSync(resolve(__dirname, "../../public", assets!.png!.slice(1))),
          `missing ${assets!.png}`,
        ).toBe(true);
      }
    }
  });

  it("lists /pqc-index and every regional deep-link in sitemap.xml and llms.txt", () => {
    expect(sitemap).toContain("<loc>https://talva.dev/pqc-index</loc>");
    expect(llms).toContain("https://talva.dev/pqc-index");

    for (const r of pqcRegions) {
      expect(sitemap).toContain(
        `<loc>https://talva.dev/pqc-index/${r.slug}</loc>`,
      );
      expect(llms).toContain(`https://talva.dev/pqc-index/${r.slug}`);
    }
  });
});

describe("PQC statistical confidence & scaling rules", () => {
  it("computes Wilson 95% confidence intervals with finite-population correction", () => {
    const ci = computeConfidence95(83, 134, 900);
    expect(ci.lowerPct).toBeGreaterThan(50);
    expect(ci.upperPct).toBeLessThan(72);
    expect(ci.moePct).toBeGreaterThan(6);
    expect(ci.moePct).toBeLessThan(9);
    expect(ci.fpc).toBeLessThan(1);
  });

  it("applies the 500-company or 50%-of-local-firms scaling rule", () => {
    expect(computeTargetSampleSize(4000)).toBe(500);
    expect(computeTargetSampleSize(900)).toBe(450);
    expect(computeTargetSampleSize(640)).toBe(320);
    expect(computeProjectedTargetMoe95(500, 4500)).toBeLessThanOrEqual(4.4);
  });
});

describe("PQC canonical geo catalog", () => {
  it("loads verified ISO/NUTS codes from the 3.92M index without leaking private company data", () => {
    expect(pqcGeoCatalogMeta.totalIndexedOrgs).toBeGreaterThan(3_000_000);
    expect(pqcCountries.length).toBeGreaterThanOrEqual(100);
    expect(pqcSubnationalRegions.length).toBeGreaterThanOrEqual(80);

    const skane = findGeoUnitByCode("SE224");
    expect(skane?.publishedSlug).toBe("se224-skane-lan");
    expect(skane?.frameSizeN).toBeGreaterThan(1000);

    const stockholm = findGeoUnitByCode("SE110");
    expect(stockholm?.publishedSlug).toBe("se110-stockholms-lan");
    expect(stockholm?.plannedSampleN).toBe(500);

    const dublin = findGeoUnitByCode("IE061");
    expect(dublin?.publishedSlug).toBeNull();

    expect(rawGeoCatalog).not.toContain('"domain"');
    expect(rawGeoCatalog).not.toContain('"state_matches"');
    expect(rawGeoCatalog).not.toContain("sparbankenskane.se");
  });

  it("keeps the requester name and selected map location in the Talva request", () => {
    const parsed = regionRequestSchema.parse({
      geoCode: "US",
      requesterName: "  Alex Smith  ",
      requesterEmail: "alex@example.com",
      requestedLocation: "San Francisco (US-M-41860)",
    });
    const payload = buildTalvaRegionRequestPayload(
      findGeoUnitByCode("US")!,
      parsed,
    );
    expect(payload.requester_email).toBe("alex@example.com");
    expect(payload.notes).toContain("Requester name=Alex Smith");
    expect(payload.notes).toContain(
      "Requested location=San Francisco (US-M-41860)",
    );
    expect(payload.geo_code).toBe("US");
  });

  it("validates region request inputs and formats canonical Talva payloads", () => {
    const parsed = regionRequestSchema.parse({
      geoCode: "SE110",
      publicationName: "Dagens Industri",
      requesterEmail: "reporter@di.se",
    });
    const stockholm = findGeoUnitByCode(parsed.geoCode)!;
    const payload = buildTalvaRegionRequestPayload(stockholm, parsed);
    expect(payload.geo_code).toBe("SE110");
    expect(payload.country_code).toBe("SE");
    expect(payload.requested_area).toBe("Stockholms län (SE110)");
    expect(payload.requester_email).toBe("reporter@di.se");
    expect(payload.notes).toContain("Planned n=500");

    expect(DEFAULT_TALVA_PQC_FORM_SUBMIT_URL).toMatch(
      /^https:\/\/.+\/_talva\/capabilities\/form_submit\/request_region$/,
    );

    expect(() =>
      regionRequestSchema.parse({
        geoCode: "SE110;DROP TABLE",
        requesterEmail: "reporter@di.se",
      }),
    ).toThrow();
  });
});

describe("PQC Index routing", () => {
  it("matches /pqc-index and regional deep-links", () => {
    const router = createRouter({
      routeTree,
      context: { queryClient: new QueryClient() },
    });
    for (const path of [
      "/pqc-index",
      "/pqc-index/se-sweden",
      "/pqc-index/se224-skane-lan",
      "/pqc-index/se110-stockholms-lan",
      "/pqc-index/se311-varmlands-lan",
    ]) {
      const matches = router.matchRoutes(path);
      expect(matches.at(-1)?.routeId, path).not.toBe(rootRouteId);
    }
  });
});

describe("PQC catalog map codes", () => {
  it("resolves every catalog map code to a requestable unit", async () => {
    const { findGeoUnitByMapCode } = await import("@/content/pqc-geo-catalog");
    for (const unit of [...pqcCountries, ...pqcSubnationalRegions]) {
      for (const code of unit.mapCodes) {
        const found = findGeoUnitByMapCode(code)!;
        expect(found).toBeDefined();
        expect(findGeoUnitByCode(found.geoCode)).toBe(found);
        expect(() =>
          regionRequestSchema.parse({
            geoCode: found.geoCode,
            requesterEmail: "a@example.com",
          }),
        ).not.toThrow();
      }
    }
  });

  it("maps NUTS polygon IDs to ISO catalog units", async () => {
    const { findGeoUnitByMapCode } = await import("@/content/pqc-geo-catalog");
    expect(findGeoUnitByMapCode("UK")?.geoCode).toBe("GB");
    expect(findGeoUnitByMapCode("EL")?.geoCode).toBe("GR");
    expect(findGeoUnitByMapCode("DE2")?.label).toMatch(/Bayern|Bavaria/);
    expect(findGeoUnitByMapCode("UKM")?.geoCode).toBe("UKM");
    expect(findGeoUnitByMapCode("PL91")?.geoCode).toBe("PL91");
    expect(findGeoUnitByMapCode("US-M-12420")?.geoLevel).toBe("metro");
  });

  it("sends unsupported polygons to their nearest supported parent without claiming exact support", async () => {
    const { findGeoUnitByMapCode, findNearestSupportedUnit } =
      await import("@/content/pqc-geo-catalog");
    expect(findGeoUnitByMapCode("DE212")).toBeUndefined();
    expect(findNearestSupportedUnit("DE212", "DE")?.geoCode).toBe("DE21");
    // One of the two metros below the 50-organisation threshold falls back to its state.
    expect(findGeoUnitByMapCode("US-M-25980")).toBeUndefined();
    expect(findNearestSupportedUnit("US-M-25980", "US")?.geoLevel).toBe(
      "admin1",
    );
  });

  it("gives every unit a parent that resolves up to its country", async () => {
    const { getAncestorChain } = await import("@/content/pqc-geo-catalog");
    for (const unit of pqcSubnationalRegions) {
      expect(unit.parentGeoCode, unit.geoCode).not.toBeNull();
      expect(
        findGeoUnitByCode(unit.parentGeoCode!),
        unit.geoCode,
      ).toBeDefined();
      const chain = getAncestorChain(unit.geoCode);
      expect(chain.at(-1)?.geoLevel, unit.geoCode).toBe("country");
    }
    expect(getAncestorChain("US-M-12420").map((u) => u.geoCode)).toEqual([
      "US-M-12420",
      "US-TX",
      "US-DIV-WSC",
      "US-REG-S",
      "US",
    ]);
  });

  it("accepts metro and NUTS 3 request codes such as Austin, Skåne and Dublin", () => {
    for (const geoCode of ["US-M-12420", "SE224", "IE061"]) {
      const parsed = regionRequestSchema.parse({
        geoCode,
        requesterEmail: "a@example.com",
      });
      expect(findGeoUnitByCode(parsed.geoCode)?.geoCode).toBe(geoCode);
    }
  });

  it("serves the browser an identical copy of the catalogue", () => {
    const publicCopy = readFileSync(
      resolve(__dirname, "../../public/pqc-index/geo-catalog.json"),
      "utf8",
    );
    expect(JSON.parse(publicCopy)).toEqual(JSON.parse(rawGeoCatalog));
  });
});
