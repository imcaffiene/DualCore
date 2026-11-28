const items = [
  {
    num: "01",
    heading: "Discovery",
    body: "We get inside your head, your users' heads, and the problem itself. No code, no Figma — just clarity about what we're building and why.",
    tag: "Phase 01",
    stat: "Clarity",
    deliverables: ["Stakeholder interviews + workflow mapping", "Scope definition and shared project board", "Fixed-price quote and signed SOW"],
  },
  {
    num: "02",
    heading: "Design",
    body: "Information architecture first, then high-fidelity screens. You see real designs early and sign off before a single line of code is written.",
    tag: "Phase 02",
    stat: "Figma",
    deliverables: ["IA, user flows & wireframes", "High-fidelity Figma + design system tokens", "Clickable prototype for sign-off"],
  },
  {
    num: "03",
    heading: "Build",
    body: "We build in parallel — web and mobile developed simultaneously where needed. Regular demos, a live staging URL, and full visibility into progress.",
    tag: "Phase 03",
    stat: "Ship",
    deliverables: ["Production-grade web app (Next.js + TypeScript)", "AI agent architecture + LLM integration", "Regular demos + staging deploys throughout"],
  },
  {
    num: "04",
    heading: "Launch",
    body: "QA, accessibility audit, performance pass, and a clean cutover. We sweat the details so launch day is boring — the way it should be.",
    tag: "Phase 04",
    stat: "Live",
    deliverables: ["Cross-browser, cross-device QA", "App Store + Play Store submission (if mobile)", "Hand-off docs + recorded walkthroughs"],
  },
  {
    num: "05",
    heading: "Support",
    body: "14 days of free post-launch support included. After that, optional retainer for new features, fixes, and ongoing iteration.",
    tag: "Phase 05",
    stat: "Always",
    deliverables: ["14-day free bug-fix window", "Optional monthly retainer", "Async-first communication, always"],
  },
];

export function WhyUs() {
  return (
    <section id="process" className="process-section">
      <div className="studio-wrap process-layout">
        <h2>How we work</h2>
        <div>{items.map((phase, index) => (
          <details key={phase.heading} name="studio-process" open={index === 0}>
            <summary>{phase.heading}<span aria-hidden>+</span></summary>
            <p>{phase.body}</p><ul>{phase.deliverables.map(line => <li key={line}>{line}</li>)}</ul>
          </details>
        ))}</div>
      </div>
    </section>
  );
}
