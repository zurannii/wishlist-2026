/** Rótulo de seção: índice + traço + nome, no estilo HUD (fiel ao Figma). */
export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="eyebrow text-[9px] text-moss/60">{index}</span>
      <span className="h-px w-6 bg-moss/40" />
      <span className="eyebrow text-[9px] text-moss">{label}</span>
    </div>
  );
}
