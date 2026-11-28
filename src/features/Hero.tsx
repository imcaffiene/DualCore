import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const metrics = [
  ["8+", "Products shipped"], ["200K+", "Product users"],
  ["99.9%", "Uptime"], ["4.4★", "App Store rating"],
];

export function Hero() {
  return (
    <section className="home-hero">
      <div className="studio-wrap hero-layout">
        <div className="hero-copy">
          <p className="availability"><i /> Available for projects</p>
          <h1>Two engineers.<br /><em>One studio.</em></h1>
          <p className="hero-intro">We design and build full-stack products, AI agents, and automation systems. From first sketch to production, you work directly with us.</p>
          <div className="hero-links">
            <Link className="studio-button" href="/projects">Explore our work <ArrowUpRight size={17} /></Link>
            <Link className="studio-link" href="/about">Meet the studio <ArrowDownRight size={16} /></Link>
          </div>
        </div>
        <Image className="hero-art" src="/studio-knot.webp" width={1080} height={1080} alt="" loading="eager" unoptimized />
      </div>
      <dl className="studio-wrap hero-metrics">
        {metrics.map(([value, label]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
      </dl>
    </section>
  );
}
