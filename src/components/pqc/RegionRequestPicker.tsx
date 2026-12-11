import { useId, useState } from "react";
import { Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { Check } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { pqcGeoLevelLabels, type PqcGeoLevel } from "@/lib/pqc-geo-catalog-core";
import { usePqcGeoCatalog } from "@/lib/pqc-geo-catalog-client";
import { submitPqcRegionRequest, type RegionRequestResult } from "@/lib/pqc-request";

export interface RegionRequestPreset {
  countryCode: string;
  geoCode: string;
  areaLabel?: string;
  /** Changes on every map click so the same area can be re-applied. */
  nonce: number;
}

const LEVEL_ORDER: PqcGeoLevel[] = ["admin1", "metro", "region", "division", "nuts1", "nuts2", "nuts3"];

export function RegionRequestPicker({ preset, onClose, onRestoreFocus }: { preset: RegionRequestPreset; onClose: () => void; onRestoreFocus: () => void }) {
  const nameId = useId();
  const emailId = useId();
  const countryId = useId();
  const regionId = useId();
  const [geoCode, setGeoCode] = useState(preset.geoCode);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState<RegionRequestResult | null>(null);
  const submitRequest = useServerFn(submitPqcRegionRequest);
  const catalog = usePqcGeoCatalog();
  const unit = catalog?.findGeoUnitByCode(geoCode);
  const label = preset.areaLabel ?? unit?.label ?? "a region";
  const countryCode = unit?.countryCode ?? preset.countryCode;
  const regions = catalog?.getSubnationalUnitsForCountry(countryCode) ?? [];
  const groupLevels = LEVEL_ORDER.filter((level) => regions.some((region) => region.geoLevel === level));
  const inputClass = "mt-1.5 w-full rounded-md border border-border bg-background px-3 py-2.5 text-sm text-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!unit || unit.publishedSlug || !name.trim()) return;
    setSubmitting(true);
    setResult(null);
    try {
      setResult(await submitRequest({ data: {
        geoCode: unit.geoCode,
        requesterName: name.trim(),
        requesterEmail: email.trim(),
        requestedLocation: preset.areaLabel ?? "",
        publicationName: "",
      } }));
    } catch {
      setResult({ ok: false, status: "error", geoCode: unit.geoCode, label: unit.label, message: "Could not send your request. Please try again or email us below." });
    } finally {
      setSubmitting(false);
    }
  };

  const mailto = `mailto:research@talva.dev?subject=${encodeURIComponent(`PQC report request: ${label}`)}&body=${encodeURIComponent(`Region: ${label}\nSampling code: ${geoCode}\nName: ${name}\nEmail: ${email}`)}`;

  return (
    <Dialog open onOpenChange={(open) => { if (!open) onClose(); }}>
      <DialogContent style={{ animation: "none", transform: "none" }} className="max-h-[90dvh] w-[calc(100%-2rem)] overflow-y-auto rounded-xl motion-reduce:animate-none" onCloseAutoFocus={(event) => { event.preventDefault(); onRestoreFocus(); }}>
        <DialogHeader>
          <DialogTitle>Request a regional report</DialogTitle>
          <DialogDescription>Request a PQC readiness report for {label}. Leave your name and email with your request.</DialogDescription>
        </DialogHeader>
        {!catalog && <p className="text-sm text-muted-foreground">Loading areas…</p>}
        {catalog && !preset.areaLabel && (
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <label htmlFor={countryId} className="text-sm font-medium">Country</label>
              <select id={countryId} className={inputClass} value={countryCode} onChange={(event) => { setGeoCode(event.target.value); setResult(null); }}>
                {(catalog?.countriesOrdered ?? []).map((country) => <option key={country.geoCode} value={country.geoCode}>{country.countryName}</option>)}
              </select>
            </div>
            <div>
              <label htmlFor={regionId} className="text-sm font-medium">Region</label>
              <select id={regionId} className={inputClass} value={geoCode} onChange={(event) => { setGeoCode(event.target.value); setResult(null); }}>
                <option value={countryCode}>Whole country</option>
                {groupLevels.map((level) => (
                  <optgroup key={level} label={pqcGeoLevelLabels[level]}>
                    {regions.filter((region) => region.geoLevel === level).sort((a, b) => a.label.localeCompare(b.label)).map((region) => <option key={region.geoCode} value={region.geoCode}>{region.label} ({region.geoCode})</option>)}
                  </optgroup>
                ))}
              </select>
            </div>
          </div>
        )}
        {unit && (
          <div className="rounded-lg border border-border bg-muted/30 px-4 py-3 text-sm">
            <p className="font-medium">{preset.areaLabel ?? unit.label}</p>
            <p className="mt-1 text-xs text-muted-foreground">Sampling area: {unit.label} · {unit.geoCode}</p>
            {preset.areaLabel && <p className="mt-2 text-xs text-muted-foreground">We don’t measure this location at its own level yet. Your request is for {unit.label} ({unit.geoCode}) and keeps the location you picked in the notes.</p>}
          </div>
        )}
        {unit?.publishedSlug ? (
          <p className="text-sm">A report is already available. <Link to="/pqc-index/$region" params={{ region: unit.publishedSlug }} className="text-primary underline">Open official report</Link></p>
        ) : result?.ok ? (
          <div role="status" className="rounded-lg border border-primary/40 p-4 text-sm">
            <p className="flex items-center gap-2 font-medium"><Check className="h-4 w-4 text-primary" aria-hidden />Your request has been sent.</p>
            <p className="mt-2 text-muted-foreground">Requested region: {label}</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="grid gap-4">
            <div>
              <label htmlFor={nameId} className="text-sm font-medium">Name</label>
              <input id={nameId} name="name" autoComplete="name" required maxLength={160} value={name} onChange={(event) => setName(event.target.value)} className={inputClass} />
            </div>
            <div>
              <label htmlFor={emailId} className="text-sm font-medium">Email</label>
              <input id={emailId} name="email" type="email" autoComplete="email" required maxLength={200} value={email} onChange={(event) => setEmail(event.target.value)} className={inputClass} />
            </div>
            {result && !result.ok && <p role="alert" className="text-sm text-muted-foreground">Could not send your request. Please try again, or <a href={mailto} className="text-primary underline">email Talva Research</a>.</p>}
            <button type="submit" disabled={submitting || !unit} className="rounded-md bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary disabled:opacity-50">{submitting ? "Sending…" : "Send request"}</button>
          </form>
        )}
      </DialogContent>
    </Dialog>
  );
}
