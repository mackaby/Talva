import { describe, expect, it } from "vitest";
import { findGeoUnitByCode } from "@/content/pqc-geo-catalog";
import {
  buildTalvaRegionRequestPayload,
  regionRequestSchema,
} from "@/lib/pqc-request";
import { TALVA_PROOF_FIELD, withTalvaProof } from "@/lib/turnstile";

describe("Turnstile token on Talva form bodies", () => {
  it("adds the token under the field Talva reads", () => {
    expect(TALVA_PROOF_FIELD).toBe("_talva_proof");
    expect(withTalvaProof({ email: "a@b.se" }, "tok")).toEqual({
      email: "a@b.se",
      _talva_proof: "tok",
    });
  });

  it("leaves the body unchanged without a token, so an older Talva accepts it", () => {
    for (const token of [null, undefined, ""]) {
      expect(withTalvaProof({ email: "a@b.se" }, token)).toEqual({
        email: "a@b.se",
      });
    }
  });

  it("passes the browser's token on in the region request", () => {
    const unit = findGeoUnitByCode("SE110")!;
    const withProof = regionRequestSchema.parse({
      geoCode: "SE110",
      requesterEmail: "reporter@di.se",
      proof: "tok",
    });
    expect(buildTalvaRegionRequestPayload(unit, withProof)).toMatchObject({
      geo_code: "SE110",
      _talva_proof: "tok",
    });
    const without = regionRequestSchema.parse({
      geoCode: "SE110",
      requesterEmail: "reporter@di.se",
    });
    expect(buildTalvaRegionRequestPayload(unit, without)).not.toHaveProperty(
      "_talva_proof",
    );
    expect(() =>
      regionRequestSchema.parse({
        geoCode: "SE110",
        requesterEmail: "reporter@di.se",
        proof: "x".repeat(2049),
      }),
    ).toThrow();
  });
});
