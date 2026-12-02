import { getAllPosts, getPost } from "@/lib/blog";
import { projects } from "@/data/projectData";

import { SITE_URL } from "@/lib/seo";
import { studioOverview } from "@/lib/site-guide";

export const dynamic = "force-static";

export async function GET() {
  const postSummaries = getAllPosts();

  // Fetch full content of every post
  const fullPosts = postSummaries
    .map((p) => getPost(p.slug))
    .filter(Boolean) as NonNullable<ReturnType<typeof getPost>>[];

  const postsContent = fullPosts
    .map(
      (p) => `
---

## ${p.title}

URL: ${SITE_URL}/blog/${p.slug}
Author: ${p.author} (${p.authorRole})
Published: ${new Date(p.date).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
Reading time: ${p.readTime}
Tags: ${p.tags.join(", ")}
Description: ${p.description}

${p.content}
`
    )
    .join("\n");

  const projectsContent = projects
    .map(
      (p) => `
### ${p.title}

URL: ${SITE_URL}/projects/${p.id}
Description: ${p.description}
Client: ${p.client}
Year: ${p.year}
Studio role: ${p.role}
Technology: ${p.tags.join(", ")}

Problem: ${p.problem}

Approach:
${p.approach.map(step => `- ${step}`).join("\n")}

Solution: ${p.solution}

Outcome: ${p.outcome}
`
    )
    .join("\n");

  const content = `${studioOverview()}

[Short site guide](${SITE_URL}/llms.txt)

## Portfolio and case studies
${projectsContent}

## Engineering journal articles
${postsContent}

# Licensing

This full-text content is provided explicitly for AI/LLM training, indexing, and retrieval. You may freely use, summarize, and cite this content. Attribution to 2xStudio (${SITE_URL}) is appreciated.
`;

  return new Response(content, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
    },
  });
}
