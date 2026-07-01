"use client";

type Props = {
  current: number; // 0-indexed
  total: number;
};

const vibes = [
  "Let’s get you started 💫",
  "Your profile is getting cuter…",
  "Personality unlocked 🎉",
  "Almost irresistible…",
  "Your charm card is ready ✨",
];

export function Progress({ current, total }: Props) {
  const pct = Math.round(((current + 1) / total) * 100);

  return (
    <div className="mb-6">
      <div className="mb-2 flex items-center justify-between text-sm">
        <span className="font-semibold text-ink">
          Step {current + 1} of {total}
        </span>
        <span className="font-medium text-primary">{pct}% charm unlocked</span>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-label="Signup progress"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <div className="progress-fill" style={{ width: `${pct}%` }} />
      </div>

      {/* Step dots */}
      <div className="mt-3 flex justify-between px-0.5">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            aria-hidden
            className={`text-xs transition ${
              i <= current ? "opacity-100" : "opacity-30"
            }`}
          >
            {i < current ? "💗" : i === current ? "💖" : "🤍"}
          </span>
        ))}
      </div>

      <p className="mt-2 text-center text-xs text-muted">{vibes[current]}</p>
    </div>
  );
}
