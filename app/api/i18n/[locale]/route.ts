import { NextResponse } from "next/server";
import { isSupportedLocale, localDictionaries } from "@/i18n";

export async function GET(
  _request: Request,
  context: { params: Promise<{ locale: string }> }
) {
  const { locale } = await context.params;
  if (!isSupportedLocale(locale)) {
    return NextResponse.json(
      { error: "Unsupported locale", supported: ["bn", "en"] },
      { status: 400 }
    );
  }

  return NextResponse.json(localDictionaries[locale], {
    headers: {
      "Cache-Control": "public, max-age=300, stale-while-revalidate=3600",
      "Content-Language": locale,
    },
  });
}
