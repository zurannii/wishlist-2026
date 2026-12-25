import { Sparkles, Heart } from "lucide-react";
import { SITE } from "@/config/content";

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-background">
      <div className="mx-auto flex max-w-world flex-col items-center justify-between gap-3 px-10 py-7 text-muted-foreground sm:flex-row">
        <span className="flex items-center gap-2 text-[9px]">
          <Sparkles size={13} className="text-primary/70" />
          {SITE.footerBrand}
        </span>
        <span className="flex items-center gap-2 text-[9px]">
          {SITE.footerTagline}
          <Heart size={11} className="text-primary/70" />
        </span>
      </div>
    </footer>
  );
}
