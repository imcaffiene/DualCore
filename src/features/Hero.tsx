import { getImageProps } from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { team } from "@/data/team";

export function Hero() {
  return (
    <section className="engineering-hero" aria-labelledby="studio-introduction">
      <div className="studio-wrap engineering-cover">
        <div>
          <h1 id="studio-introduction">Hi, we’re Sumit <br />&amp; Shubham.</h1>
          <p>We’re the two engineers behind 2xStudio. We build web apps, mobile apps, and AI tools. From your first sketch to launch day, you work directly with us.</p>
          <a className="engineering-action" href="#selected-work">Explore our projects <ArrowDown size={16} /></a>
        </div>
        <div className="portraits" aria-label="The engineers">
          {team.map(member => (
            <Link prefetch={false} key={member.initials} className="portrait" href={`/about#${member.initials}`}>
              <figure>
                <div className="portrait-photo">
                  <img {...getImageProps({
                    src: member.photo, alt: "", fill: true, loading: "eager",
                    sizes: "(max-width: 700px) 40vw, 22vw",
                  }).props} />
                </div>
                <figcaption>{member.name}<ArrowUpRight size={15} aria-hidden /></figcaption>
              </figure>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
