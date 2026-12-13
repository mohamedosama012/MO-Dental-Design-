import type { Metadata } from "next";
import { CaseDetailContent } from "../../components/CaseDetailContent";
import { caseData } from "../case-data";
import { SITE } from "../../../config/site";

export function generateStaticParams() {
  return Object.keys(caseData).filter((slug) => !caseData[slug].hidden).map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const data = caseData[slug];
  if (!data || data.hidden) return { title: "Case Not Found | MO Dental Design" };

  const title = `${data.title} | MO Dental Design`;
  const description = `${data.type} — clinical problem, diagnostic reasoning, and digital solution behind this ${data.title.toLowerCase()} case, designed in exocad by Dr. Mohamed Osama.`;
  const url = `/cases/${slug}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      images: [{ url: "/brand/og-image.png", width: 1200, height: 630, alt: title }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/brand/og-image.png"],
    },
  };
}

export default async function CaseDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const data = caseData[slug];

  if (!data || data.hidden) {
    return (
      <div style={{ paddingTop: 120 }} className="container">
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 32, color: "var(--mo-ivory)" }}>
          Case not found
        </h1>
      </div>
    );
  }

  const url = `${SITE.url}/cases/${slug}`;

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@graph": [
              {
                "@type": "CreativeWork",
                headline: data.title,
                about: data.type,
                url,
                image: `${SITE.url}${data.heroImage}`,
                author: {
                  "@type": "Person",
                  name: SITE.ownerName,
                },
              },
              {
                "@type": "BreadcrumbList",
                itemListElement: [
                  { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
                  { "@type": "ListItem", position: 2, name: "Cases", item: `${SITE.url}/cases` },
                  { "@type": "ListItem", position: 3, name: data.title, item: url },
                ],
              },
            ],
          }),
        }}
      />
      <CaseDetailContent
        type={data.type}
        title={data.title}
        images={data.images}
        nextSlug={data.nextSlug}
        nextTitle={data.nextTitle}
        narrative={data.narrative}
      />
    </>
  );
}
