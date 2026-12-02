import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowUpRight } from "lucide-react";

import { team } from "@/data/team";

export function Hero() {
  return (
    <section className="home-hero" aria-labelledby="studio-introduction">
      <div className="studio-wrap cover">
        <div className="cover-copy">
          <h1 id="studio-introduction">Software by<br /><strong>Sumit &amp; <br />Shubham.</strong></h1>
          <p>We’re two engineers in India building full-stack web apps, iOS and Android apps, and AI agents. You work with us from the first sketch through launch.</p>
          <a className="cover-link" href="#selected-work">See what we’ve shipped <ArrowDown size={18} /></a>
        </div>
        <div className="portraits" aria-label="The engineers">
          {team.map(member => (
            <Link key={member.initials} className="portrait" href={`/about#${member.initials}`}>
              <figure>
                <div className="portrait-photo">
                  <Image src={member.photo} sizes="(max-width: 700px) 40vw, 22vw" fill alt="" loading="eager" />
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
