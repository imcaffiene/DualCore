"use client";
import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { projects } from "@/data/projectData";
import { Navigation } from "@/features/Navigation";
import { SiteFooter } from "@/features/SiteFooter";

type Filter = "all" | "web" | "android" | "ios";

const FILTERS: { label: string; value: Filter; }[] = [
  { label: "All work", value: "all" },
  { label: "Web", value: "web" },
  { label: "Android", value: "android" },
  { label: "iOS", value: "ios" },
];

export default function ProjectIndex() {
  const [filter, setFilter] = useState<Filter>("all");
  const filtered = projects.filter(project => {
    if (filter === "all") return true;
    if (filter === "web") return project.category !== "mobile";
    return project.platforms?.includes(filter);
  });
  return (
    <>
      <Navigation />
      <div className="studio-wrap catalog-index project-index">
        <header><h1>Our work.</h1><p>Eight products across web, mobile, and automation. Explore the engineering decisions behind each one.</p></header>
        <div className="filters" role="group" aria-label="Filter projects by platform">{FILTERS.map(f => (
          <button aria-pressed={filter === f.value} key={f.value} onClick={() => setFilter(f.value)}>{f.label}</button>
        ))}</div>
        <div className="catalog-grid">{filtered.map(project => (
          <article key={project.id} className="catalog-entry project-entry">
            <Link href={`/projects/${project.id}`} className="project-case">
              <div className="project-image">
                <Image unoptimized src={project.image} fill sizes="(max-width: 767px) 90vw, (max-width: 1023px) 45vw, 355px" alt="" />
              </div>
              <div className="catalog-entry-title"><h2>{project.title}</h2><ArrowUpRight size={15} aria-hidden /></div>
              <p>{project.description}</p>
            </Link>
            <div className="catalog-entry-meta">
              {project.tags.slice(0, 3).map(tag => <span key={tag} className="catalog-tag">{tag}</span>)}
            </div>
            <div className="project-credit">
              <span>{project.client} · {project.year}</span>
              {project.liveUrl && <a href={project.liveUrl} target="_blank" rel="noreferrer" aria-label={`Visit ${project.title}`}>Visit project ↗</a>}
            </div>
          </article>
        ))}</div>
      </div><SiteFooter />
    </>
  );
}
