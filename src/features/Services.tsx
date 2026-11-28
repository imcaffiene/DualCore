const services = [
  {
    num: "01",
    title: "Complex Apps",
    desc: "Multi-tenant platforms, real-time systems, and architectures that don't crumble at scale.",
    tags: ["SaaS", "Real-time", "Multi-tenant"],
  },
  {
    num: "02",
    title: "AI Agents",
    desc: "Multi-agent orchestration, tool-calling, RAG pipelines — production, not prototype.",
    tags: ["LangGraph", "RAG", "Orchestration"],
  },
  {
    num: "03",
    title: "Automation",
    desc: "Internal tools, workflow engines, and integrations that do the work of ten people.",
    tags: ["Workflows", "Integrations", "Triggers"],
  },
  {
    num: "04",
    title: "Mobile Apps",
    desc: "React Native + Expo apps that ship to both stores. Performance-first, always.",
    tags: ["React Native", "Expo", "iOS & Android"],
  },
  {
    num: "05",
    title: "DevOps & Infra",
    desc: "CI/CD, observability, cloud infrastructure. We own the full stack, not just the code.",
    tags: ["AWS", "Terraform", "k8s"],
  },
];

export function Services() {
  return (
    <section id="services" className="studio-wrap studio-section">
      <div className="split-heading"><h2>What we build</h2></div>
      <div className="service-list">{services.map(service => (
        <div key={service.title} className="service-line">
          <h3>{service.title}</h3><p>{service.desc}</p><small>{service.tags.join(" / ")}</small>
        </div>
      ))}</div>
    </section>
  );
}
