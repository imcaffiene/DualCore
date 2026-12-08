import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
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
      <div className="studio-wrap catalog-index">
        <header>
          <h1>Engineering journal.</h1>
          <p>{JOURNAL_DESCRIPTION}</p>
        </header>
        <div className="catalog-grid">
          {posts.map(post => (
            <Link href={`/blog/${post.slug}`} key={post.slug} className="catalog-entry">
              <div className="catalog-entry-title">
                <h2>{post.title}</h2>
                <ArrowUpRight size={15} aria-hidden="true" />
              </div>
              <p>{post.description}</p>
              <div className="catalog-entry-meta">
                {post.tags.map(tag => <span className="catalog-tag" key={tag}>{tag}</span>)}
                <span className="journal-date">
                  <time dateTime={post.date}>
                    {new Date(post.date).toLocaleDateString("en-US", { month: "short", year: "numeric", timeZone: "UTC" })}
                  </time> · {post.readTime}
                </span>
              </div>
            </Link>
          ))}
          {!posts.length && <p>No posts yet.</p>}
        </div>
        <a className="studio-link" href="/feed.xml">RSS feed ↗</a>
      </div>
      <SiteFooter />
    </>
  );
}
