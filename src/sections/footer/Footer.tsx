"use client";

import { useState } from "react";
import Link from "next/link";

interface ContactLink {
  num: string;
  label: string;
  value: string;
  href: string;
  isExternal?: boolean;
  canCopy?: boolean;
  icon: (props: { className?: string }) => React.JSX.Element;
}

const contactLinks: ContactLink[] = [
  {
    num: "01",
    label: "linkedin",
    value: "rafi maulana firdaus",
    href: "https://linkedin.com/in/rafimlnf",
    isExternal: true,
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="2" y="2" width="20" height="20" rx="4" ry="4" />
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect x="2" y="9" width="4" height="12" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    num: "02",
    label: "github",
    value: "rafimlnf",
    href: "https://github.com/rafimlnf",
    isExternal: true,
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22" />
      </svg>
    ),
  },
  {
    num: "03",
    label: "instagram",
    value: "@rafimlnf",
    href: "https://instagram.com/rafimlnf",
    isExternal: true,
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    num: "04",
    label: "gmail",
    value: "rafimaulanaf03@gmail.com",
    href: "mailto:rafimaulanaf03@gmail.com",
    canCopy: true,
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
        <polyline points="22,6 12,13 2,6" />
      </svg>
    ),
  },
  {
    num: "05",
    label: "discord",
    value: "xenithgg",
    href: "#",
    canCopy: true,
    icon: ({ className }) => (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className}>
        <path d="M18 6h0a14.5 14.5 0 0 0-4-1.2 11.5 11.5 0 0 0-.5 1.2 13.5 13.5 0 0 0-4 0 11.5 11.5 0 0 0-.5-1.2A14.5 14.5 0 0 0 5 6 15 15 0 0 0 2 17a15 15 0 0 0 5 2.5 11.5 11.5 0 0 0 1-1.6 9.5 9.5 0 0 1-1.6-.8l.4-.3a12.5 12.5 0 0 0 10.4 0l.4.3a9.5 9.5 0 0 1-1.6.8 11.5 11.5 0 0 0 1 1.6A15 15 0 0 0 21 17 15 15 0 0 0 18 6z" />
        <circle cx="8.5" cy="12" r="1.5" fill="currentColor" stroke="none" />
        <circle cx="15.5" cy="12" r="1.5" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
];

export default function Footer() {
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  const handleCopy = (key: string, value: string) => {
    navigator.clipboard.writeText(value);
    setCopiedKey(key);
    setTimeout(() => {
      setCopiedKey((prev) => (prev === key ? null : prev));
    }, 2000);
  };

  return (
    <footer
      id="footer"
      className="relative w-full font-narrow lowercase overflow-hidden border-t border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-200 bg-neutral-950 dark:bg-neutral-950 light:bg-neutral-50 transition-colors duration-300"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-16 lg:px-20 pt-16 sm:pt-20 md:pt-24 pb-14">
        {/* ── BIG TITLE: let's connect. ─────────────────────────── */}
        <div className="mb-14 sm:mb-20">
          <h2 className="font-narrow font-normal italic tracking-tight leading-[0.92] select-none text-6xl sm:text-7xl md:text-8xl lg:text-9xl lowercase">
            {/* Baris 1: let's */}
            <span className="block text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
              let&apos;s
            </span>
            {/* Baris 2: connect. (Gradasi warna Prism) */}
            <span className="block prism-gradient-text mt-1 sm:mt-2">
              connect.
            </span>
          </h2>
        </div>

        {/* ── SECTION HEADER LABEL ─────────────────────────────────── */}
        <div className="mb-4">
          <span className="font-narrow text-xs sm:text-sm tracking-[0.2em] lowercase text-neutral-400 dark:text-neutral-500 light:text-neutral-600">
            reach out
          </span>
        </div>

        {/* ── MINIMALIST CONTACT LIST ──────────────────────────────── */}
        <div className="border-t border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-300 divide-y divide-neutral-800/80 dark:divide-neutral-800/80 light:divide-neutral-300">
          {contactLinks.map((item) => {
            const Icon = item.icon;

            const content = (
              <div className="group flex items-center justify-between py-4 sm:py-5 px-1 sm:px-2 transition-colors duration-200 hover:bg-neutral-900/40 dark:hover:bg-neutral-900/40 light:hover:bg-neutral-200/40 cursor-pointer">
                {/* Kiri: Nomor + Icon + Label */}
                <div className="flex items-center gap-3 sm:gap-5 min-w-0">
                  <span className="font-narrow text-xs sm:text-sm text-neutral-500 dark:text-neutral-500 light:text-neutral-400 w-5 sm:w-6 shrink-0">
                    {item.num}
                  </span>

                  <span className="text-neutral-300 dark:text-neutral-300 light:text-neutral-700 group-hover:text-white dark:group-hover:text-white light:group-hover:text-black transition-colors shrink-0">
                    <Icon className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
                  </span>

                  <span className="font-narrow font-medium text-sm sm:text-base text-neutral-100 dark:text-neutral-100 light:text-neutral-900 tracking-wide lowercase">
                    {item.label}
                  </span>
                </div>

                {/* Kanan: Value (username / email) + Feedback Status */}
                <div className="flex items-center gap-2 pl-4 shrink-0">
                  <span className="font-narrow text-sm sm:text-base text-neutral-400 dark:text-neutral-400 light:text-neutral-600 group-hover:text-neutral-200 dark:group-hover:text-neutral-200 light:group-hover:text-neutral-900 transition-colors lowercase">
                    {copiedKey === item.label ? (
                      <span className="text-emerald-400 font-medium">copied! ✓</span>
                    ) : (
                      item.value
                    )}
                  </span>
                  {item.isExternal && (
                    <span className="text-neutral-600 dark:text-neutral-600 light:text-neutral-400 text-xs transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      ↗
                    </span>
                  )}
                </div>
              </div>
            );

            if (item.canCopy) {
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => handleCopy(item.label, item.value)}
                  className="w-full text-left"
                  title={`click to copy ${item.label}`}
                >
                  {content}
                </button>
              );
            }

            return (
              <Link
                key={item.label}
                href={item.href}
                target={item.isExternal ? "_blank" : undefined}
                rel={item.isExternal ? "noopener noreferrer" : undefined}
                className="block w-full"
              >
                {content}
              </Link>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
