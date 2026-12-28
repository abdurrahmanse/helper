import { API_ENDPOINTS } from "@/config/endpoints";
import {
  assessmentPageData,
  contactPageData,
  cvGuidePageData,
  destinationCorridorImages,
  destinationsPageData,
  documentCategoryTabs,
  documentsPageData,
  founderPrincipleVisuals,
  founderServiceCardVisuals,
  getCopy,
  professionSectorMedia,
  professionsPageData,
  serviceCategoryLabels,
  servicesPageData,
  serviceVisualPillars,
  videosPageData,
} from "@/data";
import { APP_IMAGES } from "@/constants";
import type { Locale } from "@/stores";

const hasRemoteApi = Boolean(process.env.NEXT_PUBLIC_API_URL);

export type SiteCopyData = ReturnType<typeof getCopy>;

export const localPageConfigs = {
  services: {
    pageData: servicesPageData,
    visualPillars: serviceVisualPillars,
    categoryLabels: serviceCategoryLabels,
  },
  professions: {
    pageData: professionsPageData,
    sectorMedia: professionSectorMedia,
  },
  destinations: {
    pageData: destinationsPageData,
    corridorImages: destinationCorridorImages,
  },
  videos: {
    pageData: videosPageData,
  },
  documents: {
    categoryTabs: documentCategoryTabs,
  },
  founderVisuals: {
    serviceCardVisuals: founderServiceCardVisuals,
    principleVisuals: founderPrincipleVisuals,
  },
  banners: {
    services: {
      variant: "services" as const,
      ...servicesPageData.banner,
      imageSrc: APP_IMAGES.cvDocumentsDesk,
      imageAlt: "CV and passport documentation workspace",
    },
    professions: {
      variant: "professions" as const,
      ...professionsPageData.banner,
      imageSrc: APP_IMAGES.visualHealthcare,
      imageAlt: "Global medical and skilled profession pathways",
    },
    destinations: {
      variant: "destinations" as const,
      ...destinationsPageData.banner,
      imageSrc: APP_IMAGES.countryUkEurope,
      imageAlt: "Worldwide open global destinations",
    },
    videos: {
      variant: "videos" as const,
      ...videosPageData.banner,
      imageSrc: APP_IMAGES.countryGulfCanada,
      imageAlt: "HELPER YouTube and Facebook video studio",
    },
    contact: {
      variant: "contact" as const,
      ...contactPageData.banner,
    },
    documents: {
      variant: "default" as const,
      ...documentsPageData.banner,
    },
    cvGuide: {
      variant: "default" as const,
      ...cvGuidePageData.banner,
    },
    assessment: {
      variant: "default" as const,
      ...assessmentPageData.banner,
    },
  },
} as const;

export type BannerPageKey = keyof typeof localPageConfigs.banners;

export type PageConfigKey = keyof typeof localPageConfigs;

export const pageConfigRepository = {
  async getSiteCopy(
    locale: Locale,
    signal?: AbortSignal
  ): Promise<SiteCopyData> {
    if (hasRemoteApi) {
      const [{ z }, { apiGet }] = await Promise.all([
        import("zod"),
        import("@/lib/api-client"),
      ]);
      const remote = await apiGet(
        API_ENDPOINTS.marketing.siteCopy,
        z.record(z.string(), z.unknown()),
        { params: { locale }, signal }
      );
      return { ...getCopy(locale), ...remote } as SiteCopyData;
    }
    return getCopy(locale);
  },

  async getPageConfig<K extends PageConfigKey>(
    page: K,
    signal?: AbortSignal
  ): Promise<(typeof localPageConfigs)[K]> {
    if (hasRemoteApi) {
      const [{ z }, { apiGet }] = await Promise.all([
        import("zod"),
        import("@/lib/api-client"),
      ]);
      const remote = await apiGet(
        API_ENDPOINTS.marketing.pageConfig(page),
        z.record(z.string(), z.unknown()),
        { signal }
      );
      return {
        ...localPageConfigs[page],
        ...remote,
      } as (typeof localPageConfigs)[K];
    }
    return localPageConfigs[page];
  },
};
