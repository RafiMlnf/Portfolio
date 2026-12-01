"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import dynamic from "next/dynamic";

const Noise = dynamic(() => import("@/components/Noise"), {
  ssr: false,
});

const navItems = [
  { name: "About", href: "#profile" },
  { name: "Experience", href: "#experiences" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Contact", href: "#footer" },
];

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [isVisible, setIsVisible] = useState(true);

  // Matikan header ketika scroll masuk ke section experience (rect.top <= 80px)
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const exp = document.getElementById("experiences");
          if (exp) {
            const rect = exp.getBoundingClientRect();
            const shouldShow = rect.top > 80;
            setIsVisible(shouldShow);
            if (!shouldShow) {
              setIsOpen(false);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") as "dark" | "light" | null;
    if (savedTheme) {
      setTheme(savedTheme);
      document.documentElement.classList.toggle("dark", savedTheme === "dark");
      document.documentElement.classList.toggle("light", savedTheme === "light");
    } else {
      document.documentElement.classList.add("dark");
    }
  }, []);

  const applyTheme = (newTheme: "dark" | "light") => {
    setTheme(newTheme);
    localStorage.setItem("theme", newTheme);
    document.documentElement.classList.toggle("dark", newTheme === "dark");
    document.documentElement.classList.toggle("light", newTheme === "light");
  };

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    if (typeof document !== "undefined" && "startViewTransition" in document) {
      (document as unknown as { startViewTransition: (cb: () => void) => void }).startViewTransition(() => {
        applyTheme(nextTheme);
      });
    } else {
      applyTheme(nextTheme);
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.header
          id="header"
          initial={{ y: -30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -30, opacity: 0 }}
          transition={{ duration: 0.35, ease: "easeInOut" }}
          className="fixed top-0 left-0 right-0 z-50 pointer-events-none"
        >
          {/* Compact Optical Gradual Fading Blur Overlay */}
          <div className="absolute top-0 left-0 right-0 h-24 sm:h-28 pointer-events-none overflow-hidden">
            {/* Pure optical backdrop blur with tight compact falloff */}
            <div className="absolute inset-0 backdrop-blur-md [mask-image:linear-gradient(to_bottom,black_0%,black_40%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,black_40%,transparent_100%)]" />
            {/* Film grain noise overlay */}
            <div className="absolute inset-0 opacity-15 [mask-image:linear-gradient(to_bottom,black_0%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_0%,transparent_100%)]">
              <Noise
                patternSize={250}
                patternScaleX={1}
                patternScaleY={1}
                patternRefreshInterval={4}
                patternAlpha={15}
                paused={!isVisible}
              />
            </div>
          </div>

      <div className="relative z-10 w-full px-8 md:px-12 py-6 flex items-center justify-between pointer-events-auto">
        <nav className="hidden md:flex items-center gap-5 font-narrow">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="text-base text-neutral-400 hover:text-white dark:hover:text-white light:hover:text-black hover:scale-105 active:scale-95 transition-all duration-200 inline-block origin-center lowercase"
            >
              {item.name}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-4 ml-auto font-narrow">

          <button
            type="button"
            onClick={toggleTheme}
            className="p-2 rounded-full border border-neutral-800/80 dark:border-neutral-800/80 light:border-neutral-300 bg-black/20 dark:bg-black/20 light:bg-white/80 backdrop-blur-sm text-neutral-400 dark:text-neutral-400 light:text-neutral-700 hover:text-foreground hover:border-neutral-600 dark:hover:border-neutral-600 light:hover:border-neutral-400 transition-colors"
            aria-label="Toggle Theme"
          >
            {theme === "dark" ? (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
                />
              </svg>
            ) : (
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
                />
              </svg>
            )}
          </button>

          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-neutral-400 dark:text-neutral-400 light:text-neutral-700 hover:text-foreground p-2"
            aria-label="Toggle Menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 6h16M4 12h16m-7 6h7"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden relative z-10 font-narrow bg-black/95 dark:bg-black/95 light:bg-white/95 border-b border-neutral-800 dark:border-neutral-800 light:border-neutral-200 px-8 py-4 flex flex-col gap-4 pointer-events-auto">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className="text-base text-neutral-400 dark:text-neutral-400 light:text-neutral-700 hover:text-white dark:hover:text-white light:hover:text-black hover:translate-x-1 transition-all duration-200 text-left lowercase"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
        </motion.header>
      )}
    </AnimatePresence>
  );
}
