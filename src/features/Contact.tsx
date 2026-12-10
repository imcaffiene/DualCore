"use client";

import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { X } from "lucide-react";

const InquiryForm = lazy(() => import("./InquiryForm"));
const studioEmail = "imcaffiene@gmail.com";

export function Contact() {
  const [inquiryState, setInquiryState] = useState<"unopened" | "open" | "closed">("unopened");
  const inquiryOpen = inquiryState === "open";
  const triggerRef = useRef<HTMLButtonElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    if (inquiryOpen) headingRef.current?.focus();
  }, [inquiryOpen]);

  return (
    <section id="contact" className="contact-section border-t border-border" aria-labelledby="contact-title">
      <div className="studio-wrap studio-section">
        {/* <span className="font-mono text-[10px] tracking-[0.2em] uppercase text-text3">05 — Contact</span> */}
        <h2 id="contact-title" className="section-title mt-5 mb-6">Have something hard to build?</h2>
        <p className="max-w-sm font-sans text-sm font-light leading-[1.8] text-text3">A rough idea is enough. Tell us who will use it, what they need to do, and any deadline.</p>
        <div className="contact-options">
          <a className="contact-option" href={`mailto:${studioEmail}`}>
            <small>Scoped project</small><span>Email us the brief →</span><small>{studioEmail}</small>
          </a>
          <a className="contact-option" href="https://wa.me/918434262589" target="_blank" rel="noopener noreferrer">
            <small>Quick question</small><span>Chat on WhatsApp →</span><small>Reply within 24h</small>
          </a>
          <button ref={triggerRef} className="contact-option" type="button" aria-expanded={inquiryOpen} aria-controls="contact-inquiry"
            onClick={() => setInquiryState(inquiryOpen ? "closed" : "open")}>
            <small>Redesign, audit or sprint</small><span>Book a small engagement →</span><small>Honest about fit</small>
          </button>
        </div>
        <div id="contact-inquiry" hidden={!inquiryOpen} className="contact-inquiry">
          <div className="inquiry-intro">
            <h3 ref={headingRef} tabIndex={-1}>Project inquiry</h3>
            <p>Tell us what you’d like to build or improve. We’ll get back to you within 24 hours.</p>
          </div>
          <button type="button" className="inquiry-close" aria-label="Close project inquiry" onClick={() => {
            setInquiryState("closed");
            triggerRef.current?.focus();
          }}><X size={18} aria-hidden /></button>
          {inquiryState !== "unopened" && (
            <Suspense fallback={<p role="status">Loading form…</p>}>
              <InquiryForm studioEmail={studioEmail} />
            </Suspense>
          )}
        </div>
      </div>
    </section>
  );
}