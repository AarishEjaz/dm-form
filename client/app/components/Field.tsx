"use client";

import { useId } from "react";

type BaseProps = {
  label: string;
  error?: string;
  hint?: string;
  children?: React.ReactNode;
};

/** Label + control wrapper with a friendly error line. */
export function FieldShell({ label, error, hint, children }: BaseProps) {
  return (
    <div className={error ? "error-shake" : ""}>
      <label className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
      </label>
      {children}
      {error ? (
        <p className="mt-1.5 text-sm font-medium text-[#e5484d]">{error}</p>
      ) : hint ? (
        <p className="mt-1.5 text-xs text-muted">{hint}</p>
      ) : null}
    </div>
  );
}

type TextFieldProps = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
  hint?: string;
  type?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  maxLength?: number;
};

export function TextField({
  label,
  value,
  onChange,
  placeholder,
  error,
  hint,
  type = "text",
  inputMode,
  maxLength,
}: TextFieldProps) {
  const id = useId();
  return (
    <FieldShell label={label} error={error} hint={hint}>
      <input
        id={id}
        type={type}
        inputMode={inputMode}
        maxLength={maxLength}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={!!error}
        className={`field-input ${error ? "has-error" : ""}`}
      />
    </FieldShell>
  );
}

type TextAreaProps = {
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  error?: string;
  maxLength: number;
};

export function TextAreaField({
  label,
  value,
  onChange,
  placeholder,
  error,
  maxLength,
}: TextAreaProps) {
  const id = useId();
  const remaining = maxLength - value.length;
  return (
    <FieldShell label={label} error={error}>
      <div className="relative">
        <textarea
          id={id}
          rows={3}
          value={value}
          maxLength={maxLength}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={!!error}
          className={`field-input resize-none ${error ? "has-error" : ""}`}
        />
        <span
          className={`pointer-events-none absolute bottom-2.5 right-3 text-xs ${
            remaining <= 15 ? "text-[#e5484d]" : "text-muted"
          }`}
        >
          {value.length}/{maxLength}
        </span>
      </div>
    </FieldShell>
  );
}
