import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import type { PqcGeoUnit } from "@/lib/pqc-geo-catalog-core";

export const regionRequestSchema = z.object({
  geoCode: z
    .string()
    .trim()
    .min(2)
    .max(32)
    .regex(/^[A-Z0-9-]+$/i, "Invalid canonical geo_code"),
  requesterName: z.string().trim().max(160).optional().default(""),
  requestedLocation: z.string().trim().max(240).optional().default(""),
  publicationName: z.string().trim().max(160).optional().default(""),
  requesterEmail: z.string().trim().email("Valid work email required").max(200),
});

export type RegionRequestInput = z.infer<typeof regionRequestSchema>;

export interface RegionRequestResult {
  ok: boolean;
  status: "queued" | "already_published" | "unconfigured" | "error";
  geoCode: string;
  label: string;
  publishedSlug?: string;
  recordId?: string;
  message: string;
}

export const DEFAULT_TALVA_PQC_FORM_SUBMIT_URL =
  "https://public.jhlquucu5hlom4ojnfinzrff.159.195.247.237.sslip.io/_dev/pqc-intake/_talva/capabilities/form_submit/request_region";

export function buildTalvaRegionRequestPayload(
  unit: PqcGeoUnit,
  input: RegionRequestInput,
) {
  return {
    requested_area: `${unit.label} (${unit.geoCode})`,
    geo_code: unit.geoCode,
    country_code: unit.countryCode,
    publication_name: input.publicationName,
    requester_email: input.requesterEmail,
    notes: `${input.requesterName ? `Requester name=${input.requesterName} | ` : ""}${input.requestedLocation ? `Requested location=${input.requestedLocation} | ` : ""}Canonical geo_code=${unit.geoCode} | Country=${unit.countryCode} | Level=${unit.geoLevel} | Frame N=${unit.frameSizeN} | Planned n=${unit.plannedSampleN}`,
  };
}

const CREATE_REGION_REQUEST_MUTATION = `
mutation CreateRegionRequest($input: CreateRegionRequestInput!) {
  pqcObservatory {
    records {
      createRegionRequest(input: $input) {
        id
        requestedArea
        status
      }
    }
  }
}
`;

export const submitPqcRegionRequest = createServerFn({ method: "POST" })
  .inputValidator((raw: unknown) => regionRequestSchema.parse(raw))
  .handler(async ({ data }): Promise<RegionRequestResult> => {
    const normalizedCode = data.geoCode.toUpperCase();
    // Imported here so the full catalogue stays out of the browser bundle.
    const { findGeoUnitByCode } = await import("@/content/pqc-geo-catalog");
    const unit = findGeoUnitByCode(normalizedCode);
    if (!unit) {
      return {
        ok: false,
        status: "error",
        geoCode: normalizedCode,
        label: normalizedCode,
        message: `Unknown canonical geo_code: ${normalizedCode}.`,
      };
    }

    if (unit.publishedSlug) {
      return {
        ok: true,
        status: "already_published",
        geoCode: unit.geoCode,
        label: unit.label,
        publishedSlug: unit.publishedSlug,
        message: `An official report already exists for ${unit.geoCode}.`,
      };
    }

    const payload = buildTalvaRegionRequestPayload(unit, data);
    const configuredFormUrl = process.env["TALVA_PQC_FORM_SUBMIT_URL"];
    const formSubmitUrl = (
      configuredFormUrl !== undefined
        ? configuredFormUrl === "disabled"
          ? ""
          : configuredFormUrl
        : DEFAULT_TALVA_PQC_FORM_SUBMIT_URL
    ).trim();

    if (formSubmitUrl) {
      try {
        const res = await fetch(formSubmitUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify(payload),
        });
        if (!res.ok) {
          return {
            ok: false,
            status: "error",
            geoCode: unit.geoCode,
            label: unit.label,
            message: `Talva intake returned HTTP ${res.status}.`,
          };
        }
        const body = (await res.json().catch(() => ({}))) as {
          id?: string;
          record_id?: string;
          receipt_id?: string;
        };
        const recordId = body.id ?? body.record_id ?? body.receipt_id;
        return {
          ok: true,
          status: "queued",
          geoCode: unit.geoCode,
          label: unit.label,
          ...(recordId ? { recordId } : {}),
          message: `Request for ${unit.geoCode} (${unit.label}) recorded in Talva Post-Quantum Observatory.`,
        };
      } catch {
        return {
          ok: false,
          status: "error",
          geoCode: unit.geoCode,
          label: unit.label,
          message: "Could not reach Talva intake right now.",
        };
      }
    }

    const graphqlUrl = (process.env["TALVA_GRAPHQL_URL"] ?? "").trim();
    const apiToken = (process.env["TALVA_API_TOKEN"] ?? "").trim();
    const envId = (process.env["TALVA_ENVIRONMENT"] ?? "dev").trim();

    if (graphqlUrl && apiToken) {
      try {
        const res = await fetch(graphqlUrl, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${apiToken}`,
            "X-Talva-Environment": envId,
          },
          body: JSON.stringify({
            query: CREATE_REGION_REQUEST_MUTATION,
            variables: {
              input: {
                requestedArea: payload.requested_area,
                geoCode: payload.geo_code,
                countryCode: payload.country_code,
                publicationName: payload.publication_name || undefined,
                requesterEmail: payload.requester_email,
                status: "pending",
                fulfilled: false,
                emailSent: false,
                notes: payload.notes,
              },
            },
          }),
        });
        const body = (await res.json().catch(() => ({}))) as {
          data?: {
            pqcObservatory?: {
              records?: { createRegionRequest?: { id?: string } };
            };
          };
          errors?: Array<{ message?: string }>;
        };
        if (!res.ok || body.errors?.length) {
          return {
            ok: false,
            status: "error",
            geoCode: unit.geoCode,
            label: unit.label,
            message:
              body.errors?.[0]?.message ??
              `Talva API returned HTTP ${res.status}.`,
          };
        }
        const recordId =
          body.data?.pqcObservatory?.records?.createRegionRequest?.id;
        return {
          ok: true,
          status: "queued",
          geoCode: unit.geoCode,
          label: unit.label,
          ...(recordId ? { recordId } : {}),
          message: `Request for ${unit.geoCode} (${unit.label}) recorded in Talva Post-Quantum Observatory.`,
        };
      } catch {
        return {
          ok: false,
          status: "error",
          geoCode: unit.geoCode,
          label: unit.label,
          message: "Could not reach Talva right now.",
        };
      }
    }

    return {
      ok: false,
      status: "unconfigured",
      geoCode: unit.geoCode,
      label: unit.label,
      message:
        "Direct Talva intake is not connected on this preview yet — use the email link below with the canonical code pre-filled.",
    };
  });
