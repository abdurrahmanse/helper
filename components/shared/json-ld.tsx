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
        founder: {
          "@type": "Person",
          name: "Abdur Rahman",
        },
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
