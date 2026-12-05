import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { ComfortMenu, LanguageDisc } from "../../experience-parts";
import { Mark } from "../../interactive";
import { SITE } from "../../site";
import { Visit, still } from "../../ui";

export const metadata: Metadata = { title: "The Experience" };

/* Handbook part 03 and 06: the spa-style visit, the comfort options and what a visit looks like.
   The spa concept: rooms slide in one over the last, like walking through the practice. */

// until the spa detail stills are signed off, the rooms use the approved and generated stills we have
const ROOMS = [
  { name: "The reception", line: "Warm limestone, light oak and linen. A seat, a drink, no queue.", still: "hero" as const },
  { name: "The treatment room", line: "Daylight, a linen blanket and equipment tidied out of sight.", src: "/stills/crown-scan.webp", alt: "A treatment room with a patient relaxed under a linen blanket" },
  { name: "The consult desk", line: "Your plan on the screen, explained in plain words, with tea.", src: "/stills/crown-design.webp", alt: "A consult desk with a crown on screen, tea and white hydrangeas" },
  { name: "The lab", line: "Crowns made here in the practice, set into fluted oak.", src: "/stills/crown-print.webp", alt: "A small in-office printer set into fluted oak cabinetry" },
];

/* each room is a sticky card; the next one slides up and over it as you scroll */
function RoomWalk() {
  return (
    <section id="rooms" className="bg-teal-950">
      <div className="mx-auto w-full max-w-[1320px] px-5 pt-28 md:px-10 md:pt-36">
        <h2 data-reveal="rise" className="mask font-display text-[clamp(2.4rem,4vw,3.6rem)] leading-[1.02] font-bold tracking-[-0.04em]">
          <span>
            Walk through
            <br />
            <span className="text-ivory/50">the practice.</span>
          </span>
        </h2>
      </div>
      <div className="mx-auto w-full max-w-[1320px] px-5 pt-14 pb-28 md:px-10 md:pb-36">
        {ROOMS.map((r, k) => {
          const img = "still" in r && r.still ? still(r.still) : { src: r.src!, alt: r.alt! };
          return (
            <article
              key={r.name}
              className="sticky mb-10 overflow-hidden rounded-[22px] bg-teal-800 shadow-[0_-24px_48px_-24px_rgba(0,0,0,.6)] last:mb-0"
              style={{ top: `calc(5.5rem + ${k * 0.75}rem)` }}
            >
              {/* the photo fills the card; the card is never taller than the screen, so the words stay in view */}
              <div className="relative h-[calc(100svh-9rem)] max-h-[44rem] min-h-[18rem]">
                <Image src={img.src} alt={img.alt} fill sizes="(min-width:1320px) 1240px, 100vw" className="object-cover" />
                <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/65 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
                  <h3 className="font-display text-[clamp(1.6rem,3vw,2.6rem)] leading-tight font-bold tracking-[-0.03em]">{r.name}</h3>
                  <p className="mt-2 max-w-md text-lg text-ivory/90">{r.line}</p>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default function Experience() {
  const pics = [still("hero"), still("karmenPlan"), still("royScan")];
  return (
    <>
      {/* hero: a printed card with the rind's stripes, beside the room in the slice's shape */}
      <section className="bg-teal-950 px-3 pt-24 pb-3 md:pt-28">
        <div className="mx-auto grid max-w-[1600px] gap-3 lg:min-h-[calc(100svh-8rem)] lg:grid-cols-2">
          <div className="relative order-1 min-h-[48svh] overflow-hidden rounded-b-[50%_38%] bg-teal-800 lg:order-2 lg:min-h-0">
            <div className="xfade absolute inset-0">
              {pics.map((p, k) => (
                <Image key={k} src={p.src} alt={k ? "" : p.alt} fill priority={k === 0} sizes="(min-width:1024px) 50vw, 100vw" className="object-cover" />
              ))}
            </div>
          </div>
          <div className="relative z-10 order-2 -mt-6 flex flex-col overflow-hidden rounded-[22px] bg-ivory text-ink lg:order-1 lg:mt-0">
            <div aria-hidden className="flex h-10 md:h-14">
              {Array.from({ length: 40 }, (_, k) => (
                <span key={k} className={`h-full flex-1 ${k % 2 ? "bg-[#2f9a4f]" : "bg-rind"}`} />
              ))}
            </div>
            <div className="flex flex-1 flex-col items-center justify-center px-6 py-12 text-center md:px-12">
              <Mark size={72} />
              <h1 className="hero-in font-display mt-8 text-[clamp(2.4rem,4vw,3.8rem)] leading-[1.02] font-bold tracking-[-0.04em]" style={{ animationDelay: "120ms" }}>
                A visit that feels
                <br />
                like a day off.
              </h1>
              <p className="hero-in mt-5 max-w-[36ch] text-lg leading-relaxed text-ink/80" style={{ animationDelay: "240ms" }}>
                Warm stone, light oak and linen. One hour, planned around you, with the equipment tidy and out of sight.
              </p>
              <Link href="/#join" className="hero-in group mt-8 inline-flex h-14 items-center gap-3 rounded-sm bg-teal-950 px-7 font-medium text-ivory transition-colors hover:bg-rind" style={{ animationDelay: "360ms" }}>
                Join the opening list
                <ArrowRightIcon size={18} weight="bold" aria-hidden className="transition-transform group-hover:translate-x-1" />
              </Link>
              <nav aria-label="On this page" className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-[0.95rem] text-ink/75">
                <a href="#rooms" className="hover:text-ink hover:underline">The rooms</a>
                <a href="#comfort" className="hover:text-ink hover:underline">The comfort menu</a>
                <a href="#visit" className="hover:text-ink hover:underline">Your visit</a>
              </nav>
            </div>
          </div>
        </div>
      </section>

      <RoomWalk />

      {/* four languages */}
      <section id="languages" className="bg-[#0a3119]">
        <div className="mx-auto w-full max-w-[1320px] px-5 py-28 md:px-10 md:py-36">
          <LanguageDisc />
        </div>
      </section>

      {/* the comfort menu: tick what helps and it builds your visit card */}
      <section id="comfort" data-nav="light" className="bg-ivory text-ink">
        <div className="mx-auto w-full max-w-[1320px] px-5 py-28 md:px-10 md:py-36">
          <h2 data-reveal="rise" className="mask font-display text-[clamp(2.4rem,4vw,3.6rem)] leading-[1.02] font-bold tracking-[-0.04em]">
            <span>
              The comfort menu.
              <br />
              <span className="text-ink/45">Choose what helps.</span>
            </span>
          </h2>
          <div className="mt-16">
            <ComfortMenu />
          </div>
        </div>
      </section>

      <Visit />

      <section className="bg-melon text-white">
        <div className="mx-auto flex w-full max-w-[1320px] flex-col gap-8 px-5 py-20 md:flex-row md:items-center md:justify-between md:px-10 md:py-24">
          <div>
            <h2 className="font-display text-[clamp(2rem,3.4vw,3rem)] leading-[1.05] font-bold tracking-[-0.03em]">See you in {SITE.opening}.</h2>
            <p className="mt-3 max-w-md text-lg text-white/90">Join the opening list and we will email you when booking opens, before anyone else.</p>
          </div>
          <Link href="/#join" className="group inline-flex h-14 shrink-0 items-center gap-3 self-start rounded-sm bg-white px-7 font-medium text-ink transition-colors hover:bg-ivory md:self-auto">
            Join the opening list
            <ArrowRightIcon size={18} weight="bold" aria-hidden className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </section>
    </>
  );
}
