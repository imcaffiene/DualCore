export const SITE_URL = "https://www.2xstudio.in";

export function canonicalUrl(path: string): string {
  const clean =
    path === "/" ? "/" : "/" + path.replace(/^\/+/, "").replace(/\/+$/, "");
  return `${SITE_URL}${clean}`;
}

export function pageMetadata(path: string, title: string, description: string, image = `${canonicalUrl("/og-image.png")}?v=2`) {
  const displayTitle = title + " | 2xStudio";
  return {
    title: { absolute: displayTitle },
    description,
    alternates: { canonical: canonicalUrl(path) },
    openGraph: { type: "website" as const, siteName: "2xStudio", title: displayTitle, description, url: canonicalUrl(path), images: [image] },
    twitter: { card: "summary_large_image" as const, title: displayTitle, description, images: [image] },
  };
}
