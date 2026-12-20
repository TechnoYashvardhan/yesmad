"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Check, Copy, Sparkles } from "lucide-react";
import { Magnetic, ScrambleText, SplitText } from "@/components/motion-plus";
import { IndiaCircuit } from "@/data/circuits";
import { soundEngine } from "@/lib/sound";

interface FoundingWaitlistProps {
  circuits: IndiaCircuit[];
  activeCircuit: IndiaCircuit;
  onSelectCircuit: (circuit: IndiaCircuit) => void;
}

interface IssuedPass {
  serial: string;
  guestName: string;
  email: string;
  circuit: IndiaCircuit;
}

function generateDeterministicSerial(email: string, code: string): string {
  let hash = 0;
  for (let i = 0; i < email.length; i++) {
    hash = (hash * 31 + email.charCodeAt(i)) % 9000;
  }
  const num = String(1000 + hash).padStart(4, "0");
  return `YM-${code}-${num}`;
}

export function FoundingWaitlist({
  circuits,
  activeCircuit,
  onSelectCircuit,
}: FoundingWaitlistProps) {
  const [guestName, setGuestName] = useState("");
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [issuedPass, setIssuedPass] = useState<IssuedPass | null>(null);
  const [copied, setCopied] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = guestName.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      soundEngine.playError();
      setError("Please enter your full name for your boarding pass.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      soundEngine.playError();
      setError("Please enter a valid email address.");
      return;
    }

    setError(null);
    soundEngine.playPassIssued();
    setIssuedPass({
      serial: generateDeterministicSerial(trimmedEmail, activeCircuit.code),
      guestName: trimmedName.toUpperCase(),
      email: trimmedEmail,
      circuit: activeCircuit,
    });
  };

  const copySerial = () => {
    if (!issuedPass) return;
    navigator.clipboard?.writeText(issuedPass.serial).catch(() => {});
    setCopied(true);
    soundEngine.playCopy();
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section
      id="waitlist"
      className="relative overflow-hidden bg-[#fe0000] py-16 text-white md:py-24"
    >
      {/* Subtle architectural concentric circles */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 h-[520px] w-[520px] rounded-full border border-white/15"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-52 -left-32 h-[460px] w-[460px] rounded-full border border-white/15"
      />

      <div className="relative mx-auto max-w-[1440px] px-5 md:px-10">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Left Invitation Copy */}
          <div className="lg:col-span-6">
            <span className="inline-flex items-center gap-2 border-b border-white/35 pb-2 font-mono text-[10px] uppercase tracking-[0.24em]">
              <Sparkles className="h-3.5 w-3.5" />
              <span>PRIVATE PRE-RELEASE · SPRING 2027</span>
            </span>

            <h2 className="mt-6 font-sans text-[clamp(2.3rem,4.6vw,4rem)] font-bold leading-[1.15] tracking-[-0.02em]">
              <SplitText text="Claim Your" />
              <span className="block font-serif text-[clamp(2.7rem,5.5vw,5rem)] font-medium italic leading-[1.12]">
                <SplitText text="Inaugural Passage." delay={0.12} />
              </span>
            </h2>

            <p className="mt-6 max-w-lg text-base leading-relaxed text-white/85">
              Edition 01 opens exclusively to 440 founding travelers across
              Udaipur, Leh-Ladakh, Alleppey, and Jaipur. Reserve your numbered
              pass stub today to receive private release access before public
              launch.
            </p>

            {/* Quick Circuit Pills */}
            <div className="mt-8">
              <span className="block font-mono text-[10px] uppercase tracking-[0.22em] text-white/75">
                SELECT PREFERRED LAUNCH CIRCUIT
              </span>
              <div
                role="group"
                aria-label="Select preferred launch circuit"
                className="mt-3 grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap"
              >
                {circuits.map((c) => {
                  const selected = c.id === activeCircuit.id;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      aria-pressed={selected}
                      onMouseEnter={() => soundEngine.playHoverTick()}
                      onClick={() => {
                        soundEngine.playCircuitSwitch(c.id);
                        onSelectCircuit(c);
                        if (issuedPass) {
                          setIssuedPass({
                            ...issuedPass,
                            circuit: c,
                            serial: generateDeterministicSerial(
                              issuedPass.email,
                              c.code
                            ),
                          });
                        }
                      }}
                      className={`inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-[0.16em] transition-all sm:justify-start ${
                        selected
                          ? "border-white bg-white font-semibold text-[#fe0000] shadow-lg"
                          : "border-white/35 bg-transparent text-white hover:border-white hover:bg-white/10"
                      }`}
                    >
                      <span
                        className="h-2 w-2 rounded-full border border-white/60"
                        style={{ backgroundColor: c.accent.base }}
                      />
                      <span>
                        {c.name} · {c.code}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Form OR Instant Personalized Boarding Pass */}
          <div className="lg:col-span-6">
            <AnimatePresence mode="wait">
              {!issuedPass ? (
                <motion.form
                  key="waitlist-form"
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                  onSubmit={handleSubmit}
                  className="rounded-3xl bg-white p-7 text-[#110c0c] shadow-[0_32px_90px_rgba(0,0,0,0.22)] md:p-10"
                >
                  <div className="flex items-center justify-between border-b border-black/10 pb-4 font-mono text-[10px] uppercase tracking-[0.22em] text-[#6b6363]">
                    <span>PASS APPLICATION</span>
                    <span
                      className="rounded-full px-3 py-1 font-semibold"
                      style={{
                        backgroundColor: activeCircuit.accent.pill,
                        color: activeCircuit.accent.deep,
                      }}
                    >
                      {activeCircuit.name.toUpperCase()} · {activeCircuit.code}
                    </span>
                  </div>

                  <div className="mt-6 space-y-5">
                    <div>
                      <label
                        htmlFor="guest-name"
                        className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#6b6363]"
                      >
                        TRAVELLER FULL NAME
                      </label>
                      <input
                        id="guest-name"
                        type="text"
                        autoComplete="name"
                        aria-invalid={Boolean(error)}
                        value={guestName}
                        onFocus={() => soundEngine.playKeyTap()}
                        onChange={(e) => {
                          soundEngine.playKeyTap();
                          setGuestName(e.target.value);
                        }}
                        placeholder="e.g. Aarav Singhania"
                        className="mt-2 min-h-[48px] w-full rounded-xl border border-black/15 bg-[#faf8f6] px-4 py-3.5 text-sm text-[#110c0c] outline-none transition-colors focus:border-[#fe0000] focus:bg-white"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="guest-email"
                        className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[#6b6363]"
                      >
                        PRIVATE INVITATION EMAIL
                      </label>
                      <input
                        id="guest-email"
                        type="email"
                        autoComplete="email"
                        aria-invalid={Boolean(error)}
                        value={email}
                        onFocus={() => soundEngine.playKeyTap()}
                        onChange={(e) => {
                          soundEngine.playKeyTap();
                          setEmail(e.target.value);
                        }}
                        placeholder="you@domain.com"
                        className="mt-2 min-h-[48px] w-full rounded-xl border border-black/15 bg-[#faf8f6] px-4 py-3.5 text-sm text-[#110c0c] outline-none transition-colors focus:border-[#fe0000] focus:bg-white"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="font-mono text-xs text-[#fe0000]">
                        {error}
                      </p>
                    )}

                    <div className="pt-2">
                      <Magnetic strength={0.16} className="w-full">
                        <button
                          type="submit"
                          className="min-h-[48px] w-full cursor-pointer rounded-full bg-[#fe0000] px-6 py-4 font-mono text-xs font-medium uppercase tracking-[0.22em] text-white shadow-[0_12px_28px_rgba(254,0,0,0.28)] transition-colors hover:bg-[#d40000]"
                        >
                          Issue My Founding Pass →
                        </button>
                      </Magnetic>
                    </div>
                  </div>

                  <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-[#6b6363]">
                    ZERO SPAM · PRIORITY LAUNCH ACCESS ONLY
                  </p>
                </motion.form>
              ) : (
                <motion.div
                  key="issued-pass"
                  role="status"
                  aria-live="polite"
                  initial={{ opacity: 0, scale: 0.94, rotateX: 10 }}
                  animate={{ opacity: 1, scale: 1, rotateX: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden rounded-3xl bg-white text-[#110c0c] shadow-[0_32px_90px_rgba(0,0,0,0.26)]"
                >
                  {/* Pass Header */}
                  <div className="flex items-center justify-between border-b border-black/10 bg-[#110c0c] px-7 py-4 text-white">
                    <span className="font-mono text-[10px] uppercase tracking-[0.22em]">
                      YESMAD · FOUNDING COLLECTOR PASS
                    </span>
                    <span className="rounded-full bg-[#fe0000] px-2.5 py-0.5 font-mono text-[9px] uppercase tracking-[0.18em]">
                      RESERVED
                    </span>
                  </div>

                  <div className="p-7 md:p-9">
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-[#6b6363]">
                          PASS HOLDER
                        </span>
                        <h3 className="mt-1 font-display text-2xl font-extrabold tracking-tight text-[#110c0c]">
                          {issuedPass.guestName}
                        </h3>
                        <p className="font-mono text-xs text-[#6b6363]">
                          {issuedPass.email}
                        </p>
                      </div>

                      <div className="text-right">
                        <span className="block font-mono text-[9px] uppercase tracking-[0.2em] text-[#6b6363]">
                          SERIAL NUMBER
                        </span>
                        <ScrambleText
                          text={issuedPass.serial}
                          className="mt-1 block font-mono text-lg font-semibold text-[#fe0000]"
                        />
                      </div>
                    </div>

                    <div className="mt-7 grid grid-cols-3 gap-4 border-y border-dashed border-black/15 py-5 font-mono">
                      <div>
                        <span className="block text-[9px] uppercase tracking-[0.18em] text-[#6b6363]">
                          CIRCUIT
                        </span>
                        <span className="mt-1 block text-xs font-semibold text-[#110c0c]">
                          {issuedPass.circuit.name.toUpperCase()} (
                          {issuedPass.circuit.code})
                        </span>
                      </div>
                      <div>
                        <span className="block text-[9px] uppercase tracking-[0.18em] text-[#6b6363]">
                          EDITION
                        </span>
                        <span className="mt-1 block text-xs font-semibold text-[#110c0c]">
                          01 · INAUGURAL
                        </span>
                      </div>
                      <div className="text-right">
                        <span className="block text-[9px] uppercase tracking-[0.18em] text-[#6b6363]">
                          TIER
                        </span>
                        <span className="mt-1 block text-xs font-semibold text-[#fe0000]">
                          FIRST CLASS
                        </span>
                      </div>
                    </div>

                    <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                      <button
                        type="button"
                        onClick={copySerial}
                        className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-black/15 px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#110c0c] transition-colors hover:border-[#fe0000] hover:text-[#fe0000]"
                      >
                        {copied ? (
                          <>
                            <Check className="h-3.5 w-3.5 text-[#fe0000]" />
                            <span>Copied Serial</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy Pass ID</span>
                          </>
                        )}
                      </button>

                      <button
                        type="button"
                        onClick={() => setIssuedPass(null)}
                        className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#6b6363] underline-offset-4 hover:text-[#fe0000] hover:underline"
                      >
                        Register another guest
                      </button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
