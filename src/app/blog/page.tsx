import type { Metadata } from "next";
import Link from "next/link";
import { pageMetadata, canonicalUrl } from "@/lib/seo";
import { buildBlogListJsonLd, getAllPosts, JOURNAL_DESCRIPTION } from "@/lib/blog";
import { JsonLd } from "@/components/JsonLd";
import { Navigation } from "@/features/Navigation";
import { SiteFooter } from "@/features/SiteFooter";

export const metadata: Metadata = {
  ...pageMetadata(
    "/blog",
    "Engineering Journal on AI, Software and Security",
    JOURNAL_DESCRIPTION,
  ),
  alternates: { canonical: canonicalUrl("/blog"), types: { "application/rss+xml": canonicalUrl("/feed.xml") } },
};

export default function BlogPage() {
  const posts = getAllPosts();
  return (
    <>
      <JsonLd data={buildBlogListJsonLd(posts)} /><Navigation />
      <div className="studio-wrap">
        <header className="index-intro"><h1>Engineering journal.</h1><p>{JOURNAL_DESCRIPTION}</p></header>
        <div className="journal-list">{posts.map(post => (
          <Link href={`/blog/${post.slug}`} key={post.slug}>
            <small><time dateTime={post.date}>{new Date(post.date).toLocaleDateString("en-US", {month: "short", day: "numeric", year: "numeric", timeZone: "UTC"})}</time><span className="journal-time">{post.readTime}</span></small>
            <div><h2>{post.title}</h2><p>{post.description}</p><small>{post.tags.join(" · ")}</small></div><span aria-hidden>↗</span>
          </Link>
        ))}{!posts.length && <p>No posts yet.</p>}</div>
        <a className="studio-link" href="/feed.xml">RSS feed ↗</a>
      </div><SiteFooter />
    </>
  );
}
