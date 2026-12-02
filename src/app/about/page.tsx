import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { JsonLd } from "@/components/JsonLd";
import { buildAboutPageJsonLd } from "@/lib/jsonld";
import AboutPageClient from "./AboutPageClient";

export const metadata: Metadata = pageMetadata(
  "/about",
  "Meet Sumit Kumar and Shubham Singh",
  "Meet the engineers behind 2xStudio. Sumit builds web platforms and AI systems. Shubham builds iOS and Android apps. See how they scope and deliver projects.",
);

export default function AboutPage() {
  return (
    <>
      <JsonLd data={buildAboutPageJsonLd()} />
      <AboutPageClient />
    </>
  );
}
