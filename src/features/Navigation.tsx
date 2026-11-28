"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight, Layers2, Menu, X } from "lucide-react";

const pages = [["Work", "/projects"], ["Studio", "/about"], ["Journal", "/blog"]];

export function Navigation() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);
  const path = usePathname();
  return (
    <header className="studio-header" onKeyDown={e => {
      if (open && e.key === "Escape") { setOpen(false); toggle.current?.focus(); }
    }}>
      <div className="studio-wrap studio-bar">
        <Link href="/" className="wordmark" aria-label="2xStudio home"><Layers2 aria-hidden size={29} strokeWidth={2.2} />2xStudio</Link>
        <button ref={toggle} className="menu-toggle" aria-controls="site-nav" aria-expanded={open} aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>
          {open ? <X /> : <Menu />}
        </button>
        <nav id="site-nav" aria-label="Main navigation" data-open={open}>
          {pages.map(([label, href]) => <Link key={href} href={href} aria-current={path.startsWith(href) ? "page" : undefined} onClick={() => setOpen(false)}>{label}</Link>)}
          <Link className="studio-button" href="/#contact" onClick={() => setOpen(false)}>Start a project <ArrowUpRight size={16} /></Link>
        </nav>
      </div>
    </header>
  );
}
