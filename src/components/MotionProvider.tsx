"use client";

import React, { createContext, useContext, useEffect, useMemo, useState } from "react";

type MotionCtx = {
  /** Usuário pediu menos movimento no SO. */
  prefersReduced: boolean;
  /** Usuário pausou animações pelo botão do HUD. */
  paused: boolean;
  togglePaused: () => void;
  /** True quando nenhuma animação ambiente deve rodar. */
  animationsOff: boolean;
};

const Ctx = createContext<MotionCtx>({
  prefersReduced: false,
  paused: false,
  togglePaused: () => {},
  animationsOff: false,
});

export function MotionProvider({ children }: { children: React.ReactNode }) {
  const [prefersReduced, setPrefersReduced] = useState(false);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPrefersReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const animationsOff = prefersReduced || paused;

  useEffect(() => {
    document.documentElement.classList.toggle("motion-paused", paused);
  }, [paused]);

  const value = useMemo(
    () => ({
      prefersReduced,
      paused,
      togglePaused: () => setPaused((p) => !p),
      animationsOff,
    }),
    [prefersReduced, paused, animationsOff]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export const useMotionPrefs = () => useContext(Ctx);
