"use client";

type InputFieldProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (value: number) => void;
  helperText: string;
  prefix?: string;
  suffix?: string;
};

export function InputField({
  label,
  value,
  min,
  max,
  step,
  onChange,
  helperText,
  prefix,
  suffix,
}: InputFieldProps) {
  return (
    <label className="space-y-3">
      <div className="flex items-center justify-between gap-3">
        <span className="text-sm font-medium text-white/90">{label}</span>
        <span className="text-xs text-slate-400">{helperText}</span>
      </div>

      <div className="relative">
        {prefix ? (
          <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-sm text-slate-400">
            {prefix}
          </span>
        ) : null}

        <input
          type="number"
          value={Number.isNaN(value) ? "" : value}
          min={min}
          max={max}
          step={step}
          onChange={(event) => onChange(Number(event.target.value))}
          className="h-14 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-base text-white outline-none transition focus:border-cyan-400/70 focus:bg-white/8"
          style={{
            paddingLeft: prefix ? "2.75rem" : "1rem",
            paddingRight: suffix ? "2.75rem" : "1rem",
          }}
        />

        {suffix ? (
          <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-sm text-slate-400">
            {suffix}
          </span>
        ) : null}
      </div>

      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={Number.isNaN(value) ? min : value}
        onChange={(event) => onChange(Number(event.target.value))}
        className="range-input h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10"
      />
    </label>
  );
}
