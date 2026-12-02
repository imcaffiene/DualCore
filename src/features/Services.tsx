const services = [
  {
    num: "01",
    title: "Full-stack web development",
    desc: "We build SaaS products with customer accounts, billing, and reporting. For DMFlow, that included a queue to deliver Instagram messages.",
    tags: ["SaaS", "Real-time", "Multi-tenant"],
  },
  {
    num: "02",
    title: "AI agent development",
    desc: "We connect language models to your data and tools so an agent can retrieve information and act on it inside your product.",
    tags: ["LangGraph", "RAG", "Orchestration"],
  },
  {
    num: "03",
    title: "Workflow automation",
    desc: "We connect the tools your team already uses. In Nodebase, operators can route a Stripe event to Slack or send a form response to an AI summarizer.",
    tags: ["Workflows", "Integrations", "Triggers"],
  },
  {
    num: "04",
    title: "Mobile app development",
    desc: "We build iOS and Android apps. Fridge AI uses a phone camera to identify ingredients and suggest recipes.",
    tags: ["Flutter", "iOS", "Android"],
  },
  {
    num: "05",
    title: "Cloud infrastructure",
    desc: "We set up deployments, background jobs, and monitoring so your team can release changes and investigate failures.",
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
