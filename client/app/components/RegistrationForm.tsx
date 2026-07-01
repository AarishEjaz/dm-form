"use client";

import { useState } from "react";
import {
  initialData,
  steps,
  validateStep,
  buildWhatsappUrl,
  SHORT_ANSWER_LIMIT,
  genderOptions,
  lookingForOptions,
  interestedInOptions,
  workoutOptions,
  workoutFreqOptions,
  weekendVibeOptions,
  loveLanguageOptions,
  idealDateOptions,
  type FormData,
  type StepErrors,
} from "../lib/form";
import { TextField, TextAreaField } from "./Field";
import { OptionGroup } from "./OptionGroup";
import { PhotoUpload } from "./PhotoUpload";
import { AgeRange } from "./AgeRange";
import { Progress } from "./Progress";
import { ProfilePreview } from "./ProfilePreview";

const LAST_STEP = steps.length - 1;

export function RegistrationForm() {
  const [step, setStep] = useState(0);
  const [data, setData] = useState<FormData>(initialData);
  const [errors, setErrors] = useState<StepErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function set<K extends keyof FormData>(key: K, value: FormData[K]) {
    setData((d) => ({ ...d, [key]: value }));
    setErrors((e) => (e[key] ? { ...e, [key]: undefined } : e));
  }

  function goNext() {
    const found = validateStep(step, data);
    if (Object.values(found).some(Boolean)) {
      setErrors(found);
      return;
    }
    setErrors({});
    setStep((s) => Math.min(s + 1, LAST_STEP));
  }

  function goBack() {
    setErrors({});
    setStep((s) => Math.max(s - 1, 0));
  }

  function handleSubmit() {
    // Open the user's WhatsApp with the whole profile pre-filled, addressed
    // to Aarish's number. They just tap "Send" and it arrives from their phone.
    const url = buildWhatsappUrl(data);
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    // (data holds the full profile if you later want to also POST it to an API.)
  }

  const meta = steps[step];

  return (
    <div className="w-full">
      {!submitted && <Progress current={step} total={steps.length} />}

      {/* Step heading */}
      {!submitted && (
        <div className="mb-6" key={`head-${step}`}>
          <h2 className="font-[var(--font-poppins)] text-2xl font-bold text-ink sm:text-[1.7rem]">
            {meta.title}
          </h2>
          <p className="mt-1 text-sm text-muted">{meta.subtitle}</p>
        </div>
      )}

      {/* Steps */}
      {!submitted && (
        <div key={`step-${step}`} className="step-enter space-y-5">
          {step === 0 && (
            <>
              <PhotoUpload
                value={data.photo}
                onChange={(v) => set("photo", v)}
                error={errors.photo}
              />
              <TextField
                label="What should we call you?"
                value={data.name}
                onChange={(v) => set("name", v)}
                placeholder="Your cute display name"
                error={errors.name}
              />
              <div className="grid gap-5 sm:grid-cols-2">
                <TextField
                  label="Your number"
                  value={data.phone}
                  onChange={(v) => set("phone", v)}
                  placeholder="+1 555 123 4567"
                  type="tel"
                  inputMode="tel"
                  error={errors.phone}
                />
                <TextField
                  label="How old are you?"
                  value={data.age}
                  onChange={(v) => set("age", v.replace(/\D/g, "").slice(0, 3))}
                  placeholder="18+"
                  inputMode="numeric"
                  error={errors.age}
                />
              </div>
              <TextField
                label="Where are you based?"
                value={data.city}
                onChange={(v) => set("city", v)}
                placeholder="Where are you from?"
                error={errors.city}
              />
              <OptionGroup
                label="You are…"
                options={genderOptions}
                value={data.gender}
                onChange={(v) => set("gender", v)}
                error={errors.gender}
              />
            </>
          )}

          {step === 1 && (
            <>
              <OptionGroup
                label="What are you looking for?"
                options={lookingForOptions}
                value={data.lookingFor}
                onChange={(v) => set("lookingFor", v)}
                error={errors.lookingFor}
              />
              <OptionGroup
                label="Interested in…"
                options={interestedInOptions}
                value={data.interestedIn}
                onChange={(v) => set("interestedIn", v)}
                error={errors.interestedIn}
              />
              <AgeRange
                min={data.ageMin}
                max={data.ageMax}
                onChange={({ min, max }) =>
                  setData((d) => ({ ...d, ageMin: min, ageMax: max }))
                }
                error={errors.ageMin || errors.ageMax}
              />
            </>
          )}

          {step === 2 && (
            <>
              <OptionGroup
                label="Do you workout?"
                options={workoutOptions}
                value={data.workout}
                onChange={(v) => set("workout", v)}
                error={errors.workout}
              />
              <OptionGroup
                label="How often do you workout?"
                options={workoutFreqOptions}
                value={data.workoutFreq}
                onChange={(v) => set("workoutFreq", v)}
                error={errors.workoutFreq}
              />
              <OptionGroup
                label="What’s your weekend vibe?"
                options={weekendVibeOptions}
                value={data.weekendVibe}
                onChange={(v) => set("weekendVibe", v)}
                error={errors.weekendVibe}
              />
              <OptionGroup
                label="What’s your love language?"
                options={loveLanguageOptions}
                value={data.loveLanguage}
                onChange={(v) => set("loveLanguage", v)}
                error={errors.loveLanguage}
              />
              <OptionGroup
                label="What’s your ideal first date?"
                options={idealDateOptions}
                value={data.idealDate}
                onChange={(v) => set("idealDate", v)}
                error={errors.idealDate}
              />
            </>
          )}

          {step === 3 && (
            <>
              <TextAreaField
                label="What do you bring to the table?"
                value={data.bringToTable}
                onChange={(v) => set("bringToTable", v)}
                placeholder="Besides the table itself… 😏"
                maxLength={SHORT_ANSWER_LIMIT}
                error={errors.bringToTable}
              />
              <TextAreaField
                label="What’s your biggest green flag?"
                value={data.greenFlag}
                onChange={(v) => set("greenFlag", v)}
                placeholder="What makes you a green flag?"
                maxLength={SHORT_ANSWER_LIMIT}
                error={errors.greenFlag}
              />
              <TextAreaField
                label="What’s your biggest red flag?"
                value={data.redFlag}
                onChange={(v) => set("redFlag", v)}
                placeholder="Be honest, we won’t judge (much) 🚩"
                maxLength={SHORT_ANSWER_LIMIT}
                error={errors.redFlag}
              />
              <TextAreaField
                label="One thing people should know before dating you?"
                value={data.oneThing}
                onChange={(v) => set("oneThing", v)}
                placeholder="The little heads-up that makes you, you"
                maxLength={SHORT_ANSWER_LIMIT}
                error={errors.oneThing}
              />
            </>
          )}

          {step === LAST_STEP && <ProfilePreview data={data} />}
        </div>
      )}

      {/* Success state */}
      {submitted && (
        <div className="step-enter py-8 text-center">
          <div className="pulse-heart mx-auto mb-4 grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-[#ff758f] to-[#c77dff] text-4xl shadow-[0_16px_40px_rgba(233,78,119,0.35)]">
            💘
          </div>
          <h2 className="font-[var(--font-poppins)] text-2xl font-bold text-ink">
            Almost there, {data.name.split(" ")[0] || "gorgeous"}! 💘
          </h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-muted">
            WhatsApp just opened with your charm card ready to go — hit{" "}
            <span className="font-semibold text-ink">Send</span> and it lands
            straight in Aarish’s chat. 💌
          </p>
          <a
            href={buildWhatsappUrl(data)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mt-6 inline-block"
          >
            Open WhatsApp again
          </a>
          <p className="mx-auto mt-3 max-w-xs text-xs text-muted">
            Didn’t open? Tap the button above. Don’t forget to attach your photo
            in the chat 📸
          </p>
        </div>
      )}

      {/* Nav buttons */}
      {!submitted && (
        <div className="mt-8 flex items-center gap-3">
          {step > 0 && (
            <button type="button" onClick={goBack} className="btn-secondary">
              Back
            </button>
          )}
          {step < LAST_STEP ? (
            <button
              type="button"
              onClick={goNext}
              className="btn-primary ml-auto"
            >
              {step === 0
                ? "Continue"
                : step === 1
                  ? "Next, show my vibe"
                  : step === 2
                    ? "Almost there"
                    : "Reveal my charm card"}
            </button>
          ) : (
            <button
              type="button"
              onClick={handleSubmit}
              className="btn-primary ml-auto"
            >
              Shoot my shot 💘
            </button>
          )}
        </div>
      )}
    </div>
  );
}
