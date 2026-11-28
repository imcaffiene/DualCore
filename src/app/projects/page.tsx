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

export default function ProjectsPage() {
  const [filter, setFilter] = useState<Filter>("all");
  const filtered = projects.filter(project => {
    if (filter === "all") return true;
    if (filter === "web") return project.category !== "mobile";
    return project.platforms?.includes(filter);
  });
  return (
    <>
      <Navigation />
      <div className="studio-wrap">
        <header className="index-intro"><h1>Our work.</h1><p>Eight products across web, mobile, and automation. Explore the engineering decisions behind each one.</p></header>
        <div className="filters" role="group" aria-label="Filter projects by platform">{FILTERS.map(f => (
          <button aria-pressed={filter === f.value} key={f.value} onClick={() => setFilter(f.value)}>{f.label}</button>
        ))}</div>
        <div className="project-grid">{filtered.map(project => (
          <article key={project.id}>
            <Link href={`/projects/${project.id}`} className="project-link">
              <div className="project-image"><Image unoptimized src={project.image} fill sizes="(max-width: 700px) 92vw, 45vw" alt="" /></div>
              <small>{project.client} · {project.year}</small><h2>{project.title}<ArrowUpRight size={22} /></h2>
            </Link>
            <p>{project.description}</p>
            {project.liveUrl && <a href={project.liveUrl} className="studio-link" target="_blank" rel="noreferrer">Visit project ↗</a>}
          </article>
        ))}</div>
      </div><SiteFooter />
    </>
  );
}
