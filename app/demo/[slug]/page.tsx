import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CATALOG, getCatalogTemplate } from "@/lib/catalog";
import DemoPhoneViewer from "@/components/DemoPhoneViewer";
import { canonical } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

function resolveTemplate(slug: string) {
  return (
    getCatalogTemplate(slug) ||
    CATALOG.find((t) => t.demoUrl === `/${slug}` || t.demoUrl === `/${slug}/`)
  );
}

export function generateStaticParams() {
  return CATALOG.map((t) => ({ slug: t.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const tpl = resolveTemplate(slug);
  if (!tpl) {
    return { title: "Demo Not Found", robots: { index: false, follow: false } };
  }
  const url = canonical(`/demo/${tpl.slug}`);
  return {
    title: `${tpl.name} — Live Invitation Demo`,
    description: `${tpl.description} Preview ${tpl.name} live in an interactive mobile view on Mehfill.in.`,
    alternates: { canonical: url },
    openGraph: {
      title: `${tpl.name} — Live Demo | Mehfill.in`,
      description: tpl.tagline,
      url,
      siteName: "Mehfill.in",
      locale: "en_IN",
      type: "website",
      images: [{ url: tpl.image, width: 1200, height: 630, alt: `${tpl.name} live demo` }],
    },
  };
}

export default async function DemoPhonePage({ params }: Params) {
  const { slug } = await params;
  const tpl = resolveTemplate(slug);
  if (!tpl) notFound();

  return <DemoPhoneViewer template={tpl} allTemplates={CATALOG} />;
}
