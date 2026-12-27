import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { assessmentSchema } from "../modules/assessment/schema.ts";
import { contactInquirySchema } from "../modules/marketing/schema.ts";
import { serviceListSchema } from "../modules/services/schema.ts";
import { destinationListSchema } from "../modules/destinations/schema.ts";
import { videoListSchema } from "../modules/media/schema.ts";
import { professionListSchema } from "../modules/professions/schema.ts";
import { serviceItems } from "../data/domains/services.ts";
import { destinationCorridors } from "../data/domains/destinations.ts";
import { videoGuides } from "../data/domains/videos.ts";
import { professionPathways } from "../data/domains/professions.ts";

describe("Zod schemas & data integrity", () => {
  it("validates a complete assessment submission", () => {
    const res = assessmentSchema.safeParse({
      fullName: "Abdur Rahman",
      email: "learn.abdurrahman@gmail.com",
      phone: "+8801705952160",
      profession: "doctor",
      experienceYears: "3",
      targetCountry: "Any Country",
      hasValidPassport: true,
      notes: "Looking for direct legal pathway.",
    });
    assert.equal(res.success, true);
  });

  it("rejects invalid contact email", () => {
    const res = contactInquirySchema.safeParse({
      name: "Test User",
      email: "not-an-email",
      topic: "CV Review",
      message: "Need help preparing an international ATS CV.",
    });
    assert.equal(res.success, false);
  });

  it("validates all catalog data arrays against their Zod schemas", () => {
    assert.equal(serviceListSchema.safeParse(serviceItems).success, true);
    assert.equal(
      destinationListSchema.safeParse(destinationCorridors).success,
      true
    );
    assert.equal(videoListSchema.safeParse(videoGuides).success, true);
    assert.equal(
      professionListSchema.safeParse(professionPathways).success,
      true
    );
  });
});
