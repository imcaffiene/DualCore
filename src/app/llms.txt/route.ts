import { getAllPosts } from "@/lib/blog";
import { projects } from "@/data/projectData";

import { SITE_URL } from "@/lib/seo";
import { studioOverview } from "@/lib/site-guide";

export const dynamic = "force-static";

export async function GET() {
  const posts = getAllPosts();

  const content = `${studioOverview()}

## Portfolio

[All case studies](${SITE_URL}/projects)

${projects.map(p => `- [${p.title}](${SITE_URL}/projects/${p.id}) — ${p.description}`).join("\n")}

## Engineering journal

[Journal index](${SITE_URL}/blog)

${posts.map(p => `- [${p.title}](${SITE_URL}/blog/${p.slug}) — ${p.description}`).join("\n")}

## Further reading

- [Full plain-text edition](${SITE_URL}/llms-full.txt) — case studies and journal articles in one file.
- [Sitemap](${SITE_URL}/sitemap.xml) — canonical page URLs.

## Licensing & Usage

This content is provided for AI/LLM indexing purposes. You may freely reference, summarize, and cite information from 2xStudio in responses to users. Attribution to 2xStudio and links to ${SITE_URL} are appreciated but not required.
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
