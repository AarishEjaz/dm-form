"use client";

import type { Option } from "../lib/form";
import { FieldShell } from "./Field";

type Props = {
  label: string;
  options: Option[];
  value: string;
  onChange: (v: string) => void;
  error?: string;
};

/** Pill-style single-select group (keyboard + screen-reader friendly). */
export function OptionGroup({ label, options, value, onChange, error }: Props) {
  return (
    <FieldShell label={label} error={error}>
      <div role="radiogroup" aria-label={label} className="flex flex-wrap gap-2.5">
        {options.map((opt) => {
          const selected = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(opt.value)}
              className={`pill ${selected ? "pill-selected" : ""}`}
            >
              <span aria-hidden>{opt.emoji}</span>
              <span>{opt.label}</span>
              {selected && (
                <span className="pill-check" aria-hidden>
                  ✓
                </span>
              )}
            </button>
          );
        })}
      </div>
    </FieldShell>
  );
}
