import { siteConfig } from "@/config/site";

export function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
        description: siteConfig.description,
        email: siteConfig.email,
        telephone: `+${siteConfig.whatsappNumber}`,
        areaServed: "Worldwide",
        founder: {
          "@type": "Person",
          name: "Abdur Rahman",
          nationality: "Bangladeshi",
          jobTitle: "Manpower & Global Career Guide",
        },
        knowsAbout: [
          "Bangladeshi Manpower Development",
          "Legal Low-Cost Overseas Job Search",
          "International ATS CV Preparation",
          "BMET Legal Emigration Clearance",
          "MOFA & Embassy Attestation",
        ],
        sameAs: [
          siteConfig.social.youtube,
          siteConfig.social.facebook,
          siteConfig.social.linkedin,
        ],
      },
      {
        "@type": "WebSite",
        name: `${siteConfig.name} — ${siteConfig.tagline}`,
        url: siteConfig.url,
        inLanguage: ["bn", "en"],
        description: siteConfig.description,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}
