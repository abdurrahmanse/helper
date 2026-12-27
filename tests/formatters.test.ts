import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  formatCurrencyUSD,
  formatCurrencyBDT,
  formatDisplayDate,
  slugify,
} from "../lib/formatters.ts";

describe("lib/formatters", () => {
  it("formats USD currency without decimals", () => {
    assert.equal(formatCurrencyUSD(3500), "$3,500");
  });

  it("formats BDT currency cleanly", () => {
    const out = formatCurrencyBDT(120000);
    assert.ok(out.includes("1,20,000") || out.includes("120,000"));
  });

  it("formats display dates consistently", () => {
    const out = formatDisplayDate(new Date("2026-03-26T00:00:00Z"));
    assert.match(out, /26 Mar 2026/);
  });

  it("slugifies mixed-case titles with punctuation", () => {
    assert.equal(slugify("  UK NHS & Care Guide! "), "uk-nhs-care-guide");
  });
});
