import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { Navigation } from "@/features/Navigation";
import { SiteFooter } from "@/features/SiteFooter";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projectData";
import { Hero } from "@/features/Hero";
import { Services } from "@/features/Services";
import { WhyUs } from "@/features/WhyUs";
import { Contact } from "@/features/Contact";
import { JsonLd } from "@/components/JsonLd";
import { buildProfessionalServiceJsonLd, buildWebSiteJsonLd } from "@/lib/jsonld";

export const metadata: Metadata = pageMetadata(
  "/",
  "Web, Mobile & AI Development Studio",
  "Work directly with Sumit Kumar and Shubham Singh, two engineers in India building SaaS platforms, iOS and Android apps, AI agents, and workflow automation.",
);

const featuredWork = [
  { id: "dmflow-instagram-automation", name: "DMFlow", detail: "Instagram messaging and automation for creators" },
  { id: "nodebase-automation", name: "Nodebase", detail: "A visual workflow builder for operations teams" },
  { id: "fridge-ai", name: "Fridge AI", detail: "An iOS and Android app that turns fridge photos into recipes" },
];

export default function HomePage() {
  return (
    <div className="bg-background min-h-screen">
      <JsonLd data={buildProfessionalServiceJsonLd()} />
      <JsonLd data={buildWebSiteJsonLd()} />
      <Navigation />

      <Hero />

      <section id="selected-work" className="studio-wrap studio-section selected-work">
        <div className="split-heading">
          <h2>Selected work</h2>
          <Link className="studio-link" href="/projects">All {projects.length} projects <ArrowUpRight size={16} /></Link>
        </div>
        <div className="work-index">
          {featuredWork.map(({ id, name, detail }) => (
            <Link href={`/projects/${id}`} key={id}>
              <h3>{name}</h3><p>{detail}</p><ArrowUpRight size={24} aria-hidden />
            </Link>
          ))}
        </div>
      </section>
      <Services />
      <WhyUs />
      <Contact />

      <SiteFooter />
    </div>
  );
}