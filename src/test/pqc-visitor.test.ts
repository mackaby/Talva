import { describe, expect, it } from "vitest";
import { pqcRegions } from "@/content/pqc-index";
import { getPqcRegionGeography } from "@/content/pqc-region-geography";
import { matchPqcRegion, type PqcVisitorLocation } from "@/lib/pqc-visitor";

function location(overrides: Partial<PqcVisitorLocation>): PqcVisitorLocation {
  return {
    city: null,
    region: null,
    regionCode: null,
    countryCode: null,
    latitude: null,
    longitude: null,
    ...overrides,
  };
}

describe("PQC visitor region matching", () => {
  it("gives every published region a valid representative map point", () => {
    for (const region of pqcRegions) {
      const geography = getPqcRegionGeography(region.slug);
      expect(geography, region.slug).toBeDefined();
      expect(geography!.latitude).toBeGreaterThanOrEqual(-90);
      expect(geography!.latitude).toBeLessThanOrEqual(90);
      expect(geography!.longitude).toBeGreaterThanOrEqual(-180);
      expect(geography!.longitude).toBeLessThanOrEqual(180);
      expect(geography!.countryCodes.length).toBeGreaterThan(0);
    }
  });

  it("matches a Texas network location to Central Texas rather than another US region", () => {
    const match = matchPqcRegion(
      location({ countryCode: "us", regionCode: "tx" }),
      pqcRegions,
    );
    expect(match?.region.slug).toBe("us-texas");
    expect(match?.basis).toBe("region");
  });

  it("uses coordinates to find the closest published region within the same country", () => {
    const match = matchPqcRegion(
      location({ countryCode: "US", latitude: 47.61, longitude: -122.33 }),
      pqcRegions,
    );
    expect(match?.region.slug).toBe("us-washington");
    expect(match?.basis).toBe("nearest");
  });

  it("uses the national Swedish report when no subnational location is available", () => {
    const match = matchPqcRegion(location({ countryCode: "SE" }), pqcRegions);
    expect(match?.region.slug).toBe("sweden-national");
    expect(match?.basis).toBe("country");
  });

  it("never presents a report from another country as local", () => {
    const match = matchPqcRegion(
      location({ countryCode: "JP", latitude: 35.67, longitude: 139.65 }),
      pqcRegions,
    );
    expect(match).toBeNull();
  });
});
