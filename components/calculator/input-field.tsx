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
  textInput?: boolean;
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
  textInput = false,
}: InputFieldProps) {
  const handleTextChange = (rawValue: string) => {
    if (rawValue === "") {
      onChange(0);
      return;
    }

    const numericValue = Number(rawValue);

    if (!Number.isNaN(numericValue)) {
      onChange(numericValue);
    }
  };

  const displayValue = textInput
    ? value === 0
      ? ""
      : value.toString()
    : Number.isNaN(value)
      ? ""
      : value;

  return (
    <label className="block space-y-3">
      <div className="flex min-h-5 items-center justify-between gap-3">
        <span className="text-sm font-medium text-white/90">{label}</span>
        <span className="shrink-0 text-xs text-slate-400">{helperText}</span>
      </div>

      <div className="relative h-14">
        {prefix ? (
          <span className="pointer-events-none absolute inset-y-0 left-4 flex w-8 items-center text-sm text-slate-400">
            {prefix}
          </span>
        ) : null}

        <input
          type={textInput ? "text" : "number"}
          inputMode={textInput ? "decimal" : undefined}
          placeholder={textInput ? "0" : undefined}
          value={displayValue}
          min={textInput ? undefined : min}
          max={textInput ? undefined : max}
          step={textInput ? undefined : step}
          onChange={(event) =>
            textInput
              ? handleTextChange(event.target.value)
              : onChange(Number(event.target.value))
          }
          className="h-14 w-full rounded-2xl border border-white/10 bg-white/5 px-4 text-base text-white tabular-nums outline-none transition-colors duration-200 ease-in-out focus:border-cyan-400/70 focus:bg-white/8"
          style={{
            paddingLeft: prefix ? "2.75rem" : "1rem",
            paddingRight: suffix ? "2.75rem" : "1rem",
          }}
        />

        {suffix ? (
          <span className="pointer-events-none absolute inset-y-0 right-4 flex w-8 items-center justify-end text-sm text-slate-400">
            {suffix}
          </span>
        ) : null}
      </div>

      <div className="h-2">
        <input
          type="range"
          min={min}
          max={max}
          step={step}
          value={Number.isNaN(value) ? min : value}
          onChange={(event) => onChange(Number(event.target.value))}
          className="range-input h-2 w-full cursor-pointer appearance-none rounded-full bg-white/10 transition-all duration-200 ease-in-out"
        />
      </div>
    </label>
  );
}
