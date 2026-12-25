"use client";

import { Sparkles } from "lucide-react";
import { SITE } from "@/config/content";

const NAV = [
  { id: "inicio", label: "Início" },
  { id: "bosque", label: "O bosque" },
  { id: "desejos", label: "Desejos" },
  { id: "recados", label: "Recados" },
];

export function Header() {
  const go = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="fixed inset-x-0 top-0 z-40 h-[64px] border-b border-[var(--border)] bg-[#07150ecc] backdrop-blur-md">
      <div className="mx-auto flex h-full max-w-[1400px] items-center justify-between px-6">
        <button
          onClick={() => go("inicio")}
          aria-label={SITE.brand}
          className="flex items-center gap-2 text-foreground transition-opacity hover:opacity-80"
        >
          <Sparkles size={15} className="text-primary" />
          <span className="hidden font-serif text-[15px] tracking-tight sm:inline">{SITE.brand}</span>
        </button>

        <nav className="flex items-center gap-4 sm:gap-6">
          {NAV.map((n) => (
            <button
              key={n.id}
              onClick={() => go(n.id)}
              className="label-mono text-[10px] text-muted-foreground transition-colors hover:text-primary"
            >
              {n.label}
            </button>
          ))}
        </nav>
      </div>
    </header>
  );
}
