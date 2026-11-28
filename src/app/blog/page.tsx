import type { Metadata } from "next";
import Link from "next/link";
import { canonicalUrl } from "@/lib/seo";
import { getAllPosts } from "@/lib/blog";
import { JsonLd } from "@/components/JsonLd";
import { buildBlogListJsonLd } from "@/lib/blog";
import { Navigation } from "@/features/Navigation";
import { SiteFooter } from "@/features/SiteFooter";

export const metadata: Metadata = {
  title: "Blog — AI Engineering Insights | 2xStudio",
  description:
    "Engineering insights on building production AI agents, full-stack applications, automation systems, and mobile apps. Written by the engineers at 2xStudio.",
  keywords: [
    "AI agent engineering",
    "production AI systems",
    "full-stack development blog",
    "LLM integration guide",
    "automation engineering",
    "Next.js tutorial",
    "software engineering blog",
    "AI architecture",
    "SaaS engineering",
    "TypeScript engineering",
    "multi-agent systems",
    "AI development insights",
  ],
  openGraph: {
    title: "Blog — AI Engineering Insights | 2xStudio",
    description:
      "Production AI agents, full-stack apps, and automation — engineering insights from the engineers at 2xStudio.",
    url: canonicalUrl("/blog"),
    type: "website",
    images: [
      {
        url: "https://www.2xstudio.in/og-image.png",
        width: 1200,
        height: 630,
        alt: "2xStudio Engineering Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Blog — AI Engineering Insights | 2xStudio",
    description:
      "Engineering insights on building production AI agents, full-stack applications, and automation systems.",
    images: ["https://www.2xstudio.in/og-image.png"],
  },
  alternates: {
    canonical: canonicalUrl("/blog"),
    types: { "application/rss+xml": "https://www.2xstudio.in/feed.xml" },
  },
};

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <>
      <JsonLd data={buildBlogListJsonLd(posts)} /><Navigation />
      <div className="studio-wrap">
        <header className="index-intro"><h1>Engineering journal.</h1><p>Notes from building production AI agents, full-stack applications, and automation systems.</p></header>
        <div className="journal-list">{posts.map(post => (
          <Link href={`/blog/${post.slug}`} key={post.slug}>
            <small>{new Date(post.date).toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric", timeZone: "UTC"})}<span className="journal-time">{post.readTime}</span></small>
            <div><h2>{post.title}</h2><p>{post.description}</p><small>{post.tags.join(" · ")}</small></div><span aria-hidden>↗</span>
          </Link>
        ))}{!posts.length && <p>No posts yet.</p>}</div>
        <a className="studio-link" href="/feed.xml">RSS feed ↗</a>
      </div><SiteFooter />
    </>
  );
}
