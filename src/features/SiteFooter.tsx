import Link from "next/link";

export function SiteFooter() {
  return (
    <footer className="studio-footer compact-footer font-mono text-[11px]">
      <div className="compact-footer-inner">
        <span>© {new Date().getFullYear()} <Link href="/" className="font-sans text-sm font-semibold tracking-tight text-foreground">2×Studio</Link> · Remote-first · India</span>
        <nav aria-label="Studio social links">
          <a href="https://github.com/imcaffiene">GitHub</a>
          <a href="https://x.com/i_m_caffeine">X</a>
          <a href="https://www.linkedin.com/in/shubhamsingh2135/">LinkedIn</a>
        </nav>
      </div>
    </footer>
  );
}
