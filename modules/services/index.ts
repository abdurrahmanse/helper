export { ServicesCatalog } from "@/modules/services/services-catalog";
export { ServiceCard } from "@/modules/services/service-card";
export { ServiceDetailView } from "@/modules/services/service-detail-view";
export { serviceItems, getServiceById } from "@/modules/services/data";
export { servicesRepository } from "@/modules/services/repository";
export { useServicesQuery, useServiceDetailQuery } from "@/modules/services/hooks";
export { serviceItemSchema, serviceListSchema } from "@/modules/services/schema";
export type { ServiceItem, ServicePackage } from "@/modules/services/types";
