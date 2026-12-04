import type { MetadataRoute } from "next";
import { canonicalUrl } from "@/lib/seo";
import { projects } from "@/data/projectData";
import { getAllPosts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...["/", "/about", "/projects", "/blog"].map(path => ({ url: canonicalUrl(path) })),
    ...projects.map(project => ({ url: canonicalUrl("/projects/" + project.id) })),
    ...getAllPosts().map(post => ({
      url: canonicalUrl("/blog/" + post.slug),
      ...(post.previewImage && { images: [post.previewImage] }),
    })),
  ];
}
