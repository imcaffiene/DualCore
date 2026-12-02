"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

function getTimeRange() {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kolkata", hour: "2-digit", minute: "2-digit" }).format(new Date());
}

function NavLink({ href, className, style, children }: { href: string; className?: string; style?: React.CSSProperties; children: React.ReactNode; }) {
  return <Link href={href} className={className} style={style}>{children}</Link>;
}

export function SiteFooter() {
  const year = new Date().getFullYear();
  const [timeRange, setTimeRange] = useState("09–19");


  useEffect(() => {
    const id = setTimeout(() => {
      setTimeRange(getTimeRange());
    }, 0);
    const interval = setInterval(() => setTimeRange(getTimeRange()), 60000);
    return () => {
      clearTimeout(id);
      clearInterval(interval);
    };
  }, []);

  return (
    <footer className="studio-footer relative border-t" style={{ marginTop: "clamp(64px, 8vw, 128px)" }}>
      <div className="mx-auto max-w-7xl px-6 py-20 lg:px-10">
        <div className="grid gap-16 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="font-mono text-[10px] tracking-[0.22em] uppercase"
              style={{ color: "hsl(var(--primary))" }}>
              Open for projects
            </div>

            <h2 className="mt-6 font-display leading-[0.95] tracking-tight"
              style={{ fontSize: "clamp(36px, 5vw, 72px)", color: "hsl(var(--foreground))" }}>
              Have something <em style={{ color: "hsl(var(--primary))" }}>hard</em>
              <br /> to build?
            </h2>
            <NavLink href="/#contact" className="mt-10 inline-block font-mono text-[11px] tracking-[0.16em] uppercase" style={{ color: "hsl(var(--foreground))", paddingBottom: 4, borderBottom: "1px solid hsl(var(--primary))" }}>
              Start a conversation →
            </NavLink>
          </div>

          <div className="grid grid-cols-2 gap-10 lg:col-span-6 lg:grid-cols-3">
            <FooterCol label="Site">
              <li>
                <NavLink href="/projects"
                  className="hover:opacity-70 transition-opacity"
                  style={{
                    color: "hsl(var(--foreground))",
                    fontFamily: "var(--font-display)",
                    fontSize: "18px"
                  }}
                >
                  Work
                </NavLink>
              </li>

              <li>
                <NavLink href="/#services"
                  className="hover:opacity-70 transition-opacity"
                  style={{
                    color: "hsl(var(--foreground))",
                    fontFamily: "var(--font-display)",
                    fontSize: "18px"
                  }}
                >
                  Services
                </NavLink>
              </li>

              <li>
                <NavLink href="/about"
                  className="hover:opacity-70 transition-opacity"
                  style={{
                    color: "hsl(var(--foreground))",
                    fontFamily: "var(--font-display)",
                    fontSize: "18px"
                  }}
                >
                  Studio
                </NavLink>
              </li>

              <li>
                <NavLink href="/#contact"
                  className="hover:opacity-70 transition-opacity"
                  style={{
                    color: "hsl(var(--foreground))",
                    fontFamily: "var(--font-display)",
                    fontSize: "18px"
                  }}>
                  Contact
                </NavLink>
              </li>
              <li><a href="/llms.txt" className="hover:underline">Plain-text site guide</a></li>
            </FooterCol>

            <FooterCol label="Connect">
              <li>
                <a href="mailto:imcaffiene@gmail.com"
                  className="hover:opacity-70 transition-opacity"
                  style={{ color: "hsl(var(--foreground))" }}>
                  Email
                </a>
              </li>

              <li>
                <a href="https://www.linkedin.com/in/shubhamsingh2135/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-70 transition-opacity"
                  style={{ color: "hsl(var(--foreground))" }}>
                  LinkedIn
                </a>
              </li>

              <li>
                <a href="https://github.com/imcaffiene"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-70 transition-opacity"
                  style={{ color: "hsl(var(--foreground))" }}>
                  GitHub
                </a>
              </li>

              <li>
                <a href="https://x.com/i_m_caffeine"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:opacity-70 transition-opacity"
                  style={{ color: "hsl(var(--foreground))" }}>
                  X / Twitter
                </a>
              </li>
            </FooterCol>

            <div className="col-span-2 lg:col-span-1">
              <div className="font-mono text-[9px] tracking-[0.2em] uppercase" style={{ color: "hsl(var(--text3))" }}>Studio</div>
              <div
                className="mt-4 font-display text-lg leading-snug"
                style={{ color: "hsl(var(--foreground))" }}
              >
                Remote-first<br />
                India
              </div>

              <div className="mt-3 font-mono text-xs" style={{ color: "hsl(var(--muted-foreground))" }}>
                UTC+05:30 · Now {timeRange}
              </div>
            </div>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-4 border-t border-border/60 pt-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <NavLink href="/">
              <span className="font-sans text-sm font-semibold tracking-tight" style={{ color: "hsl(var(--foreground))" }}>
                2x<span style={{ color: "hsl(var(--muted-foreground))" }}>Studio</span>
              </span>
            </NavLink>
            <p className="font-mono text-[11px]" style={{ color: "hsl(var(--muted-foreground))" }}>
              © {year} · All systems operational
            </p>
          </div>
          <p className="flex items-center gap-2 font-mono text-[11px]" style={{ color: "hsl(var(--muted-foreground))" }}>
            <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: "hsl(var(--green))" }} />
            Remote-first · India
          </p>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ label, children }: { label: string; children: React.ReactNode; }) {
  return (
    <div>
      <div className="font-mono text-[9px] tracking-[0.2em] uppercase" style={{ color: "hsl(var(--text3))" }}>{label}</div>
      <ul className="mt-4 space-y-2.5 font-display text-lg" style={{ color: "hsl(var(--foreground))" }}>{children}</ul>
    </div>
  );
}
