import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon, ArrowUpRightIcon, InstagramLogoIcon } from "@phosphor-icons/react/ssr";
import { Countdown, Logo, Mark, MellieChat, OpeningList } from "./interactive";
import { Mellie } from "./mellie";
import { CrownSequence, FirstVisit } from "./sequences";
import { HandoffHub } from "./handoff";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { DOCTORS, SITE, STILLS } from "./site";
import type { Service } from "./services";
import { ArriveViz, DentistViz, EmergencyViz, HelloViz, LogViz, NeedViz, PlanViz, PrivateViz, RecoverViz } from "./visuals";

export const LANGS = "English · Español · தமிழ் · العربية";

/* ================================================================== */

// recollia.ai heading voice: Poppins bold, tight, the second line faded
export const H2 = "mask font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.02] font-bold tracking-[-0.04em]";

/* Hero (handbook 03, 06): both doctors in the reception, the headline, one button.
   One still, scaled up about 5% over 12 seconds in CSS (.hero-zoom); never a looping clip of faces. */
export function Hero() {
  const img = still("hero");
  return (
    <section id="hero" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-teal-950 lg:h-[100svh] lg:min-h-[30rem]">
      <div className="absolute inset-x-0 top-0 h-[calc(62svh+6rem)] overflow-hidden lg:h-full">
        <Image src={img.src} alt={img.alt} fill priority sizes="100vw" className="hero-zoom object-cover object-[50%_30%]" />
        {/* phones only: the still melts into the green the words sit on */}
        <div className="absolute inset-x-0 bottom-0 h-[55%] bg-gradient-to-t from-teal-950 from-[10%] via-teal-950/60 to-transparent lg:hidden" />
        <div className="absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-teal-950/40 to-transparent lg:hidden" />
      </div>

      <div className="text-legible relative z-10 mt-auto px-5 pt-[calc(62svh-7rem)] pb-10 md:px-8 lg:pt-24 lg:pb-[min(4rem,6svh)]">
        <h1 className="hero-in font-display max-w-[14ch] text-[clamp(2.6rem,6vw,6rem)] leading-[0.98] font-bold tracking-[-0.045em] lg:text-[min(6vw,6rem,12svh)]" style={{ animationDelay: "200ms" }}>
          Dentistry that feels like a day off.
        </h1>
        <p className="hero-in mt-6 max-w-md text-lg leading-relaxed text-ivory/90 lg:mt-[min(1.5rem,3svh)] lg:text-xl" style={{ animationDelay: "380ms" }}>
          Two dentists, four languages, and a visit designed to be the calmest hour of your week.
        </p>
        <Link
          href="/#join"
          className="hero-in group mt-8 lg:mt-[min(2rem,4svh)] inline-flex h-14 items-center gap-3 rounded-sm bg-ivory px-7 font-medium text-teal-950 transition-colors [text-shadow:none] hover:bg-white"
          style={{ animationDelay: "540ms" }}
        >
          Join the opening list
          <ArrowRightIcon size={18} weight="bold" aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>

      {/* the facts strip */}
      <div className="text-legible relative z-10 border-t border-ivory/15 bg-teal-950/30 lg:bg-transparent">
        <div className="grid grid-cols-2 gap-y-4 px-5 py-5 text-[0.85rem] leading-snug text-ivory md:px-8 lg:grid-cols-4 lg:py-[min(1.25rem,2.5svh)]">
          <p>
            Opening
            <br />
            {SITE.opening}
          </p>
          <p>
            {SITE.address.line1.split(",")[0]}
            <br />
            {SITE.address.city}
          </p>
          <p>
            Call us
            <br />
            <a href={`tel:${SITE.phone.tel}`} className="tabular-nums hover:underline">
              {SITE.phone.display}
            </a>
          </p>
          <p>
            We speak
            <br />
            {LANGS}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- chapters in the reference's visual language: gold lines, tracked caps,
   vertical words, a double gold frame. Our own touches: photos alternate sides and drift with scroll. ---------- */

export const GoldLine = ({ className = "", d = 0 }: { className?: string; d?: number }) => (
  <span aria-hidden data-reveal="line-y" style={{ ["--d" as string]: `${d}ms` }} className={`block w-px bg-gold ${className}`} />
);

export function Interlude({ top, bottom, extra }: { top: string; bottom?: string; extra?: React.ReactNode }) {
  return (
    <section data-late className="flex min-h-[85svh] flex-col items-center justify-center bg-teal-950 px-5 py-24 text-center lg:min-h-[100svh] lg:pt-[72px]">
      <GoldLine className="h-28 md:h-[min(10rem,16svh)]" />
      <p className="font-display my-10 text-[clamp(2.4rem,5.6vw,5.2rem)] leading-[1.02] font-bold tracking-[-0.04em] lg:my-[min(3rem,5svh)]">
        <span className="mask" data-reveal="rise" style={{ ["--d" as string]: "250ms" }}>
          <span>
            {top}
            {!bottom && "…"}
          </span>
        </span>
        {bottom && (
          <span className="mask" data-reveal="rise" style={{ ["--d" as string]: "380ms" }}>
            <span className="text-ivory/45">{bottom}</span>
          </span>
        )}
      </p>
      <GoldLine className="h-28 md:h-[min(10rem,16svh)]" d={500} />
      {extra}
    </section>
  );
}

/* Home 3: two dentists, four languages. Portraits, names and the languages each speaks. */
export function TwoDentists() {
  return (
    <section id="dentists" className="bg-teal-950">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-24 md:px-10 md:py-32">
        <SectionHead a="Two dentists," b="four languages." body={`${SITE.name} is independent and owned by the dentists who will treat you. Between them they speak English, Spanish, Tamil and Arabic.`} />
        <div className="mt-14 grid gap-3 lg:grid-cols-12 lg:gap-4">
          {DOCTORS.map((d, k) => (
            <a
              key={d.slug}
              href={`/doctors#${d.slug}`}
              data-reveal
              style={{ ["--d" as string]: `${k * 120}ms` }}
              className={`group relative flex min-h-[28rem] flex-col justify-end overflow-hidden rounded-[28px] p-7 md:p-9 lg:col-span-4 ${k ? "bg-teal-800" : "bg-melon"}`}
            >
              <Image src={d.img} alt={`Portrait of ${d.name}`} fill sizes="(min-width:1024px) 33vw, 100vw" className="object-cover object-top transition-transform duration-700 ease-out-expo group-hover:scale-[1.03]" />
              <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/70 to-transparent" />
              <div className="relative">
                <p className="font-display text-2xl font-bold tracking-[-0.02em]">
                  {d.name}, {d.creds}
                </p>
                <p className="mt-1 text-ivory/85">Speaks {d.languages.join(" and ").replace(/ and (?=.* and )/, ", ")}</p>
              </div>
            </a>
          ))}
          <div data-reveal style={{ ["--d" as string]: "240ms" }} className="flex min-h-[28rem] flex-col justify-between overflow-hidden rounded-[28px] bg-ivory p-7 text-ink md:p-9 lg:col-span-4">
            <p className="text-lg text-ink/70">Four languages at the front desk</p>
            <p aria-hidden className="cycle font-display grid h-[1.35em] items-center text-[clamp(3.4rem,5.4vw,5rem)] leading-[0.9] font-bold tracking-[-0.05em] text-teal-950">
              {(
                [
                  ["Hello.", ""],
                  ["Hola.", ""],
                  ["வணக்கம்.", "text-[0.5em] tracking-[-0.02em]"],
                  ["مرحبا.", "text-[0.9em] tracking-normal"],
                ] as const
              ).map(([w, size]) => (
                <span key={w} className={`[grid-area:1/1] whitespace-nowrap ${size}`}>
                  {w}
                </span>
              ))}
            </p>
            <div>
              <p className="text-lg leading-snug">English, Español, தமிழ் and العربية.</p>
              <Link href="/doctors" className="mt-5 inline-flex items-center gap-2 font-medium text-rind underline-offset-4 hover:underline">
                Meet the doctors <ArrowRightIcon size={16} weight="bold" aria-hidden />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* Home 5: technology, Dr. Roy beside the 3D X-ray unit; the picture eases in as it scrolls */
export function TechTeaser() {
  const img = still("royXray");
  return (
    <section id="technology" data-nav="light" className="bg-ivory text-ink">
      <div className="mx-auto grid w-full max-w-[1320px] items-center gap-10 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16">
        <div data-reveal="wipe" style={{ ["--cover" as string]: "var(--color-ivory)" }} className="relative aspect-[4/3] overflow-hidden rounded-[22px] bg-sand">
          <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 55vw, 100vw" className="scroll-zoom object-cover" />
        </div>
        <div>
          <h2 data-reveal="rise" className={H2}>
            <span>
              See what
              <br />
              <span className="text-ink/35">we see.</span>
            </span>
          </h2>
          <p data-reveal style={{ ["--d" as string]: "150ms" }} className="mt-6 max-w-md text-lg leading-relaxed text-ink/75">
            A 3D X-ray shows your teeth, roots and jaw in three dimensions. Your dentist plans with the whole picture, and walks you through it on the screen.
          </p>
          <Link href="/technology" data-reveal style={{ ["--d" as string]: "250ms" }} className="mt-8 inline-flex items-center gap-2 font-medium text-rind underline-offset-4 hover:underline">
            Our technology <ArrowRightIcon size={16} weight="bold" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}

/* Home 6: children. The photo fades up; Mellie's illustrated face reacts through a first visit. */
export function Children() {
  const img = still("karmenChild");
  return (
    <section id="children" className="bg-teal-800">
      <div className="mx-auto grid w-full max-w-[1320px] items-center gap-10 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2 data-reveal="rise" className={H2}>
            <span>
              Mellie&rsquo;s
              <br />
              <span className="text-ivory/50">first visit.</span>
            </span>
          </h2>
          <p data-reveal style={{ ["--d" as string]: "150ms" }} className="mt-6 max-w-md text-lg leading-relaxed text-ivory/80">
            We see children from their first tooth. Dr. Battikha takes the first visit slowly, one small step at a time, with Mellie along for company.
          </p>
          <div data-reveal style={{ ["--d" as string]: "250ms" }} className="mt-8">
            <FirstVisit />
          </div>
          <Link href="/services/children" className="mt-6 inline-flex items-center gap-2 font-medium text-ivory underline-offset-4 hover:underline">
            Children&rsquo;s dentistry <ArrowRightIcon size={16} weight="bold" aria-hidden />
          </Link>
        </div>
        <div data-reveal className="relative aspect-[4/5] overflow-hidden rounded-[28px] bg-teal-950">
          <Image src={img.src} alt={img.alt} fill sizes="(min-width:1024px) 45vw, 100vw" className="object-cover" />
        </div>
      </div>
    </section>
  );
}

/* Home 4: same-day crowns, built from stills */
export function Crowns() {
  // generated for this sequence (Gemini, 5 December 2026); still to be signed off by the doctors
  return (
    <CrownSequence
      frames={[
        { word: "Scan.", body: "A quick digital scan of the tooth. No trays of impression paste.", src: "/stills/crown-scan.webp", alt: "A dentist scanning a relaxed patient's teeth with a slim wand" },
        { word: "Design.", body: "Your dentist designs the crown on screen, with you in the room.", src: "/stills/crown-design.webp", alt: "A crown designed on screen, beside a cup of tea and white hydrangeas" },
        { word: "Print.", body: "It is made here in the practice, not sent away to a lab.", src: "/stills/crown-print.webp", alt: "A new crown inside a small in-office printer set into oak cabinetry" },
        { word: "Smile.", body: "Fitted the same day, in one visit.", src: "/stills/crown-smile.webp", alt: "A patient smiling at her new crown in a hand mirror" },
      ]}
    />
  );
}

export function Chapter({
  word,
  img,
  alt,
  body,
  cta,
  light = false,
  flip = false,
}: {
  word: string[];
  img: string;
  alt: string;
  body: string;
  cta: [string, string];
  light?: boolean;
  flip?: boolean;
}) {
  return (
    <section
      data-nav={light ? "light" : undefined}
      className={`relative flex min-h-[100svh] items-center overflow-hidden ${light ? "bg-ivory text-ink" : "bg-teal-950 text-ivory"}`}
    >
      {/* the thin rule that runs down the outer edge */}
      <GoldLine className={`absolute top-0 hidden h-[70%] opacity-60 lg:block ${flip ? "right-6" : "left-6"}`} />
      <div
        className={`mx-auto grid w-full max-w-[1320px] items-center gap-12 px-5 py-24 md:px-10 lg:gap-16 lg:py-0 lg:pt-[72px] ${
          flip ? "lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)]" : "lg:grid-cols-[minmax(0,7fr)_minmax(0,4fr)]"
        }`}
      >
        <div
          data-reveal="wipe"
          style={{ ["--cover" as string]: light ? "var(--color-ivory)" : "var(--color-teal-950)" }}
          className={`parallax relative aspect-[4/3] overflow-hidden rounded-[22px] lg:aspect-auto lg:h-[calc(100svh-72px-min(10rem,14svh))] ${flip ? "lg:order-2" : ""}`}
        >
          <Image src={img} alt={alt} fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col items-center text-center">
          <h2
            aria-label={word.join("").replace(/-/g, "")}
            data-reveal="slide"
            style={{ ["--d" as string]: "200ms" }}
            className="font-display text-[min(11vw,6.8rem)] leading-[0.9] font-bold tracking-[0.01em] whitespace-nowrap uppercase lg:text-[min(6.8rem,6vw,10svh)] lg:whitespace-normal lg:[writing-mode:vertical-rl]"
          >
            {/* phones: one whole word ("Confident", "Cared for"); laptops: hyphen-stacked vertical columns */}
            {word.map((w, i) => {
              const hyphen = w.endsWith("-");
              return (
                <span key={w} className="lg:block">
                  {hyphen ? w.slice(0, -1) : w}
                  {hyphen && <span className="hidden lg:inline">-</span>}
                  {!hyphen && i < word.length - 1 && <span className="lg:hidden"> </span>}
                </span>
              );
            })}
          </h2>
          <p data-reveal style={{ ["--d" as string]: "420ms" }} className="mt-10 max-w-[19rem] text-[1.02rem] leading-relaxed lg:mt-[min(2.5rem,4svh)]">
            {body}
          </p>
          <GoldLine className="mt-8 h-14 lg:mt-[min(2rem,3svh)] lg:h-[min(3.5rem,6svh)]" d={560} />
          <a
            href={cta[1]}
            data-reveal
            style={{ ["--d" as string]: "700ms" }}
            className={`group inline-flex items-center gap-3 rounded-sm border px-6 py-3 text-sm font-medium tracking-[0.14em] uppercase transition-colors ${
              light ? "border-ink/40 hover:bg-ink hover:text-ivory" : "border-gold/70 hover:bg-ivory hover:text-ink"
            }`}
          >
            {cta[0]}
            <ArrowRightIcon size={18} weight="bold" aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* Home 7: Meet Mellie. What she does, and what the dentists decide. The chat is a scripted preview. */
export function MeetMellie() {
  const promises = [
    "Always says she is an AI assistant.",
    "Remembers only what you agree to share, like your language or that dentists make you nervous.",
    "Hands you to a person whenever you ask.",
  ];
  const decide = ["Every diagnosis", "Every treatment plan", "Every prescription", "Every clinical note, reviewed and signed"];
  return (
    <section data-nav="light" id="mellie" className="bg-ivory text-ink">
      <div className="mx-auto grid w-full max-w-[1320px] gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-16">
        <div className="min-w-0">
          <h2 data-reveal="rise" className={H2}>
            <span>
              Meet Mellie, <br />
              <span className="text-ink/35">our AI assistant.</span>
            </span>
          </h2>
          <p data-reveal style={{ ["--d" as string]: "150ms" }} className="mt-6 max-w-md text-lg leading-relaxed text-ink/70">
            Mellie answers your questions and helps you book, in English, Spanish, Tamil and Arabic. She prepares and reminds. She never gives medical advice.
          </p>
          <ul className="mt-8 space-y-4">
            {promises.map((p, k) => (
              <li key={p} data-reveal style={{ ["--d" as string]: `${250 + k * 90}ms` }} className="flex max-w-md gap-4 leading-relaxed">
                <svg width="14" height="18" viewBox="0 0 14 18" aria-hidden className="mt-1 shrink-0 text-melon">
                  <path d="M7 0C3 4.5 0 8.4 0 11.4a7 7 0 0 0 14 0C14 8.4 11 4.5 7 0Z" fill="currentColor" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
          <div data-reveal style={{ ["--d" as string]: "500ms" }} className="mt-10 max-w-md rounded-[22px] bg-teal-950 p-6 text-ivory md:p-7">
            <p className="font-display text-xl font-semibold tracking-[-0.02em]">Your dentists decide</p>
            <ul className="mt-4 grid gap-2 text-ivory/85 sm:grid-cols-2">
              {decide.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </div>
        </div>
        <div className="relative min-w-0" data-reveal style={{ ["--d" as string]: "200ms" }}>
          <MellieChat mascot={<Mellie className="bob block w-full" />} />
        </div>
      </div>
    </section>
  );
}

/* a step's number sits on the drawn track, its picture shows what happens */
export const VISIT = [
  ["Say hello", "Ask Mellie a question and get an answer, plus appointment times that suit you.", HelloViz],
  ["Arrive ready", "Fill in your forms at home. We check your insurance benefits ahead of time so there are fewer surprises at the desk.", ArriveViz],
  ["See your dentist", "Your dentist examines, decides and explains. An AI scribe drafts the notes; your dentist reviews and signs them.", DentistViz],
  ["Understand the plan", "You get your dentist's plan, the alternatives and an estimate in plain language before anything starts.", PlanViz],
  ["Recover with backup", "We send your dentist's aftercare instructions and check in on you. Anything worrying goes straight to our staff.", RecoverViz],
] as const;

// phones: a swipe row that lines up with the heading; laptops: a grid
export const ROW =
  "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overflow-y-hidden px-5 pb-2 [scrollbar-width:none] md:-mx-10 md:scroll-px-10 md:px-10 lg:mx-0 lg:grid lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden";
export const CELL = "w-[82vw] max-w-[21rem] shrink-0 snap-start lg:w-auto lg:max-w-none";

export function SectionHead({ a, b, body, dark = true }: { a: string; b: string; body: string; dark?: boolean }) {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
      <div>
        <h2 data-reveal="rise" className={H2}>
          <span>
            {a}
            <br />
            <span className={dark ? "text-ivory/45" : "text-ink/35"}>{b}</span>
          </span>
        </h2>
      </div>
      <p data-reveal style={{ ["--d" as string]: "250ms" }} className={`max-w-md text-lg leading-relaxed lg:justify-self-end ${dark ? "text-ivory/70" : "text-ink/65"}`}>
        {body}
      </p>
    </div>
  );
}

/* after recollia.ai's "A day with": a centred two-tone heading, a line that branches from a dot
   into large cards, each card a big inset stage for its animation with the words centred below */
export function Bracket({ cols, className = "" }: { cols: 2 | 3; className?: string }) {
  return (
    <div aria-hidden data-reveal="fade" className={`relative hidden h-12 lg:block ${className}`}>
      <span className="absolute top-0 left-1/2 h-5 w-px -translate-x-1/2 bg-gold/60" />
      <span
        className={`absolute top-5 bottom-0 rounded-t-2xl border-x border-t border-gold/60 ${
          cols === 2 ? "right-1/4 left-1/4" : "right-[16.66%] left-[16.66%]"
        }`}
      />
      {cols === 3 && <span className="absolute top-5 bottom-0 left-1/2 w-px -translate-x-1/2 bg-gold/60" />}
    </div>
  );
}

export function VisitCard({ k, big = false }: { k: number; big?: boolean }) {
  const [t, body, Viz] = VISIT[k];
  return (
    <li data-reveal style={{ ["--d" as string]: `${(k % 3) * 110}ms` }} className="flex flex-col rounded-[22px] border border-white/10 bg-white/[0.035] p-2.5 md:p-3">
      <div className={`grid place-items-center rounded-2xl bg-black/20 px-5 py-6 md:px-8 ${big ? "lg:h-[21rem]" : "lg:h-[16.5rem]"}`}>
        <div className={`aspect-[16/10] w-full ${big ? "max-w-[30rem]" : "max-w-[22rem]"}`}>
          <Viz />
        </div>
      </div>
      <div className="px-4 pt-6 pb-5 text-center md:px-8 md:pb-7">
        <h3 className={`font-display font-semibold tracking-[-0.02em] ${big ? "text-[1.7rem]" : "text-[1.4rem]"}`}>{t}</h3>
        <p className="mx-auto mt-2 max-w-sm leading-relaxed text-ivory/65">{body}</p>
      </div>
    </li>
  );
}

export function Visit() {
  return (
    <section id="visit" className="relative overflow-hidden bg-teal-950">
      <div className="mx-auto w-full max-w-[1240px] px-5 py-24 md:px-10 md:py-32 lg:py-36">
        <div className="text-center">
          <h2 data-reveal="rise" className="mask font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.02] font-bold tracking-[-0.04em]">
            <span>
              What a visit
              <br />
              <span className="text-ivory/45">looks like.</span>
            </span>
          </h2>
          <p data-reveal style={{ ["--d" as string]: "200ms" }} className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-ivory/70">
            The assistants do the preparing and the following up. The care itself is all people.
          </p>
        </div>

        <Bracket cols={2} className="mt-14 lg:mt-16" />
        <ol className="mt-6 grid gap-4 md:grid-cols-2 lg:mt-0 lg:gap-5">
          <VisitCard k={0} big />
          <VisitCard k={1} big />
        </ol>
        <Bracket cols={3} className="mt-0" />
        <ol className="mt-4 grid gap-4 md:grid-cols-2 lg:mt-0 lg:grid-cols-3 lg:gap-5">
          <VisitCard k={2} />
          <VisitCard k={3} />
          <VisitCard k={4} />
        </ol>
      </div>
    </section>
  );
}

export function Privacy() {
  const rules = [
    ["Private by design", "Patient information is handled on infrastructure the practice controls, never through consumer AI apps.", PrivateViz],
    ["Need to know only", "Each assistant sees just what its job requires. The one that fills a cancelled slot has no reason to read your chart.", NeedViz],
    ["Everything is logged", "What every assistant does is recorded, so our team can check its work.", LogViz],
    ["Emergencies go to people", "Concerning symptoms follow a protocol your dentists wrote, and urgent ones are sent to emergency services.", EmergencyViz],
  ] as const;
  return (
    <section id="privacy" className="relative overflow-hidden bg-[#0a3119] lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center">
      <span
        aria-hidden
        className="vertical font-display pointer-events-none absolute top-0 right-[-1.5vw] hidden text-[12vw] leading-none font-bold tracking-[-0.02em] text-ivory/[0.04] select-none lg:block"
      >
        PRIVATE
      </span>
      <div className="relative mx-auto w-full max-w-[1320px] px-5 py-24 md:px-10 md:py-32 lg:py-28">
        <div>
          <SectionHead
            a="Your records stay"
            b="with the practice."
            body="Most AI lives on someone else's computers. Ours is being built to run on systems we control, with rules about who and what can see your information."
          />
        </div>

        <div className={`${ROW} mt-14 lg:mt-[5svh] lg:mr-[8vw] lg:grid-cols-4 lg:gap-4`}>
          {rules.map(([t, body, Viz], k) => (
            <article key={t} data-reveal style={{ ["--d" as string]: `${k * 100}ms` }} className={`${CELL} rounded-[22px] border border-white/10 bg-white/[0.035] p-2.5`}>
              <div className="aspect-[12/7] rounded-2xl bg-black/20 p-3">
                <Viz />
              </div>
              <div className="px-4 pt-5 pb-4">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em]">{t}</h3>
                <p className="mt-2 text-[0.92rem] leading-relaxed text-ivory/65">{body}</p>
              </div>
            </article>
          ))}
        </div>

      </div>
    </section>
  );
}

/* who does what, given the whole screen: the busywork on one side, the care on the other */
export function Busywork() {
  return (
    <section id="roles" className="relative overflow-hidden bg-teal-950 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center">
      <div className="mx-auto w-full max-w-[1600px] px-5 py-24 md:px-10 md:py-32 lg:px-6 lg:py-28">
        <div className="mb-14 text-center lg:mb-10">
          {/* phones: one size down so each line stays on one line */}
          <h2 data-reveal="rise" className={`${H2} max-sm:text-[8.2vw]`}>
            <span className="whitespace-nowrap">
              Who does what.
              <br />
              <span className="text-ivory/45">The care is all people.</span>
            </span>
          </h2>
          <p data-reveal style={{ ["--d" as string]: "200ms" }} className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-ivory/70">
            Our AI team takes the busywork, and every piece of it prepares a decision that stays with your dentist. Point at any task to see where it leads.
          </p>
        </div>
        <HandoffHub />
      </div>
    </section>
  );
}

/* Meet the Doctors: each portrait fades in beside the name, credentials and languages */
export function DoctorProfiles() {
  return (
    <section data-nav="light" className="bg-ivory text-ink">
      <div className="mx-auto w-full max-w-[1320px] space-y-20 px-5 py-24 md:px-10 md:py-32 lg:space-y-28">
        {DOCTORS.map((d, n) => (
          <article key={d.slug} id={d.slug} className="grid scroll-mt-24 items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
            <div data-reveal="fade" className={`relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[22px] bg-teal-950 lg:max-w-none ${n % 2 ? "lg:order-2" : ""}`}>
              <Image src={d.img} alt={`Portrait of ${d.name}`} fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover object-top" />
            </div>
            <div className="min-w-0">
              <h2 data-reveal style={{ ["--d" as string]: "80ms" }} className="font-display text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.05] font-bold tracking-[-0.03em]">
                {d.name}
              </h2>
              <p data-reveal style={{ ["--d" as string]: "140ms" }} className="mt-2 text-lg text-ink/70">
                {d.creds}. {d.role}.
              </p>
              <p data-reveal style={{ ["--d" as string]: "200ms" }} className="mt-1 text-lg">
                Speaks {d.languages.join(", ").replace(/, ([^,]*)$/, " and $1")}.
              </p>
              <ol data-reveal="fade" className="journey relative mt-8 space-y-5 pl-8">
                <span aria-hidden className="journey-line absolute top-1.5 bottom-1.5 left-[7px] w-px bg-gold/60" />
                {d.path.map(([where, what], k) => (
                  <li key={where} className="relative">
                    <span
                      aria-hidden
                      className="journey-dot absolute top-1 -left-8 grid size-[15px] place-items-center rounded-full border-2 border-gold bg-ivory"
                      style={{ transitionDelay: `${400 + k * 280}ms` }}
                    />
                    <p className="font-display font-semibold">{where}</p>
                    <p className="text-[0.95rem] text-ink/65">{what}</p>
                  </li>
                ))}
              </ol>
              <p data-reveal style={{ ["--d" as string]: "260ms" }} className="mt-8 max-w-xl leading-relaxed text-ink/75">
                {d.bio}
              </p>
              <a
                href={d.instagram}
                target="_blank"
                rel="noreferrer"
                className="group mt-7 inline-flex items-center gap-3 rounded-sm border border-ink/40 px-6 py-3 text-sm font-medium tracking-[0.14em] uppercase transition-colors hover:bg-ink hover:text-ivory"
              >
                <InstagramLogoIcon size={20} weight="duotone" aria-hidden />
                Instagram
                <ArrowUpRightIcon size={16} weight="bold" aria-hidden />
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

/* the opening list as a ticket: a pink stub with the month and the countdown, a perforated
   tear line, then the details printed like fields and the one thing to do */
export function Join() {
  return (
    <section id="join" className="bg-teal-950">
      <div className="mx-auto w-full max-w-[1180px] px-5 py-24 md:px-10 md:py-32 lg:py-36">
        <div className="text-center">
          <h2 data-reveal="rise" className={H2}>
            <span>
              Be first
              <br />
              <span className="text-ivory/45">in the chair.</span>
            </span>
          </h2>
          <p data-reveal style={{ ["--d" as string]: "200ms" }} className="mx-auto mt-6 max-w-md text-lg leading-relaxed text-ivory/70">
            Join the opening list and we&rsquo;ll email you when booking opens, before anyone else.
          </p>
        </div>

        <div data-reveal style={{ ["--d" as string]: "250ms" }} className="relative mt-24 md:mt-28">

          <div data-nav="light" className="relative grid overflow-hidden rounded-[28px] bg-ivory text-ink shadow-[0_50px_100px_-50px_rgba(0,0,0,.7)] lg:grid-cols-[minmax(0,5fr)_auto_minmax(0,8fr)]">
            {/* stub */}
            <div className="relative flex flex-col justify-between gap-10 bg-gold p-8 text-white md:p-10">
              <div className="flex items-center gap-3">
                <Mark size={34} />
                <p className="font-display leading-tight font-semibold">
                  Watermelon Dental
                  <span className="block text-sm font-medium text-white/80">Opening list</span>
                </p>
              </div>
              <div>
                <p className="font-display text-[clamp(3.2rem,6vw,4.6rem)] leading-[0.9] font-bold tracking-[-0.05em]">
                  Feb
                  <br />
                  2027
                </p>
                <p className="mt-5 flex items-baseline gap-2">
                  <span className="font-display text-xl font-bold">
                    <Countdown />
                  </span>
                  <span className="text-sm text-white/90">days to go</span>
                </p>
              </div>
            </div>

            {/* perforation: dashed tear line with a notch bitten out at each end */}
            <div aria-hidden className="relative h-0 border-t-2 border-dashed border-ink/15 lg:h-auto lg:w-0 lg:border-t-0 lg:border-l-2">
              <span className="absolute top-1/2 -left-4 size-8 -translate-y-1/2 rounded-full bg-teal-950 lg:top-0 lg:left-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2" />
              <span className="absolute top-1/2 -right-4 size-8 -translate-y-1/2 rounded-full bg-teal-950 lg:top-auto lg:right-auto lg:bottom-0 lg:left-1/2 lg:-translate-x-1/2 lg:translate-y-1/2" />
            </div>

            {/* the details and the form */}
            <div className="p-8 md:p-10 lg:p-12">
              <p className="font-display text-[clamp(1.7rem,2.6vw,2.2rem)] leading-tight font-bold tracking-[-0.03em]">Save your spot in the chair.</p>
              <dl className="mt-7 grid gap-5 border-y border-ink/10 py-6 sm:grid-cols-2">
                <div>
                  <dt className="text-sm text-ink/55">Where</dt>
                  <dd className="mt-1 leading-snug">
                    <a href={SITE.address.maps} target="_blank" rel="noreferrer" className="underline decoration-gold decoration-2 underline-offset-4 hover:text-rind">
                      {SITE.address.line1}
                    </a>
                    <span className="block text-ink/60">{SITE.address.city}</span>
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-ink/55">Call</dt>
                  <dd className="mt-1 leading-snug">
                    <a href={`tel:${SITE.phone.tel}`} className="tabular-nums hover:text-rind">
                      {SITE.phone.display}
                    </a>
                    <span className="block text-ink/60">Opening {SITE.opening}</span>
                  </dd>
                </div>
                <div className="sm:col-span-2">
                  <dt className="text-sm text-ink/55">Hours, once we open</dt>
                  <dd className="mt-1 grid gap-x-6 gap-y-0.5 leading-snug sm:grid-cols-3">
                    {SITE.hours.map(([d, h]) => (
                      <span key={d}>
                        {d}
                        <span className="block text-ink/60">{h}</span>
                      </span>
                    ))}
                  </dd>
                </div>
              </dl>
              <div className="mt-6">
                <OpeningList />
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export function Footer() {
  const pages: [string, string][] = [
    ["The Experience", "/experience"],
    ["Meet the Doctors", "/doctors"],
    ["Services", "/services"],
    ["Technology", "/technology"],
    ["Insurance and Membership", "/insurance"],
    ["Contact", "/contact"],
  ];
  return (
    <footer className="relative overflow-hidden bg-[#082a15] pt-20 pb-28 lg:pb-10">
      <div className="mx-auto grid max-w-[1320px] gap-12 px-5 md:grid-cols-2 md:px-10 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div data-reveal>
          <Logo />
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/60">
            {SITE.address.line1}
            <br />
            {SITE.address.city}. {SITE.address.area}.
          </p>
          <a href={SITE.address.maps} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-1.5 text-sm text-ivory/80 hover:text-ivory">
            Open in Google Maps <ArrowUpRightIcon size={14} weight="bold" aria-hidden />
          </a>
        </div>
        <div data-reveal style={{ ["--d" as string]: "90ms" }}>
          <p className="text-sm font-medium text-gold">Visit</p>
          <a href={`tel:${SITE.phone.tel}`} className="mt-5 block text-lg text-ivory tabular-nums hover:underline">
            {SITE.phone.display}
          </a>
          <ul className="mt-3 space-y-1.5 text-sm text-ivory/70">
            {SITE.hours.map(([d, h]) => (
              <li key={d}>
                {d}, {h}
              </li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-ivory/45">Opening {SITE.opening}. Hours to be confirmed.</p>
        </div>
        <div data-reveal style={{ ["--d" as string]: "180ms" }}>
          <p className="text-sm font-medium text-gold">Practice</p>
          <ul className="mt-5 space-y-2.5 text-sm text-ivory/70">
            {pages.map(([l, href]) => (
              <li key={href}>
                <a href={href} className="transition hover:text-ivory">
                  {l}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div data-reveal style={{ ["--d" as string]: "270ms" }}>
          <p className="text-sm font-medium text-gold">Follow</p>
          <ul className="mt-5 space-y-2.5 text-sm text-ivory/70">
            {DOCTORS.map((d) => (
              <li key={d.slug}>
                <a href={d.instagram} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition hover:text-ivory">
                  <InstagramLogoIcon size={16} weight="duotone" aria-hidden />
                  {d.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="mx-auto mt-14 max-w-[1320px] space-y-2 px-5 text-sm leading-relaxed text-ivory/50 md:px-10">
        <p>
          {SITE.assistant} is an AI assistant and does not give medical advice. If you have severe swelling, trouble breathing or bleeding that will not stop, call 911.
        </p>
        <p>Some images on this site are AI-generated.</p>
      </div>
      <p aria-hidden data-reveal="rise" className="mask font-display mt-12 text-center text-[16.5vw] leading-[0.8] font-bold tracking-[-0.06em] select-none">
        <span className="bg-gradient-to-b from-teal-400/50 to-transparent bg-clip-text text-transparent">watermelon</span>
      </p>
      <div className="mx-auto mt-6 flex max-w-[1320px] flex-wrap justify-between gap-4 px-5 text-xs text-ivory/50 md:px-10">
        <span>
          © 2026 {SITE.name}
        </span>
        <span className="flex gap-5">
          <Link href="/privacy" className="hover:text-ivory">Privacy</Link>
          <Link href="/terms" className="hover:text-ivory">Terms</Link>
          <Link href="/accessibility" className="hover:text-ivory">Accessibility</Link>
        </span>
      </div>
    </footer>
  );
}

/* an approved still if its file has been added to public/stills, otherwise its stand-in */
export function still(key: keyof typeof STILLS) {
  const s = STILLS[key];
  return { src: existsSync(join(process.cwd(), "public", s.src)) ? s.src : s.fallback, alt: s.alt };
}

/* inner pages open with this: a two-tone headline, one line, and an optional still beside it */
export function PageHead({ a, b, body, img, children }: { a: string; b: string; body: string; img?: { src: string; alt: string }; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-teal-950 pt-32 pb-20 md:pt-40 lg:pb-24">
      <div className={`mx-auto grid w-full max-w-[1320px] items-end gap-10 px-5 md:px-10 ${img ? "lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-16" : ""}`}>
        <div>
          <h1 className="hero-in font-display text-[clamp(2.6rem,5.6vw,5.2rem)] leading-[1] font-bold tracking-[-0.045em]" style={{ animationDelay: "120ms" }}>
            {a}
            {b && (
              <>
                <br />
                <span className="text-ivory/45">{b}</span>
              </>
            )}
          </h1>
          <p className="hero-in mt-6 max-w-xl text-lg leading-relaxed text-ivory/80" style={{ animationDelay: "260ms" }}>
            {body}
          </p>
          {children}
        </div>
        {img && (
          <div className="hero-in relative aspect-[4/3] overflow-hidden rounded-[22px] bg-teal-800" style={{ animationDelay: "320ms" }}>
            <Image src={img.src} alt={img.alt} fill priority sizes="(min-width:1024px) 45vw, 100vw" className="hero-zoom object-cover" />
          </div>
        )}
      </div>
    </section>
  );
}

/* a booking button for every service page: until booking opens it joins the opening list */
export function BookButton({ dark = false }: { dark?: boolean }) {
  return (
    <Link
      href="/#join"
      className={`group inline-flex h-14 items-center gap-3 rounded-sm px-7 font-medium transition-colors ${dark ? "bg-ivory text-teal-950 [text-shadow:none] hover:bg-white" : "bg-teal-950 text-ivory hover:bg-rind"}`}
    >
      Book a visit
      <ArrowRightIcon size={18} weight="bold" aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

/* the service page template (handbook 03): what it is, when you need it, the visit in numbered
   steps, cost and insurance, a short FAQ, and a booking button. Emergency adds what to do first. */
export function ServicePage({ s }: { s: Service }) {
  const block = "mx-auto grid w-full max-w-[1320px] gap-8 px-5 md:px-10 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16";
  const label = "font-display text-2xl font-bold tracking-[-0.02em]";
  return (
    <>
      <PageHead a={s.title} b="" body={s.line}>
        <div className="hero-in mt-8 flex flex-wrap gap-3" style={{ animationDelay: "380ms" }}>
          <BookButton dark />
          {s.slug === "emergency" && (
            <a href={`tel:${SITE.phone.tel}`} className="inline-flex h-14 items-center gap-2 rounded-sm border border-ivory/40 px-6 font-medium hover:bg-ivory/10">
              Call {SITE.phone.display}
            </a>
          )}
        </div>
      </PageHead>

      {s.first && (
        <section className="bg-melon text-white">
          <div className={`${block} py-16 md:py-20`}>
            <h2 className={label}>What to do first</h2>
            <ul className="space-y-4 text-lg leading-relaxed">
              {s.first.map((f) => (
                <li key={f} className="border-b border-white/25 pb-4 last:border-0">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section data-nav="light" className="bg-ivory py-20 text-ink md:py-28">
        <div className="space-y-20">
          <div className={block}>
            <h2 data-reveal className={label}>What it is</h2>
            <p data-reveal style={{ ["--d" as string]: "100ms" }} className="max-w-2xl text-xl leading-relaxed">{s.what}</p>
          </div>
          <div className={block}>
            <h2 data-reveal className={label}>When you need it</h2>
            <ul className="max-w-2xl space-y-3 text-lg">
              {s.when.map((w, k) => (
                <li key={w} data-reveal style={{ ["--d" as string]: `${k * 70}ms` }} className="flex gap-4">
                  <svg width="14" height="18" viewBox="0 0 14 18" aria-hidden className="mt-1.5 shrink-0 text-melon">
                    <path d="M7 0C3 4.5 0 8.4 0 11.4a7 7 0 0 0 14 0C14 8.4 11 4.5 7 0Z" fill="currentColor" />
                  </svg>
                  {w}
                </li>
              ))}
            </ul>
          </div>
          <div className={block}>
            <h2 data-reveal className={label}>Your visit</h2>
            <ol className="grid gap-3 sm:grid-cols-2">
              {s.steps.map(([t, body], k) => (
                <li key={t} data-reveal style={{ ["--d" as string]: `${k * 90}ms` }} className="rounded-[22px] bg-bone p-6 md:p-7">
                  <span className="font-display text-3xl font-bold text-rind">{k + 1}</span>
                  <p className="font-display mt-3 text-lg font-semibold">{t}</p>
                  <p className="mt-1.5 leading-relaxed text-ink/70">{body}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className={block}>
            <h2 data-reveal className={label}>Cost and insurance</h2>
            <div data-reveal className="max-w-2xl space-y-4 text-lg leading-relaxed">
              <p>{SITE.insurance}</p>
              <p className="text-ink/70">You get the plan and a written estimate before any treatment starts.</p>
              <Link href="/insurance" className="inline-flex items-center gap-2 font-medium text-rind underline-offset-4 hover:underline">
                Insurance and membership <ArrowRightIcon size={16} weight="bold" aria-hidden />
              </Link>
            </div>
          </div>
          <div className={block}>
            <h2 data-reveal className={label}>Questions</h2>
            <div className="max-w-2xl border-t border-ink/15">
              {s.faq.map(([q, a]) => (
                <details key={q} className="group border-b border-ink/15">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium">
                    {q}
                    <span className="faq-plus text-2xl leading-none text-rind transition-transform duration-300" aria-hidden>+</span>
                  </summary>
                  <p className="faq-body pb-6 leading-relaxed text-ink/70">{a}</p>
                </details>
              ))}
            </div>
          </div>
          <div className={block}>
            <span />
            <div>
              <BookButton />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/* legal pages: plain prose under a page head, flagged as a draft until reviewed */
export function Legal({ a, b, intro, sections }: { a: string; b: string; intro: string; sections: [string, string[]][] }) {
  return (
    <>
      <PageHead a={a} b={b} body={intro} />
      <section data-nav="light" className="bg-ivory text-ink">
        <div className="mx-auto w-full max-w-3xl px-5 py-20 md:px-10 md:py-24">
          <p className="rounded-xl bg-bone px-5 py-4 text-sm text-ink/70">
            Draft for review. This page will be checked before {SITE.name} opens in {SITE.opening}.
          </p>
          {sections.map(([h, ps]) => (
            <div key={h} className="mt-12">
              <h2 className="font-display text-2xl font-bold tracking-[-0.02em]">{h}</h2>
              {ps.map((p) => (
                <p key={p} className="mt-4 text-lg leading-relaxed text-ink/80">
                  {p}
                </p>
              ))}
            </div>
          ))}
          <p className="mt-12 text-lg leading-relaxed text-ink/80">
            Questions? Call us on{" "}
            <a href={`tel:${SITE.phone.tel}`} className="font-medium text-rind underline-offset-4 hover:underline">
              {SITE.phone.display}
            </a>
            , or write to us at {SITE.address.line1}, {SITE.address.city}.
          </p>
        </div>
      </section>
    </>
  );
}
