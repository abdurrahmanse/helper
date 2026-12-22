import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  ServiceDetailView,
  getServiceById,
  serviceItems,
} from "@/modules/services";

export function generateStaticParams() {
  return serviceItems.map((item) => ({ slug: item.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceById(slug);
  if (!service) {
    return { title: "Service Not Found" };
  }
  return {
    title: service.title,
    description: service.summary,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceById(slug);

  if (!service) {
    notFound();
  }

  return <ServiceDetailView service={service} />;
}
