"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";


export function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Check if user already decided
    const stored = localStorage.getItem("2xStudio:cookie-consent");
    if (stored === "granted" || stored === "denied") {
      const id = setTimeout(() => {
        applyConsent(stored);
      }, 0);
      return () => clearTimeout(id);
    } else {
      // Show banner after short delay so page loads first
      const t = setTimeout(() => setVisible(true), 1200);
      return () => clearTimeout(t);
    }
  }, []);

  function applyConsent(value: "granted" | "denied") {
    if (typeof window === "undefined" || !window.gtag) return;

    window.gtag("consent", "update", {
      analytics_storage: value,
      ad_storage: "denied",       // always deny ads
      ad_user_data: "denied",
      ad_personalization: "denied",
    });
  }

  function handleAccept() {
    localStorage.setItem("2xStudio:cookie-consent", "granted");
    applyConsent("granted");
    setVisible(false);
  }

  function handleDecline() {
    localStorage.setItem("2xStudio:cookie-consent", "denied");
    applyConsent("denied");
    setVisible(false);
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          role="dialog"
          aria-label="Cookie consent"
          aria-live="polite"
          className="consent-popup fixed bottom-4 left-4 z-50"
        >
          <div className="rounded-xl border border-border bg-white p-4 shadow-lg">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-sm font-semibold text-foreground">
                  Analytics preferences
                </p>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  Allow Google Analytics to measure visits to this site?
                </p>
              </div>
              {/* Dismiss without deciding — treated as declined */}
              <button
                onClick={handleDecline}
                aria-label="Close cookie banner"
                className="shrink-0 rounded-lg p-1 text-foreground/40 transition-colors hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 flex items-center gap-2">
              <button
                onClick={handleAccept}
                className="flex-1 rounded-xl bg-foreground py-2.5 text-xs font-semibold text-background transition-all hover:opacity-90"
              >
                Accept analytics
              </button>
              <button
                onClick={handleDecline}
                className="flex-1 rounded-xl border border-border py-2.5 text-xs font-semibold text-foreground/70 transition-all hover:border-foreground/30 hover:text-foreground"
              >
                Decline
              </button>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
