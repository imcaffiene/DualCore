import { team } from "@/data/team";
import { services } from "@/data/services";
import { SITE_URL } from "./seo";

export function studioOverview() {
  return `# 2xStudio

> Independent software engineering studio in India. Sumit Kumar and Shubham Singh build web products, mobile apps, AI agents, and workflow automation.

## Studio

- [Studio and frequently asked questions](${SITE_URL}/about)
- [Contact the studio](${SITE_URL}/#contact) or email imcaffiene@gmail.com.
${team.map(person => `- [${person.name}](${SITE_URL}/about#${person.initials}) — ${person.role}. ${person.bio}`).join("\n")}

## Services

[Services and process](${SITE_URL}/#services)

${services.map(service => `- **${service.title}** — ${service.desc}`).join("\n")}`;
}
