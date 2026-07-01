"use client";

import { FieldShell } from "./Field";

type Props = {
  min: number;
  max: number;
  onChange: (next: { min: number; max: number }) => void;
  error?: string;
};

const FLOOR = 18;
const CEIL = 70;

/** Dual-thumb age range slider with a live pink fill between the thumbs. */
export function AgeRange({ min, max, onChange, error }: Props) {
  const pct = (v: number) => ((v - FLOOR) / (CEIL - FLOOR)) * 100;

  return (
    <FieldShell label="Preferred age range" error={error}>
      <div className="mb-3 flex items-center justify-between text-sm font-semibold text-primary">
        <span>{min} yrs</span>
        <span className="text-muted font-medium">to</span>
        <span>{max} yrs</span>
      </div>

      <div className="relative h-6">
        {/* track */}
        <div className="absolute top-1/2 h-2 w-full -translate-y-1/2 rounded-full bg-[#ffe1e9]" />
        {/* selected fill */}
        <div
          className="absolute top-1/2 h-2 -translate-y-1/2 rounded-full"
          style={{
            left: `${pct(min)}%`,
            right: `${100 - pct(max)}%`,
            background: "var(--grad-warm)",
          }}
        />
        <input
          type="range"
          min={FLOOR}
          max={CEIL}
          value={min}
          aria-label="Minimum age"
          onChange={(e) =>
            onChange({ min: Math.min(Number(e.target.value), max), max })
          }
          className="range-thumb"
        />
        <input
          type="range"
          min={FLOOR}
          max={CEIL}
          value={max}
          aria-label="Maximum age"
          onChange={(e) =>
            onChange({ min, max: Math.max(Number(e.target.value), min) })
          }
          className="range-thumb"
        />
      </div>

      <style>{`
        .range-thumb {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          margin: 0;
          background: transparent;
          pointer-events: none;
          -webkit-appearance: none;
          appearance: none;
        }
        .range-thumb::-webkit-slider-thumb {
          -webkit-appearance: none;
          pointer-events: auto;
          height: 24px;
          width: 24px;
          border-radius: 999px;
          background: #fff;
          border: 3px solid var(--primary);
          box-shadow: 0 4px 12px rgba(233, 78, 119, 0.35);
          cursor: pointer;
          transition: transform 0.15s ease;
        }
        .range-thumb::-webkit-slider-thumb:hover {
          transform: scale(1.12);
        }
        .range-thumb::-moz-range-thumb {
          pointer-events: auto;
          height: 24px;
          width: 24px;
          border-radius: 999px;
          background: #fff;
          border: 3px solid var(--primary);
          box-shadow: 0 4px 12px rgba(233, 78, 119, 0.35);
          cursor: pointer;
        }
      `}</style>
    </FieldShell>
  );
}
