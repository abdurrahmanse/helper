import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { APP_IMAGES } from "../constants/images.ts";
import { siteJourneyPages } from "../data/pages/journey.ts";
import { legalPageContent } from "../data/pages/legal.ts";
import {
  documentChecklistData,
  scamRedFlagData,
  documentCategoryTabs,
} from "../data/domains/documents.ts";
import { defaultCvSections, atsRuleItems } from "../data/domains/cv-guide.ts";
import {
  savingsCalculatorRegions,
  legalRouteTickerItems,
} from "../data/pages/tools-comparison.ts";
import {
  documentChecklistSchema,
  scamRedFlagListSchema,
} from "../modules/documents/schema.ts";

describe("Full project data & asset integrity", () => {
  it("verifies every APP_IMAGES asset exists in public/", () => {
    for (const [key, relPath] of Object.entries(APP_IMAGES)) {
      const fullPath = join(process.cwd(), "public", relPath);
      assert.ok(
        existsSync(fullPath),
        `Missing image asset for ${key}: ${relPath}`
      );
    }
  });

  it("validates documents & scam red-flag schemas and tabs", () => {
    assert.equal(
      documentChecklistSchema.safeParse(documentChecklistData).success,
      true
    );
    assert.equal(
      scamRedFlagListSchema.safeParse(scamRedFlagData).success,
      true
    );
    assert.ok(documentCategoryTabs.length >= 5);
  });

  it("validates CV studio sections and ATS rules total 100 points", () => {
    assert.ok(defaultCvSections.length >= 4);
    const totalPoints = atsRuleItems.reduce((sum, r) => sum + r.points, 0);
    assert.equal(totalPoints, 100);
  });

  it("validates savings calculator regions show real positive savings", () => {
    assert.ok(savingsCalculatorRegions.length >= 4);
    for (const region of savingsCalculatorRegions) {
      assert.ok(region.brokerCostBdt > region.legalCostBdt);
      assert.ok(region.label.length > 0 && region.labelBn.length > 0);
    }
  });

  it("verifies bilingual parity for legal page, ticker, and journey links", () => {
    assert.equal(
      legalPageContent.bn.pillars.length,
      legalPageContent.en.pillars.length
    );
    assert.equal(
      legalRouteTickerItems.bn.length,
      legalRouteTickerItems.en.length
    );
    for (const page of Object.values(siteJourneyPages)) {
      assert.ok(page.href.startsWith("/"));
      assert.ok(page.title.length > 0 && page.titleBn.length > 0);
    }
  });
});
