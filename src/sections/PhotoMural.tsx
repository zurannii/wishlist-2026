"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X } from "lucide-react";
import { GALLERY, GALLERY_FOCUS, MURAL_DESKTOP, MURAL_MOBILE, MURAL_WIDE } from "@/config/media";
import { useMediaQuery } from "@/hooks/useMediaQuery";
import { useMotionPrefs } from "@/components/MotionProvider";

/**
 * Mural "Momentos da Rob": fotos presas em fios dourados (medidas do Figma).
 * Conforme a página rola, os fios descem e as fotos caem até o lugar, uma a
 * uma, de forma suave, acompanhando o scroll (GSAP ScrollTrigger com scrub).
 */
export function PhotoMural() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const { animationsOff } = useMotionPrefs();
  const isMobile = useMediaQuery("(max-width: 767px)");
  const isWide = useMediaQuery("(min-width: 1600px)");
  const layout = isMobile ? MURAL_MOBILE : isWide ? MURAL_WIDE : MURAL_DESKTOP;
  const layoutKey = isMobile ? "mobile" : isWide ? "wide" : "desktop";
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage || animationsOff) return;
    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const threads = gsap.utils.toArray<HTMLElement>("[data-thread]");
      const photos = gsap.utils.toArray<HTMLElement>("[data-photo]");

      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: stage,
          start: "top 92%",
          end: "bottom 55%",
          scrub: 1.6,
        },
      });

      // os fios descem primeiro
      tl.fromTo(
        threads,
        { scaleY: 0 },
        { scaleY: 1, duration: 1, stagger: 0.06, transformOrigin: "50% 0%" },
        0
      );

      // cada foto cai quando o scroll chega na altura dela
      photos.forEach((el) => {
        const at = Number(el.dataset.at ?? 0); // 0..1 conforme a altura no palco
        const rotate = Number(el.dataset.rotate ?? 0);
        tl.fromTo(
          el,
          { yPercent: -45, rotation: rotate * -0.6, opacity: 0 },
          { yPercent: 0, rotation: rotate, opacity: 1, duration: 0.5, ease: "power2.out" },
          0.02 + at * 0.5
        );
      });
    }, stage);

    return () => ctx.revert();
  }, [animationsOff, layoutKey]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const pctX = (v: number) => `${(v / layout.width) * 100}%`;
  const pctY = (v: number) => `${(v / layout.height) * 100}%`;

  return (
    <>
      <div
        ref={stageRef}
        key={layoutKey}
        className="relative mx-auto w-full"
        style={{ maxWidth: layout.width, aspectRatio: `${layout.width} / ${layout.height}` }}
      >
        {/* Fios dourados + ponto de luz na ponta */}
        {layout.threads.map((t) => (
          <div
            key={t.x}
            data-thread
            className="absolute top-0 w-[2px] -translate-x-1/2 bg-thread/60"
            style={{ left: pctX(t.x), height: pctY(t.length) }}
          >
            <span className="absolute -bottom-[3px] left-1/2 h-[5px] w-[5px] -translate-x-1/2 rounded-[3px] bg-[#f4c8d6] shadow-[0_0_10px_2px_rgba(244,200,214,0.55)]" />
          </div>
        ))}

        {/* Fotos */}
        {layout.photos.map((p, i) => {
          const src = GALLERY[i % GALLERY.length];
          return (
            <div
              key={src}
              className="absolute"
              style={{
                left: pctX(p.cx),
                top: pctY(p.cy),
                width: pctX(p.w),
                transform: "translate(-50%, -50%)",
                zIndex: 2 + (i % 3),
              }}
            >
              <div
                data-photo
                data-rotate={p.rotate}
                data-at={Math.min(1, Math.max(0, p.cy / layout.height))}
                style={{ transform: `rotate(${p.rotate}deg)` }}
                className="will-change-transform"
              >
                <button
                  onClick={() => setOpen(src)}
                  aria-label={`Abrir foto ${i + 1} do mural`}
                  className="group relative block w-full rounded-[2px] bg-paper p-[3.2%] shadow-photo transition-transform duration-300 hover:z-10 hover:scale-[1.06] focus-visible:scale-[1.06] focus-visible:outline focus-visible:outline-2 focus-visible:outline-primary"
                >
                  {/* presilha */}
                  <span className="absolute -top-[10px] left-1/2 h-5 w-[6px] -translate-x-1/2 rounded-[2px] bg-clip" />
                  <span
                    className="block w-full overflow-hidden rounded-[1px]"
                    style={{ aspectRatio: `${p.w - 12} / ${p.h - 12}` }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={src}
                      alt={`Momento da Rob ${i + 1}`}
                      loading="lazy"
                      className="h-full w-full object-cover"
                      style={{ objectPosition: GALLERY_FOCUS[i + 1] ?? "50% 50%" }}
                    />
                  </span>
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Foto ampliada */}
      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center p-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <div className="absolute inset-0 bg-[#010803]/85 backdrop-blur-sm" onClick={() => setOpen(null)} />
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Foto ampliada"
              className="relative z-10 rounded-[3px] bg-paper p-2.5 shadow-[0_30px_60px_-20px_#000]"
              initial={{ scale: 0.8, rotate: -4, opacity: 0 }}
              animate={{ scale: 1, rotate: 0, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ type: "spring", damping: 20, stiffness: 260 }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={open}
                alt="Momento da Rob"
                className="max-h-[78svh] max-w-[86vw] rounded-[1px] object-contain"
              />
              <button
                onClick={() => setOpen(null)}
                aria-label="Fechar"
                className="absolute -right-3 -top-3 rounded-full bg-background p-2 text-muted-foreground shadow-lg transition-colors hover:text-primary"
              >
                <X size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
