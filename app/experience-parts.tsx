"use client";

/* Experience page, the two interactive parts:
   - LanguageDisc: four languages on a watermelon slice; choosing one swaps the greeting and the slice
   - ComfortMenu: the live thing. Tick what helps and it builds your own visit card. */
import Link from "next/link";
import { useEffect, useState } from "react";
import { ArmchairIcon, ArrowRightIcon, BedIcon, CheckIcon, CoffeeIcon, FlowerIcon, HandPalmIcon, SpeakerSimpleSlashIcon, TranslateIcon, type Icon } from "@phosphor-icons/react";
import { MellieFace } from "./mellie";

const LANGS = [
  { name: "English", hello: "Hello.", who: "Both doctors, and Mellie.", flesh: "#F26B6B", size: "" },
  { name: "Español", hello: "Hola.", who: "Dr. Battikha, and Mellie.", flesh: "#EE5A5A", size: "" },
  { name: "தமிழ்", hello: "வணக்கம்.", who: "Dr. Roy, and Mellie.", flesh: "#F47C6E", size: "text-[0.5em] tracking-[-0.01em]" },
  { name: "العربية", hello: "مرحبا.", who: "Dr. Battikha, and Mellie.", flesh: "#E9665E", size: "text-[0.9em] tracking-normal" },
];

export function LanguageDisc() {
  const [i, setI] = useState(0);
  const l = LANGS[i];
  return (
    <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
      <ul className="order-2 flex gap-6 overflow-x-auto overflow-y-hidden pb-2 [scrollbar-width:none] lg:order-1 lg:block lg:space-y-1 lg:overflow-visible lg:pb-0 [&::-webkit-scrollbar]:hidden" aria-label="Languages">
        <li className="font-display shrink-0 text-[clamp(1.6rem,2.9vw,2.75rem)] leading-[1.15] font-bold tracking-[-0.03em] text-ivory/60 max-lg:hidden">Four languages</li>
        {LANGS.map((x, k) => (
          <li key={x.name} className="shrink-0">
            <button
              type="button"
              onClick={() => setI(k)}
              onMouseEnter={() => setI(k)}
              aria-pressed={k === i}
              className={`font-display text-[clamp(1.6rem,2.9vw,2.75rem)] leading-[1.15] font-bold tracking-[-0.03em] transition-colors ${k === i ? "text-ivory" : "text-ivory/60 hover:text-ivory"}`}
            >
              {x.name}
              {k === i && <span className="ml-3 inline-block h-[0.35em] w-[0.7em] translate-y-[-0.1em] rounded-b-full bg-melon align-middle" aria-hidden />}
            </button>
          </li>
        ))}
      </ul>
      <div className="order-1 lg:order-2">
        {/* the slice: rind, cream, flesh; the greeting sits on the flesh */}
        <div className="relative mx-auto aspect-[2/1] w-full max-w-[44rem]">
          <div className="absolute inset-0 rounded-b-full bg-rind" />
          <div className="absolute inset-x-[2.5%] top-0 bottom-[5%] rounded-b-full bg-mint" />
          <div className="absolute inset-x-[5.5%] top-0 bottom-[11%] rounded-b-full transition-colors duration-300" style={{ background: l.flesh }} />
          {[[30, 62], [44, 74], [56, 74], [70, 62]].map(([x, y]) => (
            <span key={x} aria-hidden className="absolute h-[7%] w-[2.2%] rounded-full bg-[#2B1B1E]/70" style={{ left: `${x}%`, top: `${y}%` }} />
          ))}
          <p key={l.name} aria-live="polite" className={`hero-in font-display absolute inset-x-0 top-[12%] text-center text-[clamp(3rem,8vw,7rem)] leading-none font-bold tracking-[-0.04em] text-white ${l.size}`} style={{ animationDuration: ".45s" }}>
            {l.hello}
          </p>
        </div>
        <p className="mt-6 text-center text-lg text-ivory/85">
          In {l.name}: {l.who}
        </p>
      </div>
    </div>
  );
}

type Item = { name: string; note: string; icon: Icon };
// the comfort options (handbook 03: the spa-style visit and comfort options). Sample wording: confirm with the doctors.
const MENU: [string, Item[]][] = [
  [
    "While you wait",
    [
      { name: "Tea or water", note: "A quiet seat, a warm drink and no rush.", icon: CoffeeIcon },
      { name: "A comfortable seat", note: "Soft chairs, natural light and plants, not a waiting room.", icon: ArmchairIcon },
      { name: "Fresh flowers and soft light", note: "White hydrangeas, candlelight and no glare.", icon: FlowerIcon },
    ],
  ],
  [
    "In the chair",
    [
      { name: "A warm blanket", note: "For the chair, if you like being tucked in.", icon: BedIcon },
      { name: "A pause signal", note: "Raise a hand and we stop, every time.", icon: HandPalmIcon },
      { name: "Your language", note: "English, Spanish, Tamil or Arabic, from the desk to the chair.", icon: TranslateIcon },
      { name: "Explained, or quiet", note: "Tell us how much you want to hear, and we stick to it.", icon: SpeakerSimpleSlashIcon },
    ],
  ],
];

export function ComfortMenu() {
  const [picked, setPicked] = useState<string[]>([]);
  // a viewer's own choices are a convenience: kept in this browser only, and the page works without them
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      try {
        const v = JSON.parse(localStorage.getItem("comforts") || "[]");
        if (Array.isArray(v)) setPicked(v.filter((x) => typeof x === "string"));
      } catch {}
    });
    return () => cancelAnimationFrame(id);
  }, []);
  const toggle = (n: string) =>
    setPicked((p) => {
      const next = p.includes(n) ? p.filter((x) => x !== n) : [...p, n];
      try {
        localStorage.setItem("comforts", JSON.stringify(next));
      } catch {}
      return next;
    });

  return (
    <div className="grid gap-14 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-16">
      <div className="grid gap-x-16 gap-y-14 md:grid-cols-2">
        {MENU.map(([cat, items]) => (
          <div key={cat}>
            <div className="mb-8">
              <h3 className="font-display text-[clamp(1.8rem,2.6vw,2.4rem)] font-bold tracking-[-0.03em]">{cat}</h3>
              
            </div>
            <ul className="space-y-7">
              {items.map((it) => {
                const on = picked.includes(it.name);
                return (
                  <li key={it.name}>
                    <button type="button" onClick={() => toggle(it.name)} aria-pressed={on} className="group flex w-full items-start gap-5 text-left">
                      <span className={`grid size-14 shrink-0 place-items-center rounded-2xl transition-[transform,background-color,color] duration-300 group-active:scale-95 ${on ? "bg-rind text-white" : "bg-bone text-rind group-hover:bg-sand"}`}>
                        {on ? <CheckIcon size={26} weight="bold" aria-hidden /> : <it.icon size={28} weight="duotone" aria-hidden />}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="flex items-baseline justify-between gap-4">
                          <span className="text-lg font-semibold">{it.name}</span>
                          <span className={`shrink-0 text-sm ${on ? "font-medium text-rind" : "text-ink/60 group-hover:text-ink"}`}>{on ? "Added" : "Add"}</span>
                        </span>
                        <span className="mt-1 block leading-relaxed text-ink/75">{it.note}</span>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>

      {/* your visit card: what you ticked, ready for the day you book */}
      <aside aria-live="polite" className="h-fit rounded-[22px] bg-teal-950 p-7 text-ivory lg:sticky lg:top-28">
        <div className="flex items-center gap-3">
          <MellieFace mood={picked.length ? "wink" : "happy"} size={44} />
          <p className="font-display text-xl font-bold tracking-[-0.02em]">Your visit card</p>
        </div>
        {picked.length ? (
          <ul className="mt-5 space-y-2 text-lg">
            {picked.map((p) => (
              <li key={p} className="flex items-center gap-3">
                <CheckIcon size={18} weight="bold" className="shrink-0 text-melon" aria-hidden />
                {p}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-5 leading-relaxed text-ivory/80">Tick what helps. It is kept here, ready for when you book.</p>
        )}
        <Link href="/#join" className="group mt-7 inline-flex h-12 items-center gap-2.5 rounded-sm bg-ivory px-5 font-medium text-teal-950 transition-colors hover:bg-white">
          Join the opening list
          <ArrowRightIcon size={16} weight="bold" aria-hidden className="transition-transform group-hover:translate-x-1" />
        </Link>
      </aside>
    </div>
  );
}
