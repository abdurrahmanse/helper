"use client";

import { Building2, ExternalLink, ShieldCheck } from "lucide-react";
import { getCopy } from "@/config/translations";
import { useLocale } from "@/providers/locale-provider";
import { Container } from "@/components/shared/container";
import { SectionHeader } from "@/components/shared/section-header";
import { Badge } from "@/components/ui/badge";

const officialPortals = [
  {
    name: "NHS Jobs & Trac",
    region: "United Kingdom",
    regionBn: "যুক্তরাজ্য",
    role: "Doctors, Nurses & Allied Health",
    roleBn: "ডাক্তার, নার্স ও হেলথকেয়ার",
    url: "https://www.jobs.nhs.uk",
  },
  {
    name: "Make it in Germany",
    region: "Germany",
    regionBn: "জার্মানি",
    role: "Chancenkarte, Engineers, IT & Nurses",
    roleBn: "চান্সেনকার্টে, ইঞ্জিনিয়ার, আইটি ও নার্স",
    url: "https://www.make-it-in-germany.com",
  },
  {
    name: "IRCC Express Entry",
    region: "Canada",
    regionBn: "কানাডা",
    role: "Healthcare, STEM & Skilled PR",
    roleBn: "হেলথকেয়ার, আইটি ও স্কিলড PR",
    url: "https://www.canada.ca/en/immigration-refugees-citizenship.html",
  },
  {
    name: "DHA Sheryan Portal",
    region: "Dubai, UAE",
    regionBn: "দুবাই, ইউএই",
    role: "Healthcare Licensing & Hospitals",
    roleBn: "হেলথকেয়ার লাইসেন্সিং ও হাসপাতাল",
    url: "https://www.dha.gov.ae",
  },
  {
    name: "EURES Job Portal",
    region: "European Union",
    regionBn: "ইউরোপীয় ইউনিয়ন",
    role: "Direct EU Employer Vacancies",
    roleBn: "ইউরোপের সরাসরি চাকরি",
    url: "https://eures.europa.eu",
  },
  {
    name: "SSW Japan Portal",
    region: "Japan",
    regionBn: "জাপান",
    role: "Specified Skilled Workers & Care",
    roleBn: "স্কিলড ওয়ার্কার ও কেয়ারগিভার",
    url: "https://www.ssw.go.jp",
  },
];

export function OfficialPortalsStrip() {
  const { locale } = useLocale();
  const t = getCopy(locale).portals;

  return (
    <section className="border-y border-border bg-card py-16">
      <Container className="space-y-8">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow={t.eyebrow}
            title={t.title}
            description={t.description}
          />
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-secondary px-3 py-1 text-xs font-semibold text-primary">
            <ShieldCheck className="h-3.5 w-3.5" />
            {t.badge}
          </span>
        </div>

        <div className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {officialPortals.map((portal) => (
            <a
              key={portal.name}
              href={portal.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center justify-between gap-3 rounded-2xl border border-border bg-background p-4 transition-all hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-md"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-secondary text-primary">
                  <Building2 className="h-4 w-4" />
                </span>
                <div className="space-y-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-sm font-bold text-foreground group-hover:text-accent transition-colors">
                      {portal.name}
                    </h3>
                    <Badge variant="outline" className="text-[10px]">
                      {locale === "bn" ? portal.regionBn : portal.region}
                    </Badge>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {locale === "bn" ? portal.roleBn : portal.role}
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 shrink-0 text-muted-foreground group-hover:text-primary" />
            </a>
          ))}
        </div>
      </Container>
    </section>
  );
}
