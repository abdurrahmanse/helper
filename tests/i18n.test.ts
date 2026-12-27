import { describe, it } from "node:test";
import assert from "node:assert/strict";
import {
  DEFAULT_LOCALE,
  LOCALE_META,
  SUPPORTED_LOCALES,
  isSupportedLocale,
} from "../i18n/config.ts";
import {
  translate,
  localizeField,
  pickLocale,
  formatLocaleNumber,
} from "../i18n/translator.ts";

describe("i18n system", () => {
  it("validates supported locales and metadata", () => {
    assert.deepEqual(SUPPORTED_LOCALES, ["bn", "en"]);
    assert.equal(DEFAULT_LOCALE, "bn");
    assert.equal(isSupportedLocale("bn"), true);
    assert.equal(isSupportedLocale("en"), true);
    assert.equal(isSupportedLocale("fr"), false);
    assert.equal(LOCALE_META.bn.bcp47, "bn-BD");
    assert.equal(LOCALE_META.en.bcp47, "en-US");
  });

  it("resolves dot-notation keys and interpolates parameters", () => {
    assert.equal(translate("en", "common.backHome"), "Back to Home");
    assert.equal(translate("bn", "common.backHome"), "হোমে ফিরে যান");
    assert.equal(
      translate("en", "status.savedCount", { count: 4 }),
      "4 saved"
    );
    assert.equal(
      translate("bn", "status.weeksApprox", { weeks: 6 }),
      "প্রায় 6 সপ্তাহ"
    );
  });

  it("localizes both flat (*Bn) and nested backend (translations) DTOs", () => {
    const flatDto = { title: "International CV", titleBn: "ইন্টারন্যাশনাল সিভি" };
    assert.equal(localizeField(flatDto, "title", "bn"), "ইন্টারন্যাশনাল সিভি");
    assert.equal(localizeField(flatDto, "title", "en"), "International CV");

    const nestedDto = {
      title: "Fallback",
      translations: {
        bn: { title: "ব্যাকএন্ড বাংলা" },
        en: { title: "Backend English" },
      },
    };
    assert.equal(localizeField(nestedDto, "title", "bn"), "ব্যাকএন্ড বাংলা");
    assert.equal(localizeField(nestedDto, "title", "en"), "Backend English");
  });

  it("picks bilingual pairs and formats locale-aware numbers", () => {
    assert.equal(pickLocale({ bn: "হ্যাঁ", en: "Yes" }, "bn"), "হ্যাঁ");
    assert.equal(pickLocale({ bn: "হ্যাঁ", en: "Yes" }, "en"), "Yes");
    assert.ok(formatLocaleNumber(120000, "en").includes("120,000"));
  });
});
