import { pageMetadata } from "@/lib/seo";
import { buildProjectsListJsonLd } from "@/lib/jsonld";
import { JsonLd } from "@/components/JsonLd";
import { projects } from "@/data/projectData";
import ProjectIndex from "./ProjectIndex";

export const metadata = pageMetadata(
  "/projects",
  "Software Development Case Studies",
  "Explore web, mobile, and automation projects built by 2xStudio. Each case study explains the client’s problem, the engineering choices, and what shipped.",
);

export default function ProjectsPage() {
  return <><JsonLd data={buildProjectsListJsonLd(projects)} /><ProjectIndex /></>;
}
