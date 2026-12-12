import type { BlogPosting } from "schema-dts";
import { PERSON_ID, canonicalUrl, siteUrl } from "./schema";

export type ArticleSchemaData = {
  path: string;
  title: string;
  description: string;
  pubDate: Date;
  updatedDate?: Date;
  image?: string;
};

export function articleId(path: string): string {
  return `${canonicalUrl(path)}#article`;
}

export function articleSchema({
  path,
  title,
  description,
  pubDate,
  updatedDate,
  image,
}: ArticleSchemaData): BlogPosting {
  return {
    "@type": "BlogPosting",
    "@id": articleId(path),
    headline: title,
    description,
    url: canonicalUrl(path),
    mainEntityOfPage: { "@id": `${canonicalUrl(path)}#webpage` },
    datePublished: pubDate.toISOString(),
    ...(updatedDate ? { dateModified: updatedDate.toISOString() } : {}),
    ...(image ? { image: siteUrl(image) } : {}),
    inLanguage: "en-GH",
    author: { "@type": "Person", "@id": PERSON_ID, name: "Coffey Vidzro", url: canonicalUrl("/about") },
    publisher: { "@id": PERSON_ID },
  };
}
