import Image from "next/image";
import { Navigation } from "@/features/Navigation";
import { SiteFooter } from "@/features/SiteFooter";

const stats = [
  { num: "8+",  label: "Projects shipped" },
  { num: "1+",   label: "Years building"   },
  { num: "3",    label: "Platforms"        },
  { num: "24h",  label: "Response time"    },
];

const team = [
  {
    initials: "SK",
    photo: "/team/sumit.jpg",
    firstName: "SUMIT",
    lastName: "KUMAR",
    role: "Full-Stack Engineering & AI",
    bio: "Builds complex full-stack applications and production AI agent systems — multi-tenant platforms, automation engines, LLM pipelines, and everything in between. Owns everything from system design to deployment.",
    skills: ["AI Agents", "LLMs", "Next.js", "TypeScript", "Node.js", "System Design"],
    social: { label: "@i_m_caffeine", href: "https://x.com/i_m_caffeine", platform: "X / Twitter" },
  },
  {
    initials: "SS",
    photo: "/team/shubham.jpeg",
    firstName: "SHUBHAM",
    lastName: "SINGH",
    role: "Mobile Engineering — iOS & Android",
    bio: "Ships cross-platform mobile apps from zero to App Store and Play Store. Owns the full mobile stack — architecture, native APIs, performance, and on-device AI integration.",
    skills: ["Flutter", "Swift", "Kotlin", "iOS", "Android", "On-device AI"],
    social: { label: "shubhamsingh2135", href: "https://www.linkedin.com/in/shubhamsingh2135/", platform: "LinkedIn" },
  },
];

const faqs = [
  { q: "How much does a project cost?",              a: "Every project is scoped individually based on your goals, timeline, and requirements. We'd first discuss the details with you, understand the full scope, and then share a tailored quote." },
  { q: "How long until my project ships?",           a: "Timelines depend on scope, but most projects wrap up within 2–6 weeks. After our initial discussion, you'll receive a clear timeline with milestones." },
  { q: "Why not just hire a full-time developer?",   a: "Hiring in-house is costly — experienced designers can exceed $100k and developers $120k annually, not including benefits. We deliver senior-level expertise at a fraction of the cost." },
  { q: "Do you handle both design AND development?", a: "Yes — that's the whole point of 2xStudio. One of us leads design (Figma, UX, brand), the other leads engineering (front-end, back-end, infra). No hand-offs, no 'that's not in scope', no separate vendors." },
  { q: "What if I just need a redesign or a small change?", a: "We take on small scoped engagements too — landing pages, redesigns, audits, or week-long sprints. Tell us what you need and we'll be honest about fit." },
  { q: "Do you offer ongoing maintenance?",          a: "Yes. After launch you can keep us on a monthly retainer for new features, fixes, and improvements. We always reply to bug reports for free in the first 14 days." },
  { q: "Can you build AI agents and automation systems?", a: "That's our core expertise. We've shipped production AI agent systems — multi-agent orchestration, LLM pipelines, RAG systems, and workflow builders processing 250+ operations/hour. Real products, not demos." },
  { q: "Where are you based and what timezones do you cover?", a: "Fully remote. We overlap with most timezones across the US, Europe, and Asia. Async-first by default — calls when they actually move things forward." },
];

export default function AboutPageClient() {
  return (
    <>
      <Navigation />
      <section className="studio-wrap index-intro"><h1>Meet the studio.</h1><p>Two independent engineers based in India. We work directly with you on the architecture, design, and delivery of your product.</p></section>
      <section className="studio-wrap team-grid" aria-label="Our team">{team.map(member => (
        <article key={member.initials}><Image src={member.photo} width={700} height={800} alt={member.firstName + " " + member.lastName} />
          <small>{member.role}</small><h2>{member.firstName.toLowerCase()} {member.lastName.toLowerCase()}</h2>
          <p>{member.bio}</p><p className="team-skills">{member.skills.join(" · ")}</p>
          <a className="studio-link" href={member.social.href}>{member.social.platform} ↗</a>
        </article>
      ))}</section>
      <dl className="studio-wrap hero-metrics">{stats.map(s => <div key={s.label}><dt>{s.label}</dt><dd>{s.num}</dd></div>)}</dl>
      <section className="process-section"><div className="studio-wrap process-layout"><h2>Working with us</h2><div>{faqs.map(item => (
        <details key={item.q}><summary>{item.q}<span aria-hidden>+</span></summary><p>{item.a}</p></details>
      ))}</div></div></section>
      <SiteFooter />
    </>
  );
}
