import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SERVICES, service } from "../../../services";
import { ServicePage } from "../../../ui";

// every service is prerendered from generateStaticParams, so reading params here blocks nothing
export const instant = false;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: PageProps<"/services/[slug]">): Promise<Metadata> {
  const s = service((await params).slug);
  return { title: s?.title ?? "Services" };
}

export default async function ServiceRoute({ params }: PageProps<"/services/[slug]">) {
  const s = service((await params).slug);
  if (!s) notFound();
  return <ServicePage s={s} />;
}
