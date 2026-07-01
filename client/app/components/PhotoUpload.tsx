"use client";

import { useRef, useState } from "react";
import { FieldShell } from "./Field";

type Props = {
  value: string | null;
  onChange: (dataUrl: string | null) => void;
  error?: string;
};

/** Circular avatar dropzone that reads an image file into a data URL. */
export function PhotoUpload({ value, onChange, error }: Props) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  function handleFile(file?: File | null) {
    if (!file) return;
    if (!file.type.startsWith("image/")) {
      setLocalError("That’s not an image — try a photo instead 📸");
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      setLocalError("Photo is a bit heavy — keep it under 8MB.");
      return;
    }
    setLocalError(null);
    const reader = new FileReader();
    reader.onload = () => onChange(reader.result as string);
    reader.readAsDataURL(file);
  }

  return (
    <FieldShell label="Your best photo" error={error ?? localError ?? undefined}>
      <div className="flex items-center gap-4">
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="group relative grid h-24 w-24 shrink-0 place-items-center overflow-hidden rounded-full border-2 border-dashed border-line bg-[#fff2f6] transition hover:border-primary-light"
          aria-label="Upload profile photo"
        >
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={value}
              alt="Your profile preview"
              className="h-full w-full object-cover"
            />
          ) : (
            <span className="text-3xl transition group-hover:scale-110">📸</span>
          )}
        </button>

        <div>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="btn-secondary text-sm"
          >
            {value ? "Change photo" : "Add a photo"}
          </button>
          <p className="mt-2 text-xs text-muted">
            A clear, smiley pic works best 💕
          </p>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={(e) => handleFile(e.target.files?.[0])}
        />
      </div>
    </FieldShell>
  );
}
