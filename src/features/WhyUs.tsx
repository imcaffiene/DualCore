const items = [
  {
    num: "01",
    heading: "Discovery",
    body: "We walk through the task your users need to complete, map their current workflow, and agree on what the first release should cover.",
    tag: "Phase 01",
    stat: "Clarity",
    deliverables: ["A map of the current workflow", "A shared board for the first release", "A fixed-price quote and written scope"],
  },
  {
    num: "02",
    heading: "Design",
    body: "You try a clickable version of the main screens in Figma. We use your feedback to settle how the product should work before we build it.",
    tag: "Phase 02",
    stat: "Figma",
    deliverables: ["Screen layouts and user flows", "Detailed designs and reusable styles", "A prototype you can review with your team"],
  },
  {
    num: "03",
    heading: "Build",
    body: "You get a private link to the work in progress. At each demo, you can try the latest changes and tell us what needs adjusting.",
    tag: "Phase 03",
    stat: "Ship",
    deliverables: ["Working features from the agreed scope", "Integrations with the tools your product needs", "A test build for hands-on feedback"],
  },
  {
    num: "04",
    heading: "Launch",
    body: "We test the main user journeys, check accessibility and speed, and walk your team through running the product.",
    tag: "Phase 04",
    stat: "Live",
    deliverables: ["Browser and device checks", "Store submissions for mobile apps", "Handover notes and recorded walkthroughs"],
  },
  {
    num: "05",
    heading: "Support",
    body: "Send us any launch issues directly. Bug fixes are included for the first 14 days. After that, you can choose monthly support.",
    tag: "Phase 05",
    stat: "Always",
    deliverables: ["Fixes for bugs in the shipped release", "Optional monthly development and maintenance", "Updates in writing"],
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
