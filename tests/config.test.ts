import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { API_ENDPOINTS } from "../config/endpoints.ts";
import { APP_ROUTES } from "../constants/routes.ts";
import { APP_IMAGES } from "../constants/images.ts";
import { buildWhatsAppUrl, normalizeWhatsAppNumber } from "../lib/links.ts";

describe("config & constants integrity", () => {
  it("defines valid REST API endpoint paths", () => {
    assert.equal(API_ENDPOINTS.services.list, "/services");
    assert.equal(
      API_ENDPOINTS.services.detail("international-cv"),
      "/services/international-cv"
    );
    assert.equal(API_ENDPOINTS.inquiries.create, "/inquiries");
    assert.equal(API_ENDPOINTS.assessments.create, "/assessments");
  });

  it("defines valid internal route builders", () => {
    assert.equal(APP_ROUTES.home, "/");
    assert.equal(APP_ROUTES.serviceDetail("passport-police"), "/services/passport-police");
  });

  it("stores all app images under /images/", () => {
    for (const path of Object.values(APP_IMAGES)) {
      assert.ok(path.startsWith("/images/"), `Expected /images/ prefix for ${path}`);
    }
  });

  it("builds valid WhatsApp universal links for 01705952160", () => {
    assert.equal(normalizeWhatsAppNumber("01705952160"), "8801705952160");
    assert.equal(normalizeWhatsAppNumber("+880 1705-952160"), "8801705952160");
    const url = buildWhatsAppUrl("Hello HELPER");
    assert.equal(url, "https://wa.me/8801705952160?text=Hello%20HELPER");
  });
});
