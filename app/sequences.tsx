"use client";

/* Scroll and step sequences built from stills (handbook part 06: motion comes from the page, not from
   video). Both respect reduced motion: the crossfades collapse to instant swaps via the global rule. */
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MellieFace } from "./mellie";

export type Frame = { word: string; body: string; src?: string; alt?: string; art?: "print" | "smile" };

/* drawn stand-ins for the frames that will use the manufacturer's product photography */
function Art({ kind }: { kind: "print" | "smile" }) {
  if (kind === "print")
    return (
      <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label="A crown being made in an in-office printer">
        <rect width="400" height="300" fill="#0f4a26" />
        <rect x="110" y="40" width="180" height="210" rx="14" fill="#F3F9E3" opacity=".12" stroke="#F3F9E3" strokeOpacity=".4" />
        <rect x="130" y="60" width="140" height="120" rx="8" fill="#06180f" opacity=".5" />
        <rect x="150" y="70" width="100" height="6" rx="3" fill="#F26B6B" className="print-head" />
        <path d="M172 170c0-22 12-36 28-36s28 14 28 36Z" fill="#FBF7EE" className="print-crown" />
        <rect x="140" y="196" width="120" height="10" rx="5" fill="#F3F9E3" opacity=".4" />
      </svg>
    );
  return (
    <svg viewBox="0 0 400 300" className="h-full w-full" role="img" aria-label="The new crown fitted in a smile">
      <rect width="400" height="300" fill="#0f4a26" />
      <path d="M80 140c40 60 200 60 240 0" stroke="#F26B6B" strokeWidth="26" fill="none" strokeLinecap="round" />
      {[110, 150, 190, 230, 270].map((x, k) => (
        <rect key={x} x={x - 17} y="128" width="34" height="40" rx="10" fill={k === 2 ? "#FFFFFF" : "#FBF7EE"} stroke={k === 2 ? "#35C05A" : "none"} strokeWidth="3" />
      ))}
      <path d="m300 70 5 11 12 2-9 8 2 12-10-6-10 6 2-12-9-8 12-2Z" fill="#FFD36E" className="mellie-star" />
    </svg>
  );
}

/* Same-day crowns: the section pins while the pictures dissolve on scroll, one word each */
export function CrownSequence({ frames }: { frames: Frame[] }) {
  const ref = useRef<HTMLElement>(null);
  const [i, setI] = useState(0);

  useEffect(() => {
    let raf = 0;
    const on = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = ref.current;
        if (!el) return;
        const r = el.getBoundingClientRect();
        const run = r.height - window.innerHeight;
        const p = Math.min(0.999, Math.max(0, -r.top / Math.max(1, run)));
        setI(Math.floor(p * frames.length));
      });
    };
    on();
    addEventListener("scroll", on, { passive: true });
    addEventListener("resize", on);
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener("scroll", on);
      removeEventListener("resize", on);
    };
  }, [frames.length]);

  return (
    <section id="crowns" ref={ref} className="relative bg-teal-950" style={{ height: `${frames.length * 85 + 15}svh` }}>
      <div className="sticky top-0 flex h-[100svh] flex-col justify-center overflow-hidden px-5 py-20 md:px-10 lg:py-24">
        <div className="mx-auto grid w-full max-w-[1320px] items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div className="order-2 lg:order-1">
            <p className="text-lg text-ivory/70">Same-day crowns</p>
            {/* the four words stack in one cell and swap */}
            <p aria-live="polite" className="font-display mt-2 grid text-[clamp(3.4rem,8vw,7.5rem)] leading-[0.95] font-bold tracking-[-0.05em]">
              {frames.map((f, k) => (
                <span
                  key={f.word}
                  className={`[grid-area:1/1] transition-[opacity,transform] duration-700 ease-out-expo ${
                    k === i ? "translate-y-0 opacity-100" : k < i ? "-translate-y-6 opacity-0" : "translate-y-6 opacity-0"
                  }`}
                  aria-hidden={k !== i}
                >
                  {f.word}
                </span>
              ))}
            </p>
            <div className="mt-5 grid min-h-[5.5rem] max-w-md">
              {frames.map((f, k) => (
                <p key={f.word} className={`[grid-area:1/1] text-lg leading-relaxed text-ivory/80 transition-opacity duration-500 ${k === i ? "opacity-100" : "opacity-0"}`} aria-hidden={k !== i}>
                  {f.body}
                </p>
              ))}
            </div>
            <ol className="mt-8 flex gap-2" aria-label="Steps">
              {frames.map((f, k) => (
                <li key={f.word} className={`h-1 flex-1 rounded-full transition-colors duration-500 ${k <= i ? "bg-melon" : "bg-ivory/15"}`}>
                  <span className="sr-only">{f.word}</span>
                </li>
              ))}
            </ol>
          </div>
          <div className="relative order-1 aspect-[4/3] overflow-hidden rounded-[22px] bg-teal-800 lg:order-2 lg:aspect-[5/4] lg:max-h-[72svh]">
            {frames.map((f, k) => (
              <div key={f.word} className={`absolute inset-0 transition-opacity duration-700 ${k === i ? "opacity-100" : "opacity-0"}`} aria-hidden={k !== i}>
                {f.src ? (
                  <Image src={f.src} alt={f.alt ?? ""} fill loading="eager" sizes="(min-width:1024px) 55vw, 100vw" className={`object-cover transition-transform duration-[2000ms] ease-out ${k === i ? "scale-100" : "scale-105"}`} />
                ) : (
                  <Art kind={f.art ?? "print"} />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* Children: Mellie's face reacts through the steps of a first visit */
const FIRST_VISIT = [
  { step: "Say hello to the big chair", note: "It goes up, down and back, like a ride.", mood: "nervous" as const },
  { step: "Look with the little mirror", note: "A tiny mirror to see every tooth.", mood: "happy" as const },
  { step: "Count your teeth", note: "Mellie counts along, out loud.", mood: "wink" as const },
  { step: "Be brave, and get your certificate", note: "Every first visit ends with one.", mood: "excited" as const },
];

export function FirstVisit() {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const t = setInterval(() => setI((v) => (v + 1) % FIRST_VISIT.length), 3200);
    return () => clearInterval(t);
  }, [paused]);

  return (
    <div className="grid items-center gap-6 rounded-[22px] bg-ivory p-6 text-ink sm:grid-cols-[9rem_minmax(0,1fr)] md:p-8" onMouseLeave={() => setPaused(false)}>
      <div className="mx-auto w-32 sm:w-full">
        <div key={FIRST_VISIT[i].mood} className="hero-in" style={{ animationDuration: ".5s" }}>
          <div className="bob">
            <MellieFace mood={FIRST_VISIT[i].mood} size={136} label={`Mellie looking ${FIRST_VISIT[i].mood}`} />
          </div>
        </div>
      </div>
      <ol className="space-y-1">
        {FIRST_VISIT.map((s, k) => (
          <li key={s.step}>
            <button
              type="button"
              onClick={() => {
                setI(k);
                setPaused(true);
              }}
              onMouseEnter={() => {
                setI(k);
                setPaused(true);
              }}
              aria-pressed={k === i}
              className={`w-full rounded-xl px-4 py-3 text-left transition-colors ${k === i ? "bg-teal-950 text-ivory" : "hover:bg-ink/5"}`}
            >
              <span className="font-display block font-semibold">{s.step}</span>
              <span className={`text-sm ${k === i ? "text-ivory/75" : "text-ink/60"}`}>{s.note}</span>
            </button>
          </li>
        ))}
      </ol>
    </div>
  );
}
