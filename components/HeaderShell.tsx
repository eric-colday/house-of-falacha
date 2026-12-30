"use client";

import { useEffect, useState } from "react";

/** En-tête posé sur le hero : transparent en haut de page, fond nuit dès qu'on défile. */
export function HeaderShell({ children }: { children: React.ReactNode }) {
  const [plein, setPlein] = useState(false);
  useEffect(() => {
    const onScroll = () => setPlein(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <header
      data-plein={plein}
      className={`group fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5 transition-[background-color,border-color] duration-[600ms] ease-[var(--ease)] ${
        plein ? "" : ""
      }`}
    >
      {children}
    </header>
  );
}
