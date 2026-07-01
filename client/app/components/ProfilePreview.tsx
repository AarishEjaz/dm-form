"use client";

import type { FormData } from "../lib/form";
import {
  idealDateOptions,
  loveLanguageOptions,
  weekendVibeOptions,
  workoutFreqOptions,
  lookingForOptions,
} from "../lib/form";

const emojiFor = (opts: { value: string; emoji: string }[], v: string) =>
  opts.find((o) => o.value === v)?.emoji ?? "";

function Chip({ emoji, label }: { emoji: string; label: string }) {
  return (
    <span className="chip">
      <span aria-hidden>{emoji}</span>
      {label}
    </span>
  );
}

function Answer({ q, a }: { q: string; a: string }) {
  return (
    <div className="rounded-2xl border border-line bg-white/70 p-3">
      <p className="text-xs font-semibold text-primary">{q}</p>
      <p className="mt-1 text-sm text-ink">{a}</p>
    </div>
  );
}

export function ProfilePreview({ data }: { data: FormData }) {
  return (
    <div className="step-enter overflow-hidden rounded-[28px] border border-line bg-white shadow-[0_24px_80px_rgba(233,78,119,0.16)]">
      {/* Photo header */}
      <div className="relative h-64 w-full bg-gradient-to-br from-[#ff8fab] to-[#c77dff]">
        {data.photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={data.photo}
            alt={`${data.name}’s profile`}
            className="h-full w-full object-cover"
          />
        )}
        <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/70 to-transparent" />
        <div className="absolute bottom-4 left-5 right-5 text-white">
          <h3 className="font-[var(--font-poppins)] text-2xl font-bold drop-shadow">
            {data.name || "Your name"}
            {data.age ? `, ${data.age}` : ""}
          </h3>
          <p className="text-sm opacity-90">
            📍 {data.city || "Somewhere lovely"}
          </p>
        </div>
        <span className="pulse-heart absolute right-4 top-4 text-2xl drop-shadow">
          💖
        </span>
      </div>

      {/* Body */}
      <div className="space-y-5 p-5">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">
            Looking for
          </p>
          <div className="flex flex-wrap gap-2">
            <Chip
              emoji={emojiFor(lookingForOptions, data.lookingFor)}
              label={data.lookingFor || "—"}
            />
            <Chip emoji="🎯" label={`Into ${data.interestedIn || "—"}`} />
            <Chip emoji="🎂" label={`${data.ageMin}–${data.ageMax} yrs`} />
          </div>
        </div>

        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-muted">
            The vibe
          </p>
          <div className="flex flex-wrap gap-2">
            <Chip emoji="💪" label={data.workout} />
            <Chip
              emoji={emojiFor(workoutFreqOptions, data.workoutFreq)}
              label={data.workoutFreq}
            />
            <Chip
              emoji={emojiFor(weekendVibeOptions, data.weekendVibe)}
              label={data.weekendVibe}
            />
            <Chip
              emoji={emojiFor(loveLanguageOptions, data.loveLanguage)}
              label={data.loveLanguage}
            />
            <Chip
              emoji={emojiFor(idealDateOptions, data.idealDate)}
              label={`${data.idealDate} date`}
            />
          </div>
        </div>

        <div className="grid gap-3 sm:grid-cols-2">
          <Answer q="I bring to the table" a={data.bringToTable} />
          <Answer q="My biggest green flag 💚" a={data.greenFlag} />
          <Answer q="My biggest red flag 🚩" a={data.redFlag} />
          <Answer q="Before you date me…" a={data.oneThing} />
        </div>
      </div>
    </div>
  );
}
