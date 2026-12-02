import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, canonicalUrl } from "@/lib/seo";
import { getAllPosts } from "@/lib/blog";
import { JsonLd } from "@/components/JsonLd";
import { buildBlogListJsonLd } from "@/lib/blog";
import { Navigation } from "@/features/Navigation";
import { SiteFooter } from "@/features/SiteFooter";

export const metadata: Metadata = {
  ...pageMetadata(
  "/blog",
  "Engineering Journal on AI and Software Development",
  "Read essays by Sumit Kumar on building production AI agents, evaluating LLM outputs, and using AI coding tools in software development.",
  ),
  alternates: { canonical: canonicalUrl("/blog"), types: { "application/rss+xml": canonicalUrl("/feed.xml") } },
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
