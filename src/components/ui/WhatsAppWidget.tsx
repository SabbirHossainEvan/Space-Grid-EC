"use client";

import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { X } from "lucide-react";
import { useTranslations } from "next-intl";
import { useEffect, useState } from "react";

const WHATSAPP_NUMBER = "8801829920710"; // +880 1829-920710
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
  "Hi SPACEGRID, I'd like to chat about a project.",
)}`;

/** Official WhatsApp glyph (24×24 viewBox). */
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.608.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
    </svg>
  );
}

/**
 * Floating WhatsApp chat widget.
 * - Green circular FAB fixed to the bottom-right of every page.
 * - A greeting bubble auto-appears above it after 4 seconds (or on hover),
 *   with a waving-hand greeting, a help message, and a close button.
 * - Clicking the green FAB or the "Chat" button opens WhatsApp.
 * - Respects prefers-reduced-motion (no animation, bubble still shows on click).
 */
export function WhatsAppWidget() {
  const t = useTranslations("WhatsApp");
  const reduce = useReducedMotion();
  const [open, setOpen] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  // Auto-show the bubble after 4 seconds (once), unless dismissed.
  useEffect(() => {
    if (dismissed) return;
    const timer = setTimeout(() => setOpen(true), 4000);
    return () => clearTimeout(timer);
  }, [dismissed]);

  function closeBubble() {
    setOpen(false);
    setDismissed(true);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-2 sm:bottom-6 sm:right-6">
      {/* Greeting bubble */}
      <AnimatePresence>
        {open && !reduce && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-72 max-w-[calc(100vw-2.5rem)] rounded-2xl bg-white p-4 shadow-xl ring-1 ring-black/5"
          >
            {/* Close button */}
            <button
              type="button"
              onClick={closeBubble}
              aria-label={t("close")}
              className="absolute right-2 top-2 flex h-7 w-7 items-center justify-center rounded-full text-gray-400 transition-colors hover:bg-gray-100 hover:text-gray-600"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            {/* Greeting */}
            <p className="text-[0.95rem] font-bold text-[var(--color-brand-navy)]">
              <span className="mr-1" aria-hidden="true">👋</span>
              {t("greeting")}
            </p>
            <p className="mt-1 text-[0.85rem] leading-relaxed text-gray-600">
              {t("message")}
            </p>

            {/* CTA button */}
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2.5 text-[0.88rem] font-semibold text-white transition-colors hover:bg-[#1da851]"
            >
              <WhatsAppIcon className="h-4 w-4" />
              {t("cta")}
            </a>

            {/* Triangle pointer pointing down to the FAB */}
            <div
              className="absolute -bottom-2 right-7 h-4 w-4 rotate-45 bg-white ring-1 ring-black/5"
              aria-hidden="true"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Green WhatsApp FAB */}
      <motion.a
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={t("ariaLabel")}
        onMouseEnter={() => !dismissed && setOpen(true)}
        whileHover={reduce ? undefined : { scale: 1.08 }}
        whileTap={reduce ? undefined : { scale: 0.94 }}
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-lg shadow-[#25D366]/30 transition-shadow hover:shadow-xl hover:shadow-[#25D366]/40"
      >
        {/* Subtle pulsing ring to draw attention */}
        {!reduce && (
          <span
            className="absolute inset-0 rounded-full bg-[#25D366] opacity-60"
            style={{ animation: "ping-slow 2.5s cubic-bezier(0,0,0.2,1) infinite" }}
            aria-hidden="true"
          />
        )}
        <WhatsAppIcon className="relative h-7 w-7" />
      </motion.a>
    </div>
  );
}
