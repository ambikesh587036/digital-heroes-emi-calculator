type ResultCardProps = {
  label: string;
  value: string;
  accent?: boolean;
};

export function ResultCard({ label, value, accent = false }: ResultCardProps) {
  return (
    <div
      className={`min-h-[7.5rem] overflow-hidden rounded-3xl border p-5 shadow-[0_18px_48px_rgba(15,23,42,0.28)] ${
        accent
          ? "border-cyan-400/40 bg-cyan-400/10"
          : "border-white/10 bg-white/5"
      }`}
    >
      <p className="text-sm text-slate-300">{label}</p>
      <p className="mt-2 min-h-[2.75rem] break-words text-xl font-semibold tracking-tight text-white tabular-nums sm:text-2xl md:text-3xl">
        {value}
      </p>
    </div>
  );
}
