type PresetChipProps = {
  label: string;
  description: string;
  onClick: () => void;
};

export function PresetChip({ label, description, onClick }: PresetChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-left transition hover:-translate-y-0.5 hover:border-cyan-400/40 hover:bg-white/10"
    >
      <span className="block text-sm font-semibold text-white">{label}</span>
      <span className="mt-1 block text-xs text-slate-400">{description}</span>
    </button>
  );
}
