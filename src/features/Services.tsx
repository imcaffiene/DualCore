import { services } from "@/data/services";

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
