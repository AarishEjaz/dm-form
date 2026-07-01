import { RegistrationForm } from "./components/RegistrationForm";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center px-4 py-8 sm:px-6 sm:py-12">
      {/* Dreamy background blobs — fixed layer, never affects scroll */}
      <div className="page-bg" aria-hidden>
        <div className="blob blob-1" />
        <div className="blob blob-2" />
        <div className="blob blob-3" />
      </div>

      <div className="grid w-full max-w-5xl items-center gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        {/* Left — romantic headline (desktop) */}
        <section className="hidden px-4 lg:block">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/60 px-4 py-1.5 text-sm font-semibold text-primary shadow-sm backdrop-blur">
            <span
              aria-hidden
              className="grid h-5 w-5 place-items-center rounded-full bg-gradient-to-br from-[#ff758f] to-[#c77dff] text-[10px] font-bold text-white"
            >
              A
            </span>
            Aarish &amp; You
          </span>
          <h1 className="mt-5 font-[var(--font-poppins)] text-5xl font-extrabold leading-[1.1] text-ink">
            So… you want
            <br />
            to date{" "}
            <span className="bg-gradient-to-r from-[#ff5c8a] to-[#9d4edd] bg-clip-text text-transparent">
              Aarish
            </span>
            ? 💘
          </h1>
          <p className="mt-4 max-w-sm text-lg leading-relaxed text-muted">
            Skip the small talk. Answer a few playful questions, build your
            charm card, and let’s find out if we actually vibe. ✨
          </p>

          <div className="mt-8 flex items-center gap-3 text-sm text-muted">
            <div className="flex -space-x-2">
              <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-[#ffd6e0] text-lg">
                🥰
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-[#e7d6ff] text-lg">
                😍
              </span>
              <span className="grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-[#ffe6cc] text-lg">
                💫
              </span>
            </div>
            <span>Takes about 2 minutes to shoot your shot</span>
          </div>
        </section>

        {/* Right — form card */}
        <section className="form-card w-full p-6 sm:p-8">
          {/* Mobile mini-brand */}
          <div className="mb-5 flex items-center gap-2 lg:hidden">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#fff0f4] px-3 py-1 text-sm font-bold text-primary">
              <span
                aria-hidden
                className="grid h-4 w-4 place-items-center rounded-full bg-gradient-to-br from-[#ff758f] to-[#c77dff] text-[9px] font-bold text-white"
              >
                A
              </span>
              Aarish &amp; You
            </span>
          </div>
          <RegistrationForm />
        </section>
      </div>
    </main>
  );
}
