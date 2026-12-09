import { createServerFn } from "@tanstack/react-start";
import { getRequest, setResponseHeader } from "@tanstack/react-start/server";
import { pqcRegions } from "@/content/pqc-index";
import {
  formatPqcVisitorPlace,
  matchPqcRegion,
  type PqcVisitorLocation,
  type PqcVisitorRegionResult,
} from "@/lib/pqc-visitor";

interface NetworkMetadata {
  city?: unknown;
  country?: unknown;
  region?: unknown;
  regionCode?: unknown;
  latitude?: unknown;
  longitude?: unknown;
}

function cleanText(value: unknown, maxLength = 120): string | null {
  if (typeof value !== "string" && typeof value !== "number") return null;
  const text = String(value).trim();
  return text ? text.slice(0, maxLength) : null;
}

function safeDecode(value: string | null): string | null {
  if (!value) return null;
  try {
    return decodeURIComponent(value);
  } catch {
    return value;
  }
}

function coordinate(
  value: unknown,
  minimum: number,
  maximum: number,
): number | null {
  const parsed =
    typeof value === "number" ? value : Number.parseFloat(String(value ?? ""));
  return Number.isFinite(parsed) && parsed >= minimum && parsed <= maximum
    ? parsed
    : null;
}

function countryCode(value: unknown): string | null {
  const code = cleanText(value, 2)?.toUpperCase() ?? null;
  return code && /^[A-Z]{2}$/.test(code) && !["XX", "ZZ", "T1"].includes(code)
    ? code
    : null;
}

function header(request: Request, ...names: string[]): string | null {
  for (const name of names) {
    const value = safeDecode(request.headers.get(name));
    if (value) return cleanText(value);
  }
  return null;
}

function visitorLocation(request: Request): PqcVisitorLocation {
  // Cloudflare exposes request.cf in the published Worker; the headers also work behind common proxies.
  const metadata = (request as Request & { cf?: NetworkMetadata }).cf;
  return {
    city:
      cleanText(metadata?.city) ??
      header(request, "cf-ipcity", "x-vercel-ip-city"),
    region: cleanText(metadata?.region) ?? header(request, "cf-region"),
    regionCode:
      cleanText(metadata?.regionCode, 12) ??
      header(request, "cf-region-code", "x-vercel-ip-region"),
    countryCode:
      countryCode(metadata?.country) ??
      countryCode(
        header(
          request,
          "cf-ipcountry",
          "x-vercel-ip-country",
          "x-country-code",
        ),
      ),
    latitude:
      coordinate(metadata?.latitude, -90, 90) ??
      coordinate(
        header(request, "cf-iplatitude", "x-vercel-ip-latitude"),
        -90,
        90,
      ),
    longitude:
      coordinate(metadata?.longitude, -180, 180) ??
      coordinate(
        header(request, "cf-iplongitude", "x-vercel-ip-longitude"),
        -180,
        180,
      ),
  };
}

export const getPqcVisitorRegion = createServerFn({ method: "GET" }).handler(
  async (): Promise<PqcVisitorRegionResult> => {
    // Location is specific to this visitor and must never be stored in a shared cache.
    setResponseHeader("cache-control", "private, no-store");
    const location = visitorLocation(getRequest());
    if (!location.countryCode) {
      return {
        status: "unavailable",
        place: null,
        countryCode: null,
        regionSlug: null,
        matchBasis: null,
      };
    }

    let countryName: string | null = null;
    try {
      countryName =
        new Intl.DisplayNames(["en"], { type: "region" }).of(
          location.countryCode,
        ) ?? null;
    } catch {
      countryName = null;
    }

    const match = matchPqcRegion(location, pqcRegions);
    return {
      status: "located",
      place: formatPqcVisitorPlace(location, countryName),
      countryCode: location.countryCode,
      regionSlug: match?.region.slug ?? null,
      matchBasis: match?.basis ?? null,
    };
  },
);
