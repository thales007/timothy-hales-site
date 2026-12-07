import type { Metadata } from "next";
import { AMAZON_AUTHOR_URL, LINKEDIN_URL, SITE_URL, type Book } from "@/lib/site";

/**
 * Per-page metadata: title, description, canonical URL, and matching
 * link-preview (Open Graph / Twitter) tags. Pages must set these themselves,
 * otherwise they inherit the home page's preview from the root layout.
 * `absolute` skips the "| Timothy Hales" suffix.
 */
export function pageMeta({
  title,
  description,
  path,
  absolute = false,
  ownImage = false,
}: {
  title: string;
  description: string;
  path: string;
  absolute?: boolean;
  /** True when the route has its own opengraph-image file. */
  ownImage?: boolean;
}): Metadata {
  const image = ownImage ? {} : { images: [{ url: "/opengraph-image", width: 1200, height: 630 }] };
  const full = absolute ? title : `${title} | Timothy Hales`;
  return {
    title: absolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: full,
      description,
      url: path,
      siteName: "Timothy Hales",
      type: "website",
      // Setting openGraph here replaces the layout's, so re-add the site share
      // image. Pages with their own opengraph-image file (books) still use theirs.
      ...image,
    },
    twitter: { card: "summary_large_image", title: full, description, ...image },
  };
}

/** Structured data, rendered as <script type="application/ld+json">. */
export function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export const personLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${SITE_URL}/#timothy`,
  name: "Timothy Hales",
  url: SITE_URL,
  image: `${SITE_URL}/images/Timothy-Office.jpg`,
  jobTitle: "GIS Educator and Children's Book Author",
  sameAs: [LINKEDIN_URL, AMAZON_AUTHOR_URL],
};

export function bookLd(book: Book) {
  return {
    "@context": "https://schema.org",
    "@type": "Book",
    name: book.title,
    url: `${SITE_URL}/books/${book.slug}`,
    image: `${SITE_URL}${book.cover}`,
    description: book.seo.description,
    author: { "@type": "Person", "@id": `${SITE_URL}/#timothy`, name: "Timothy Hales", url: SITE_URL },
    inLanguage: "en",
    ...book.seo.ld,
  };
}
