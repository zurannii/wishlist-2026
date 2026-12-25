"use client";

import { MotionProvider } from "@/components/MotionProvider";
import { Petals } from "@/components/Petals";
import { AmbientWorld } from "@/components/AmbientWorld";
import { JourneyProgress } from "@/components/JourneyProgress";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Hero } from "@/sections/Hero";
import { Grove } from "@/sections/Grove";
import { GiftForest } from "@/sections/GiftForest";
import { MemoryGarden } from "@/sections/MemoryGarden";
import { PixSection } from "@/sections/PixSection";
import { LastLantern } from "@/sections/LastLantern";

export default function Home() {
  return (
    <MotionProvider>
      <JourneyProgress />
      <Header />
      <Petals count={12} />
      <AmbientWorld />
      <main className="relative">
        <Hero />
        <Grove />
        <GiftForest />
        <MemoryGarden />
        <PixSection />
        <LastLantern />
      </main>
      <Footer />
    </MotionProvider>
  );
}
