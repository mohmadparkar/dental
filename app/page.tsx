import Image from "next/image";
import { ArrowRightIcon, ArrowUpRightIcon, InstagramLogoIcon } from "@phosphor-icons/react/ssr";
import { Countdown, DoctorRail, SugarLandTime, HeroSlides, Logo, Mark, MelonChat, Motion, Nav, OpeningList, type Doctor, type Slide } from "./interactive";
import { HandoffHub } from "./handoff";
import { ArriveViz, DentistViz, EmergencyViz, HelloViz, LogViz, NeedViz, PlanViz, PrivateViz, RecoverViz } from "./visuals";

// Placeholder photography (Unsplash) for rooms and smiles — swap for the practice's own shoot before launch.
// Photos of the dentists and their work come from their Instagram accounts (public/team).
const u = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const SLIDES: Slide[] = [
  { src: "/hero/1-lady.jpg", alt: "Smiling patient in a calm, bright room" },
  { src: "/hero/2-man.jpg", alt: "Patient laughing in a warm, plant-filled room" },
  { src: "/hero/3-smile.jpg", alt: "Close-up of a healthy smile" },
  { src: "/hero/4-teeth.jpg", alt: "Close-up of a bright, natural smile" },
  { src: "/hero/5-teeth.jpg", alt: "Close-up of a smile with glossy lips" },
];

const RAIL: Doctor[] = [
  { name: "Dr. Jude Roy, DDS", role: "Dentist and co-founder", creds: "", img: "/team/dr-jude-roy.jpg" },
  { name: "Dr. Karmen Battikha, DDS", role: "Dentist and co-founder", creds: "", img: "/team/dr-karmen-battikha.jpg" },
  { name: "In the chair", role: "Dr. Roy treating a patient", creds: "", img: "/team/in-the-chair.jpg" },
  { name: "Both of us, in scrubs", role: "Dr. Roy and Dr. Battikha", creds: "", img: "/team/in-scrubs.jpg" },
];

const DENTISTS = [
  {
    name: "Dr. Jude Roy, DDS",
    img: "/team/dr-jude-roy.jpg",
    bio: "He knows the front desk as well as the chair. Between practising in Chennai and earning his DDS at Loma Linda, Dr. Roy spent nearly three years as a treatment coordinator in Toronto. He has completed additional implant training.",
    path: [
      ["Chennai, India", "Practised as a general dentist"],
      ["Boston University", "General dentistry preceptorship"],
      ["Toronto, Canada", "Treatment coordinator, nearly three years"],
      ["Loma Linda University", "Doctor of Dental Surgery, 2025"],
    ],
    instagram: "https://www.instagram.com/drjuderoydds/",
  },
  {
    name: "Dr. Karmen Battikha, DDS",
    img: "/team/dr-karmen-battikha.jpg",
    bio: "Full bio coming soon.",
    // from her public Instagram profile; confirm wording with Dr. Battikha
    path: [
      ["University of Jordan", "Doctor of Dental Surgery"],
      ["Loma Linda University", "Doctor of Dental Surgery, 2024"],
    ],
    instagram: "https://www.instagram.com/karmen_battikha_dds/",
  },
];

const GALLERY = [
  ["/team/in-the-chair.jpg", "In the chair", "Dr. Roy treating a patient"],
  ["/team/practice-lobby.jpg", "The waiting room", "Dr. Battikha in the lobby"],
  ["/team/intraoral-scan.jpg", "Digital impressions", "An intraoral scan, no goop"],
  ["/team/in-scrubs.jpg", "Two dentists", "Dr. Roy and Dr. Battikha"],
  ["/team/hands-on-course.jpg", "Still learning", "A hands-on course, side by side"],
  ["/team/loupes.jpg", "Up close", "Magnifying loupes for fine work"],
] as const;

const LANGS = "English · Español · தமிழ் · العربية";

export default function Home() {
  return (
    <>
      <Motion />
      <Nav />

      <main>
        <Hero />
        <Interlude top="Ready to feel" />
        <Chapter
          word={["Calm"]}
          img={u("1629909613654-28e377c37b09", 1600)}
          alt="A quiet treatment room with daylight"
          body="Tell Melon once that dentists make you nervous and, with your OK, the whole team knows before you arrive. You never have to explain it twice."
          cta={["Meet Melon", "#melon"]}
        />
        <Chapter
          light
          flip
          word={["Confi-", "dent"]}
          img="/hero/4-teeth.jpg"
          alt="Close-up of a bright, natural smile"
          body="You get your dentist's plan, the alternatives and an estimate in plain language, before anything starts."
          cta={["A visit, step by step", "#visit"]}
        />
        <Chapter
          word={["Cared", "for"]}
          img="/hero/2-man.jpg"
          alt="A patient laughing in a warm, plant-filled room"
          body="We send your dentist's aftercare instructions and check in on you. Anything worrying goes straight to our staff."
          cta={["Meet your dentists", "#dentists"]}
        />
        <Interlude
          top="Opening in Sugar Land"
          bottom="February 2027"
          extra={<OpeningFacts />}
        />
        <FramedFeature />
        <MeetMelon />
        <Visit />
        <Privacy />
        <Busywork />
        <Dentists />
        <Join />
      </main>

      <Footer />
    </>
  );
}

/* ================================================================== */

// recollia.ai heading voice: Poppins bold, tight, the second line faded
const H2 = "mask font-display text-[clamp(2.4rem,5vw,4.4rem)] leading-[1.02] font-bold tracking-[-0.04em]";

function Hero() {
  // one shared column split so nav, body and bottom strip line up on the same hairline
  const cols = "lg:grid-cols-[minmax(0,69fr)_minmax(0,31fr)]";
  return (
    <section id="hero" className="hero relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-16 lg:pt-[72px]">
      <div
        aria-hidden
        className="pointer-events-none absolute top-[72px] bottom-0 z-[1] hidden w-px bg-ivory/15 lg:block"
        style={{ left: "calc(2rem + (100% - 4rem) * .69)" }}
      />

      <HeroSlides slides={SLIDES} />

      <div className={`text-legible relative z-10 grid flex-1 grid-cols-[minmax(0,1fr)] px-5 md:px-8 ${cols}`}>
        {/* left: headline (photo is the backdrop) */}
        <div className="relative flex flex-col lg:pr-14">
          <div className="flex flex-1 flex-col justify-end pt-8 pb-10 max-lg:min-h-[58svh] lg:pt-12 lg:pb-12">
            <h1 className="sr-only">Dentistry that remembers you, and keeps it to itself.</h1>
            {/* brand type: Poppins bold, tight, the logo's voice; "remembers you" picks up the melon pink */}
            <div aria-hidden className="font-display text-[clamp(2.2rem,5.2vw,5.4rem)] leading-[1.02] font-bold tracking-[-0.045em]">
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                <span className="hero-in block" style={{ animationDelay: "260ms" }}>Dentistry that</span>
                <OpeningBadge className="max-lg:hidden" />
              </div>
              <span className="hero-in block sm:whitespace-nowrap" style={{ animationDelay: "340ms" }}>
                <span className="text-melon">remembers you,</span> and
              </span>
              <span className="hero-in block lg:whitespace-nowrap" style={{ animationDelay: "420ms" }}>
                keeps it to itself<span className="text-melon">.</span>
              </span>
            </div>
            <OpeningBadge className="mt-7 lg:hidden" />
          </div>
        </div>

        {/* right: the dentists */}
        <div className="flex flex-col justify-between gap-8 lg:pt-12 lg:pl-8">
          <p className="hero-in max-w-[18rem] text-base leading-snug font-medium text-ivory max-lg:hidden lg:text-[1.05rem]" style={{ animationDelay: "560ms" }}>
            Dr. Jude Roy and Dr. Karmen Battikha, with a private AI team that handles the busywork, so your dentists have time for you.
          </p>
          <div className="hero-in -mr-5 md:-mr-8" style={{ animationDelay: "700ms" }}>
            <DoctorRail doctors={RAIL} />
          </div>
        </div>
      </div>

      {/* bottom strip */}
      <div className="text-legible relative z-10 border-t border-ivory/15">
        <div className="grid grid-cols-2 gap-y-4 px-5 py-6 text-[0.8rem] leading-snug text-ivory md:px-8 lg:grid-cols-[minmax(0,20fr)_minmax(0,49fr)_minmax(0,31fr)] lg:py-6">
          <p>
            Opening
            <br />
            February 2027
          </p>
          <p>
            7215 New Territory Blvd
            <br />
            Sugar Land, TX 77479
          </p>
          <p className="max-lg:col-span-2 lg:pl-8">
            We speak
            <br />
            {LANGS}
          </p>
        </div>
      </div>
    </section>
  );
}

function OpeningBadge({ className = "" }: { className?: string }) {
  return (
    <a href="#join" className={`hero-in flex items-center gap-3 font-sans text-base font-normal tracking-normal ${className}`} style={{ animationDelay: "480ms" }}>
      <Mark size={46} />
      <span className="leading-tight">
        <span className="block text-[1.05rem] font-medium lg:text-[1.2rem]">Opening Feb 2027</span>
        <span className="flex items-center gap-1.5 text-[0.78rem] text-ivory/80 lg:text-[0.85rem]">
          Join the opening list <ArrowRightIcon size={14} weight="bold" aria-hidden />
        </span>
      </span>
    </a>
  );
}

/* ---------- chapters in the reference's visual language: gold lines, tracked caps,
   vertical words, a double gold frame. Our own touches: photos alternate sides and drift with scroll. ---------- */

const GoldLine = ({ className = "", d = 0 }: { className?: string; d?: number }) => (
  <span aria-hidden data-reveal="line-y" style={{ ["--d" as string]: `${d}ms` }} className={`block w-px bg-gold ${className}`} />
);

function Interlude({ top, bottom, extra }: { top: string; bottom?: string; extra?: React.ReactNode }) {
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

/* what "opening in Sugar Land" means: four flat fields of the brand's own colours, each sized to
   what it holds. The dentists are shown, the languages are spoken, the 24/7 is a live clock. */
function OpeningFacts() {
  const big = "font-display leading-[0.9] font-bold tracking-[-0.05em]";
  return (
    <div className="mt-16 grid w-full max-w-[1240px] gap-3 text-left lg:mt-[min(4rem,6svh)] lg:grid-cols-12 lg:grid-rows-[minmax(15rem,auto)_minmax(15rem,auto)] lg:gap-4">
      {/* two dentists: the pink field, their portraits rising from its floor */}
      <div data-reveal style={{ ["--d" as string]: "650ms" }} className="relative flex min-h-[30rem] flex-col overflow-hidden rounded-[28px] bg-melon p-7 text-white md:p-9 lg:col-span-5 lg:row-span-2">
        <p className={`${big} text-[clamp(6rem,11vw,9.5rem)]`}>2</p>
        <p className="font-display mt-2 text-2xl font-semibold tracking-[-0.02em]">dentists, one practice.</p>
        <div className="mt-auto grid grid-cols-2 gap-3 pt-8">
          {DENTISTS.map((d, k) => (
            <figure key={d.name} className={k ? "lg:translate-y-6" : ""}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-teal-950">
                <Image src={d.img} alt={`Portrait of ${d.name}`} fill sizes="(min-width:1024px) 18vw, 45vw" className="object-cover object-top" />
              </div>
              <figcaption className="mt-2.5 text-[0.95rem] leading-snug font-medium">{d.name.replace(", DDS", "")}</figcaption>
            </figure>
          ))}
        </div>
      </div>

      {/* four languages: said, not listed */}
      <div data-reveal style={{ ["--d" as string]: "740ms" }} className="flex min-h-[15rem] flex-col justify-between overflow-hidden rounded-[28px] bg-ivory p-7 text-ink md:p-9 lg:col-span-4">
        <p className="text-lg text-ink/70">Four languages at the front desk</p>
        {/* Tamil runs about twice as wide as the Latin words, so each greeting gets its own size to fit the field */}
        <p aria-hidden className={`cycle ${big} grid h-[1.35em] items-center text-[clamp(3.6rem,6.4vw,5.6rem)] text-teal-950`}>
          {(
            [
              ["Hello.", ""],
              ["Hola.", ""],
              ["வணக்கம்.", "text-[0.56em] tracking-[-0.02em]"],
              ["مرحبا.", "text-[0.9em] tracking-normal"],
            ] as const
          ).map(([w, size]) => (
            <span key={w} className={`[grid-area:1/1] whitespace-nowrap ${size}`}>
              {w}
            </span>
          ))}
        </p>
        <p className="text-lg leading-snug">English, Español, தமிழ் and العربية.</p>
      </div>

      {/* 24/7: the live time in Sugar Land */}
      <div data-reveal style={{ ["--d" as string]: "830ms" }} className="flex min-h-[15rem] flex-col justify-between rounded-[28px] bg-rind p-7 text-white md:p-9 lg:col-span-3">
        <p className="text-lg text-white/85">Melon, 24/7</p>
        <p className={`${big} text-[clamp(2.8rem,3.4vw,3.2rem)] lg:whitespace-nowrap`}>
          <SugarLandTime />
        </p>
      </div>

      {/* independent: the mark at full size */}
      <div data-reveal style={{ ["--d" as string]: "920ms" }} className="relative flex min-h-[15rem] items-end overflow-hidden rounded-[28px] bg-[#0f4a26] p-7 pt-32 md:p-9 lg:col-span-7">
        <div aria-hidden className="pointer-events-none absolute -top-8 -right-8 w-[9.5rem] md:-top-12 md:-right-12 md:w-auto">
          <span className="md:hidden"><Mark size={152} /></span>
          <span className="max-md:hidden"><Mark size={230} /></span>
        </div>
        <div className="relative max-w-[26rem] lg:max-w-[60%]">
          <p className={`${big} text-[clamp(3rem,4.4vw,4.2rem)]`}>Independent.</p>
          <p className="mt-4 text-lg leading-relaxed text-ivory/85">
            Watermelon Dental is owned by the dentists who will treat you.
          </p>
        </div>
      </div>
    </div>
  );
}

function Chapter({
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

/* a picture inside two concentric gold frames that draw themselves, then the photo opens from a band */
function FramedFeature() {
  // each frame draws clockwise from its top-left corner
  const frame = (inset: string, d: number) => (
    <span aria-hidden className={`pointer-events-none absolute ${inset}`}>
      <span data-reveal="line-x" style={{ ["--d" as string]: `${d}ms` }} className="absolute inset-x-0 top-0 h-px bg-gold/80" />
      <span data-reveal="line-y" style={{ ["--d" as string]: `${d + 150}ms` }} className="absolute inset-y-0 right-0 w-px bg-gold/80" />
      <span data-reveal="line-x" style={{ ["--d" as string]: `${d + 300}ms`, transformOrigin: "right" }} className="absolute inset-x-0 bottom-0 h-px bg-gold/80" />
      <span data-reveal="line-y" style={{ ["--d" as string]: `${d + 450}ms`, transformOrigin: "bottom" }} className="absolute inset-y-0 left-0 w-px bg-gold/80" />
    </span>
  );
  return (
    <section className="flex h-[100svh] min-h-[560px] items-center bg-teal-950 px-5 py-20 md:h-auto md:min-h-[85svh] md:px-10 md:py-20 lg:h-[100svh] lg:min-h-[640px] lg:py-[88px]">
      <div className="relative mx-auto flex h-full w-full max-w-[1180px] flex-col p-7 md:block md:h-auto md:p-10 lg:w-[min(1180px,calc((100svh-176px-5rem)*16/9+5rem))] lg:p-[min(2.5rem,4.5svh)]">
        {frame("inset-0", 0)}
        {frame("inset-3 md:inset-4", 250)}
        <div data-reveal="open" style={{ ["--d" as string]: "500ms" }} className="parallax relative min-h-0 flex-1 overflow-hidden md:aspect-[16/9] md:flex-none">
          <Image
            src={u("1629909615184-74f495363b67", 2000)}
            alt="A bright, modern treatment suite"
            fill
            sizes="(min-width:1024px) 1100px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
          <p className="font-display absolute right-5 bottom-5 left-5 text-[1.3rem] leading-tight font-bold tracking-[-0.02em] md:right-10 md:bottom-10 md:left-auto md:max-w-sm md:text-right md:text-[clamp(1.4rem,2.4vw,2.2rem)]">
            Coming soon to
            <br />
            <span className="text-melon">New Territory Blvd</span>
          </p>
        </div>
      </div>
    </section>
  );
}

/* Melon, drawn from the brand mascot: rind body, cream ring, pink face, a toothbrush and a wave */
function Melon({ className = "" }: { className?: string }) {
  const drop = (x: number, y: number) => `M${x} ${y - 32}c-12 11-21 23-21 37a21 21 0 0 0 42 0c0-14-9-26-21-37Z`;
  return (
    <svg viewBox="170 150 570 490" className={className} role="img" aria-label="Melon, the Watermelon Dental mascot">
      <ellipse cx="433" cy="622" rx="97" ry="10" fill="#000" opacity=".12" />
      <path d="M436 232c-2-18 1-34 5-48" stroke="#218E3E" strokeWidth="9" fill="none" strokeLinecap="round" />
      <circle cx="441" cy="169" r="13" fill="#FF4F6E" />
      <path d="M442 205c14-16 40-20 59 1-22 12-43 12-59-1Z" fill="#35C05A" />
      <rect x="249" y="347" width="34" height="63" rx="12" fill="#218E3E" />
      <rect x="584" y="347" width="34" height="63" rx="12" fill="#218E3E" />
      <circle cx="433" cy="402" r="170" fill="#218E3E" />
      <circle cx="433" cy="381" r="157" fill="#F3F9E3" />
      <circle cx="433" cy="377" r="140" fill="#FF4F6E" />
      <path d="M548 300a140 140 0 0 1-210 172 140 140 0 0 0 210-172Z" fill="#F24563" />
      <ellipse cx="374" cy="288" rx="48" ry="21" transform="rotate(-27 374 288)" fill="#FF8DA0" />
      <path d={drop(383, 375)} fill="#2B0F1A" />
      <path d={drop(484, 375)} fill="#2B0F1A" />
      <circle cx="378" cy="374" r="6" fill="#fff" />
      <circle cx="477" cy="374" r="6" fill="#fff" />
      <ellipse cx="340" cy="414" rx="22" ry="13" fill="#EC3A5C" />
      <ellipse cx="527" cy="414" rx="22" ry="13" fill="#EC3A5C" />
      <path d="M401 415h65c-9 18-20 28-33 28s-23-10-32-28Z" fill="#2B0F1A" />
      <path d="M408 418h51c-4 9-13 12-25 12s-21-3-26-12Z" fill="#fff" />
      <path d="M185 350 226 446" stroke="#35C05A" strokeWidth="11" strokeLinecap="round" />
      <rect x="192" y="338" width="17" height="38" rx="5" transform="rotate(-24 200 357)" fill="#FF4F6E" />
      <circle cx="230" cy="457" r="30" fill="#218E3E" />
      <g className="origin-[640px_280px] animate-[wave_2.4s_ease-in-out_infinite]">
        <circle cx="640" cy="280" r="30" fill="#218E3E" />
        <path d="M684 245c10 15 12 36 7 55M708 232c15 25 16 55 9 83" stroke="#5BAE6E" strokeWidth="6" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  );
}

function MeetMelon() {
  const promises = [
    "Always tells you it is an AI.",
    "Remembers only what you agree to share, like your language or that dentists make you nervous.",
    "Hands you to a person whenever you ask.",
  ];
  return (
    <section data-nav="light" id="melon" className="bg-ivory text-ink lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center">
      <div className="mx-auto grid w-full max-w-[1320px] gap-12 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-16 lg:py-0 lg:pt-[72px]">
        <div className="min-w-0">
          <h2 data-reveal="rise" className={H2}>
            <span>
              Meet Melon, <br />
              <span className="text-ink/35">the AI at our front desk.</span>
            </span>
          </h2>
          <p data-reveal style={{ ["--d" as string]: "150ms" }} className="mt-6 max-w-md text-lg leading-relaxed text-ink/70 lg:mt-[2.5svh]">
            Melon picks up at any hour, books your visit and sorts your paperwork. It is the face of a whole team of
            assistants working quietly behind the scenes.
          </p>
          <ul className="mt-8 space-y-4 lg:mt-[3svh] lg:space-y-[1.6svh]">
            {promises.map((p, k) => (
              <li key={p} data-reveal style={{ ["--d" as string]: `${250 + k * 90}ms` }} className="flex max-w-md gap-4 leading-relaxed">
                <svg width="14" height="18" viewBox="0 0 14 18" aria-hidden className="mt-1 shrink-0 text-melon">
                  <path d="M7 0C3 4.5 0 8.4 0 11.4a7 7 0 0 0 14 0C14 8.4 11 4.5 7 0Z" fill="currentColor" />
                </svg>
                {p}
              </li>
            ))}
          </ul>
        </div>
        <div className="relative min-w-0" data-reveal style={{ ["--d" as string]: "200ms" }}>
          <MelonChat mascot={<Melon className="bob block w-full" />} />
        </div>
      </div>
    </section>
  );
}

/* a step's number sits on the drawn track, its picture shows what happens */
const VISIT = [
  ["Say hello, any time", "Ask Melon a question at 9 on a Sunday night and get an answer, plus appointment times that suit you.", HelloViz],
  ["Arrive ready", "Fill in your forms at home. We check your insurance benefits ahead of time so there are fewer surprises at the desk.", ArriveViz],
  ["See your dentist", "Your dentist examines, decides and explains. An AI scribe drafts the notes; your dentist reviews and signs them.", DentistViz],
  ["Understand the plan", "You get your dentist's plan, the alternatives and an estimate in plain language before anything starts.", PlanViz],
  ["Recover with backup", "We send your dentist's aftercare instructions and check in on you. Anything worrying goes straight to our staff.", RecoverViz],
] as const;

// phones: a swipe row that lines up with the heading; laptops: a grid
const ROW =
  "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto overflow-y-hidden px-5 pb-2 [scrollbar-width:none] md:-mx-10 md:scroll-px-10 md:px-10 lg:mx-0 lg:grid lg:overflow-visible lg:px-0 lg:pb-0 [&::-webkit-scrollbar]:hidden";
const CELL = "w-[82vw] max-w-[21rem] shrink-0 snap-start lg:w-auto lg:max-w-none";

function SectionHead({ a, b, body, dark = true }: { a: string; b: string; body: string; dark?: boolean }) {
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
function Bracket({ cols, className = "" }: { cols: 2 | 3; className?: string }) {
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

function VisitCard({ k, big = false }: { k: number; big?: boolean }) {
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

function Visit() {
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

function Privacy() {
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
function Busywork() {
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

function Dentists() {
  return (
    <section data-nav="light" id="dentists" className="bg-ivory text-ink">
      <div className="mx-auto w-full max-w-[1320px] px-5 py-24 md:px-10 md:py-32 lg:py-28">
        <SectionHead dark={false} a="Two dentists," b="one practice." body="Watermelon Dental is independent and owned by the dentists who will treat you." />

        <div className="mt-14 space-y-16 lg:mt-20 lg:space-y-24">
          {DENTISTS.map((d, n) => (
            <article key={d.name} className="grid items-center gap-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-16">
              <div
                data-reveal="wipe"
                style={{ ["--cover" as string]: "var(--color-ivory)" }}
                className={`relative aspect-[4/5] w-full max-w-md overflow-hidden rounded-[22px] bg-teal-950 lg:max-w-none ${n % 2 ? "lg:order-2" : ""}`}
              >
                <Image src={d.img} alt={`Portrait of ${d.name}`} fill sizes="(min-width:1024px) 40vw, 90vw" className="object-cover object-top" />
                <span className="font-display absolute bottom-0 left-0 rounded-tr-2xl bg-ivory px-5 py-3 text-sm font-semibold text-ink">
                  Dentist and co-founder
                </span>
              </div>

              <div className="min-w-0">
                <h3 data-reveal style={{ ["--d" as string]: "80ms" }} className="font-display text-[clamp(2.2rem,3.8vw,3.4rem)] leading-[1.05] font-bold tracking-[-0.03em]">
                  {d.name}
                </h3>

                {/* the path here: a line that draws down through each stop */}
                <ol data-reveal="fade" className="journey relative mt-7 space-y-5 pl-8">
                  <span aria-hidden className="journey-line absolute top-1.5 bottom-1.5 left-[7px] w-px bg-gold/60" />
                  {d.path.map(([where, what], k) => (
                    <li key={where} className="relative">
                      <span
                        aria-hidden
                        className="journey-dot absolute top-1 -left-8 grid size-[15px] place-items-center rounded-full border-2 border-gold bg-ivory"
                        style={{ transitionDelay: `${400 + k * 280}ms` }}
                      >
                        {k === d.path.length - 1 && <span className="size-[5px] rounded-full bg-gold" />}
                      </span>
                      <p className="font-display font-semibold">{where}</p>
                      <p className="text-[0.95rem] text-ink/65">{what}</p>
                    </li>
                  ))}
                </ol>

                <p data-reveal style={{ ["--d" as string]: "200ms" }} className="mt-8 max-w-xl leading-relaxed text-ink/75">
                  {d.bio}
                </p>
                <a
                  href={d.instagram}
                  target="_blank"
                  rel="noreferrer"
                  data-reveal
                  style={{ ["--d" as string]: "260ms" }}
                  className="group mt-7 inline-flex items-center gap-3 rounded-sm border border-ink/40 px-6 py-3 text-sm font-medium tracking-[0.14em] uppercase transition-colors hover:bg-ink hover:text-ivory"
                >
                  <InstagramLogoIcon size={20} weight="duotone" aria-hidden />
                  Instagram
                  <ArrowUpRightIcon size={16} weight="bold" aria-hidden className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* from their own feeds: a slow strip, paused under the pointer */}
      <div className="overflow-hidden border-t border-ink/10 py-10 lg:py-14" aria-label="From the practice">
        <div className="marquee hover:[animation-play-state:paused]">
          {[...GALLERY, ...GALLERY].map(([src, t, cap], k) => (
            <figure key={k} aria-hidden={k >= GALLERY.length} className="w-[13rem] shrink-0 pr-3 md:w-[15rem]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-sand">
                <Image src={src} alt={cap} fill sizes="240px" className="object-cover" />
              </div>
              <figcaption className="mt-3 text-sm leading-snug">
                <span className="block font-medium">{t}</span>
                <span className="text-ink/55">{cap}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

/* the opening list as a ticket: a pink stub with the month and the countdown, a perforated
   tear line, then the details printed like fields and the one thing to do */
function Join() {
  const field = "text-xs font-medium tracking-[0.12em] text-ink/45 uppercase";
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
          {/* Melon, peeking over the edge */}
          <div aria-hidden className="absolute -top-[4.6rem] right-8 z-10 w-28 md:right-16 md:w-32">
            <Melon className="bob block w-full" />
          </div>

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
              <dl className="mt-7 grid gap-5 border-y border-ink/10 py-6 sm:grid-cols-3">
                <div>
                  <dt className={field}>Where</dt>
                  <dd className="mt-1.5 leading-snug">
                    <a
                      href="https://maps.google.com/?q=7215+New+Territory+Blvd,+Sugar+Land,+TX+77479"
                      target="_blank"
                      rel="noreferrer"
                      className="underline decoration-gold decoration-2 underline-offset-4 hover:text-rind"
                    >
                      7215 New Territory Blvd
                    </a>
                    <span className="block text-ink/60">Sugar Land, TX 77479</span>
                  </dd>
                </div>
                <div>
                  <dt className={field}>Opening</dt>
                  <dd className="mt-1.5 leading-snug">
                    February 2027
                    <span className="block text-ink/60">Booking opens first to the list</span>
                  </dd>
                </div>
                <div>
                  <dt className={field}>We speak</dt>
                  <dd className="mt-1.5 leading-snug">
                    English, Español
                    <span className="block text-ink/60">தமிழ், العربية</span>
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

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#082a15] pt-16 pb-28 lg:pb-10">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        {/* a last word from Melon */}
        <a
          href="#melon"
          data-reveal
          className="group flex flex-col gap-6 border-b border-ivory/15 pb-12 sm:flex-row sm:items-center sm:justify-between"
        >
          <span className="flex items-center gap-5">
            <Melon className="bob w-20 shrink-0 md:w-24" />
            <span>
              <span className="font-display block text-[clamp(1.5rem,3vw,2.4rem)] leading-tight font-bold tracking-[-0.03em]">
                Questions before we open?
              </span>
              <span className="text-ivory/65">Melon answers at any hour, and always tells you it&rsquo;s an AI.</span>
            </span>
          </span>
          <span className="inline-flex items-center gap-3 self-start rounded-sm border border-gold/70 px-6 py-3 text-sm font-medium tracking-[0.14em] uppercase transition-colors group-hover:bg-ivory group-hover:text-ink sm:self-auto">
            Talk to Melon <ArrowRightIcon size={18} weight="bold" aria-hidden />
          </span>
        </a>

        <div className="mt-12 grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div data-reveal>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/55">
              7215 New Territory Blvd, Sugar Land, TX 77479. Opening February 2027.
            </p>
          </div>
          {(
            [
              ["Practice", [["Meet Melon", "#melon"], ["A visit, step by step", "#visit"], ["Your privacy", "#privacy"], ["Your dentists", "#dentists"]]],
              ["Visit", [["Join the opening list", "#join"], ["Directions", "https://maps.google.com/?q=7215+New+Territory+Blvd,+Sugar+Land,+TX+77479"]]],
              ["Follow", [["Dr. Jude Roy", "https://www.instagram.com/drjuderoydds/"], ["Dr. Karmen Battikha", "https://www.instagram.com/karmen_battikha_dds/"]]],
            ] as [string, [string, string][]][]
          ).map(([h, links], k) => (
            <div key={h} data-reveal style={{ ["--d" as string]: `${(k + 1) * 90}ms` }}>
              <p className="text-sm font-medium text-gold">{h}</p>
              <ul className="mt-5 space-y-2.5 text-sm text-ivory/70">
                {links.map(([l, href]) => (
                  <li key={l}>
                    <a href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})} className="transition hover:text-ivory">
                      {l}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p data-reveal className="mt-14 max-w-2xl text-sm leading-relaxed text-ivory/50">
          Melon is an AI assistant and does not give medical advice. If you have severe swelling, trouble breathing or
          bleeding that will not stop, call 911.
        </p>
      </div>
      <p aria-hidden data-reveal="rise" className="mask font-display mt-12 text-center text-[16.5vw] leading-[0.8] font-bold tracking-[-0.06em] select-none">
        <span className="bg-gradient-to-b from-teal-400/50 to-transparent bg-clip-text text-transparent">watermelon</span>
      </p>
      <div data-reveal="fade" className="mx-auto mt-6 flex max-w-[1320px] flex-wrap justify-between gap-4 px-5 text-xs text-ivory/40 md:px-10">
        <span>© 2026 Watermelon Dental</span>
        <span className="flex gap-5">
          <a href="#" className="hover:text-ivory">Privacy</a>
          <a href="#" className="hover:text-ivory">Accessibility</a>
          <a href="#" className="hover:text-ivory">Terms</a>
        </span>
      </div>
    </footer>
  );
}
