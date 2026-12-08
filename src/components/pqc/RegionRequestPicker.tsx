import { useId, useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Check } from "lucide-react";
import {
  getSubnationalUnitsForCountry,
  pqcCountriesOrdered,
  pqcGeoCatalogMeta,
  type PqcGeoUnit,
} from "@/content/pqc-geo-catalog";
import {
  submitPqcRegionRequest,
  type RegionRequestResult,
} from "@/lib/pqc-request";
import { TurnstileWidget } from "@/components/TurnstileWidget";
import { TURNSTILE_SITE_KEY } from "@/lib/turnstile";

export function RegionRequestPicker() {
  const countrySelectId = useId();
  const regionSelectId = useId();
  const publicationInputId = useId();
  const emailInputId = useId();

  const [countryCode, setCountryCode] = useState<string>("SE");
  const [selectedGeoCode, setSelectedGeoCode] = useState<string>("SE110");
  const [publication, setPublication] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [submitting, setSubmitting] = useState<boolean>(false);
  const [result, setResult] = useState<RegionRequestResult | null>(null);
  const [proof, setProof] = useState<string | null>(null);
  const [proofReset, setProofReset] = useState(0);

  const selectedCountry = useMemo(
    () =>
      pqcCountriesOrdered.find((c) => c.countryCode === countryCode) ??
      pqcCountriesOrdered[0],
    [countryCode],
  );

  const subnationalOptions = useMemo(
    () => getSubnationalUnitsForCountry(countryCode),
    [countryCode],
  );

  const availableUnits: PqcGeoUnit[] = useMemo(() => {
    if (!selectedCountry) return subnationalOptions;
    return [...subnationalOptions, selectedCountry];
  }, [selectedCountry, subnationalOptions]);

  const selectedUnit: PqcGeoUnit | undefined = useMemo(() => {
    return (
      availableUnits.find((u) => u.geoCode === selectedGeoCode) ??
      availableUnits[0]
    );
  }, [availableUnits, selectedGeoCode]);

  const handleCountryChange = (nextCountry: string) => {
    setCountryCode(nextCountry);
    setResult(null);
    const nextSubs = getSubnationalUnitsForCountry(nextCountry);
    const firstUnpublished = nextSubs.find((u) => !u.publishedSlug);
    setSelectedGeoCode(
      firstUnpublished?.geoCode ?? nextSubs[0]?.geoCode ?? nextCountry,
    );
  };

  const handleRegionChange = (nextCode: string) => {
    setSelectedGeoCode(nextCode);
    setResult(null);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedUnit || selectedUnit.publishedSlug) return;
    if (TURNSTILE_SITE_KEY && !proof) return;

    setSubmitting(true);
    setResult(null);
    try {
      const response = await submitPqcRegionRequest({
        data: {
          geoCode: selectedUnit.geoCode,
          publicationName: publication.trim(),
          requesterEmail: email.trim(),
          ...(proof ? { proof } : {}),
        },
      });
      setResult(response);
    } catch {
      setResult({
        ok: false,
        status: "error",
        geoCode: selectedUnit.geoCode,
        label: selectedUnit.label,
        message:
          "Could not submit automatically right now — use the direct email link below with this code pre-filled.",
      });
    } finally {
      setSubmitting(false);
      // A Turnstile token is good for one submit.
      setProofReset((n) => n + 1);
    }
  };

  if (!selectedUnit) return null;

  const mailtoHref = `mailto:research@talva.dev?subject=${encodeURIComponent(
    `PQC Readiness Report Request: ${selectedUnit.geoCode} (${selectedUnit.label})`,
  )}&body=${encodeURIComponent(
    [
      `Canonical geo_code: ${selectedUnit.geoCode}`,
      `Country: ${selectedUnit.countryName} (${selectedUnit.countryCode})`,
      `Region: ${selectedUnit.label}`,
      `Eligible frame (N): ${selectedUnit.frameSizeN.toLocaleString("en-US")}`,
      `Planned sample (n): ${selectedUnit.plannedSampleN}`,
      publication.trim() ? `Publication / Org: ${publication.trim()}` : null,
      email.trim() ? `Reply email: ${email.trim()}` : null,
    ]
      .filter(Boolean)
      .join("\n"),
  )}`;

  return (
    <section
      className="mt-4 border-t border-border/60 pt-8"
      aria-labelledby="request-region-heading"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2
          id="request-region-heading"
          className="text-lg font-semibold text-foreground"
        >
          Check coverage or request a region
        </h2>
        <p className="font-mono text-[11px] text-muted-foreground">
          {pqcGeoCatalogMeta.countryCount} countries ·{" "}
          {pqcGeoCatalogMeta.subnationalCount} NUTS / ISO regions ·{" "}
          {(pqcGeoCatalogMeta.totalIndexedOrgs / 1_000_000).toFixed(2)}M indexed
          orgs
        </p>
      </div>
      <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted-foreground">
        Select an official geographic unit from our global sampling frame. Every
        code maps to one frozen stratified cohort—if a canonical report already
        exists, we link directly to it rather than drawing a second sample.
      </p>

      {/* Two-step canonical selector */}
      <div className="mt-5 grid gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor={countrySelectId}
            className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
          >
            Country (ISO 3166-1)
          </label>
          <select
            id={countrySelectId}
            value={countryCode}
            onChange={(e) => handleCountryChange(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-border/70 bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            {pqcCountriesOrdered.map((country) => (
              <option key={country.countryCode} value={country.countryCode}>
                {country.countryName} ({country.countryCode}) —{" "}
                {country.frameSizeN.toLocaleString("en-US")} orgs
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor={regionSelectId}
            className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
          >
            Canonical unit (NUTS / ISO 3166-2)
          </label>
          <select
            id={regionSelectId}
            value={selectedUnit.geoCode}
            onChange={(e) => handleRegionChange(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-border/70 bg-background px-3 py-2 text-sm text-foreground focus:border-primary focus:outline-none"
          >
            {subnationalOptions.length > 0 && (
              <optgroup label="Regions & metros">
                {subnationalOptions.map((unit) => (
                  <option key={unit.geoCode} value={unit.geoCode}>
                    {unit.geoCode} · {unit.label} (N=
                    {unit.frameSizeN.toLocaleString("en-US")})
                    {unit.publishedSlug ? " · Published" : ""}
                  </option>
                ))}
              </optgroup>
            )}
            {selectedCountry && (
              <optgroup label="National">
                <option value={selectedCountry.geoCode}>
                  {selectedCountry.geoCode} · {selectedCountry.countryName}{" "}
                  (National · N=
                  {selectedCountry.frameSizeN.toLocaleString("en-US")})
                  {selectedCountry.publishedSlug ? " · Published" : ""}
                </option>
              </optgroup>
            )}
          </select>
        </div>
      </div>

      {/* Canonical unit readout + action */}
      <div className="mt-4 border-y border-border/60 py-4">
        <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 text-sm">
          <div>
            <span className="font-mono text-xs font-semibold text-primary">
              {selectedUnit.geoCode}
            </span>
            <span className="mx-2 text-muted-foreground">·</span>
            <span className="font-medium text-foreground">
              {selectedUnit.label}
            </span>
            {selectedUnit.geoLevel !== "country" && (
              <span className="ml-1.5 text-xs text-muted-foreground">
                ({selectedUnit.countryName})
              </span>
            )}
          </div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 font-mono text-xs tabular-nums text-muted-foreground">
            <span>
              Frame N={selectedUnit.frameSizeN.toLocaleString("en-US")}
            </span>
            <span>Sample n={selectedUnit.plannedSampleN}</span>
            {selectedUnit.expectedMoe95Pp !== null && (
              <span>
                Est. ±{selectedUnit.expectedMoe95Pp.toFixed(1)} pp (95% CI)
              </span>
            )}
          </div>
        </div>

        {selectedUnit.publishedSlug ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <p className="text-muted-foreground">
              An official report is already published for{" "}
              <code className="font-mono text-xs text-foreground">
                {selectedUnit.geoCode}
              </code>
              .
            </p>
            <Link
              to="/pqc-index/$region"
              params={{ region: selectedUnit.publishedSlug }}
              className="inline-flex items-center gap-1.5 font-medium text-primary hover:underline"
            >
              Open official report
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
            </Link>
          </div>
        ) : result?.ok && result.status === "queued" ? (
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-sm">
            <p className="inline-flex items-center gap-2 text-foreground">
              <Check className="h-4 w-4 text-primary" aria-hidden />
              {result.message}
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-4 grid gap-3 sm:grid-cols-[1fr_1fr_auto] sm:items-end"
          >
            <input type="hidden" name="geo_code" value={selectedUnit.geoCode} />
            <input
              type="hidden"
              name="country_code"
              value={selectedUnit.countryCode}
            />
            <div>
              <label
                htmlFor={publicationInputId}
                className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
              >
                Publication or organization
              </label>
              <input
                id={publicationInputId}
                type="text"
                value={publication}
                onChange={(e) => setPublication(e.target.value)}
                placeholder="e.g. Dagens Industri"
                className="mt-1 w-full rounded-md border border-border/70 bg-background px-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
              />
            </div>
            <div>
              <label
                htmlFor={emailInputId}
                className="block font-mono text-[11px] uppercase tracking-wider text-muted-foreground"
              >
                Work email
              </label>
              <input
                id={emailInputId}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@publication.com"
                className="mt-1 w-full rounded-md border border-border/70 bg-background px-3 py-1.5 text-sm text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none"
              />
            </div>
            <TurnstileWidget onToken={setProof} resetKey={proofReset} />
            <button
              type="submit"
              disabled={submitting || (!!TURNSTILE_SITE_KEY && !proof)}
              className="inline-flex h-[34px] items-center justify-center gap-1.5 rounded-md bg-primary px-4 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90 disabled:opacity-50"
            >
              {submitting ? "Queueing…" : `Request ${selectedUnit.geoCode}`}
            </button>
          </form>
        )}

        {result && !result.ok && (
          <p className="mt-3 text-xs text-muted-foreground">
            {result.message}{" "}
            <a href={mailtoHref} className="font-medium text-primary underline">
              Send {selectedUnit.geoCode} via email
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
