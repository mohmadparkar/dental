import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { HandoffHub } from "../../handoff";
import { Crowns, H2, PageHead, still } from "../../ui";

export const metadata: Metadata = { title: "Technology" };

/* 3D X-ray, digital scanning, same-day crowns and the AI second look, then who decides and privacy.
   No equipment brands are named: the models are not final. */
export default function Technology() {
  const xray = still("royXray");
  const scan = still("royScan");
  const rows = [
    {
      a: "See what",
      b: "we see.",
      body: "A 3D X-ray shows your teeth, roots and jaw in three dimensions. Your dentist plans with the whole picture, and walks you through it on the screen, so you see exactly what they see.",
      img: xray,
    },
    {
      a: "Digital",
      b: "scanning.",
      body: "A small wand takes a 3D picture of your teeth in a few minutes. No trays of impression paste, and the scan is ready for planning straight away.",
      img: scan,
    },
  ];
  return (
    <>
      <PageHead a="Technology," b="kept quiet." body="Modern equipment that does its job and stays out of the way. Everything it shows, your dentist explains in plain words." img={xray} />

      <section data-nav="light" className="bg-ivory text-ink">
        <div className="mx-auto w-full max-w-[1320px] space-y-24 px-5 py-24 md:px-10 md:py-32">
          {rows.map((r, k) => (
            <div key={r.a} className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <div data-reveal="wipe" style={{ ["--cover" as string]: "var(--color-ivory)" }} className={`relative aspect-[4/3] overflow-hidden rounded-[22px] bg-sand ${k % 2 ? "lg:order-2" : ""}`}>
                <Image src={r.img.src} alt={r.img.alt} fill sizes="(min-width:1024px) 50vw, 100vw" className="scroll-zoom object-cover" />
              </div>
              <div>
                <h2 data-reveal="rise" className={H2}>
                  <span>
                    {r.a}
                    <br />
                    <span className="text-ink/35">{r.b}</span>
                  </span>
                </h2>
                <p data-reveal style={{ ["--d" as string]: "150ms" }} className="mt-6 max-w-md text-lg leading-relaxed text-ink/75">
                  {r.body}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Crowns />

      <section data-nav="light" className="bg-ivory text-ink">
        <div className="mx-auto grid w-full max-w-[1320px] items-center gap-10 px-5 py-24 md:px-10 md:py-32 lg:grid-cols-2 lg:gap-16">
          <h2 data-reveal="rise" className={H2}>
            <span>
              A second pair of eyes.
              <br />
              <span className="text-ink/35">The dentist makes the call.</span>
            </span>
          </h2>
          <div data-reveal style={{ ["--d" as string]: "150ms" }} className="space-y-4 text-lg leading-relaxed text-ink/75">
            <p>AI software looks over your X-rays alongside your dentist and points out areas worth a closer look.</p>
            <p>It is a second look, not a diagnosis. Your dentist checks every suggestion and decides what, if anything, needs doing.</p>
          </div>
        </div>
      </section>

      <section id="roles" className="relative overflow-hidden bg-teal-950">
        <div className="mx-auto w-full max-w-[1600px] px-5 py-24 md:px-10 md:py-32 lg:px-6 lg:py-28">
          <div className="mb-14 text-center lg:mb-10">
            <h2 data-reveal="rise" className={`${H2} max-sm:text-[8.2vw]`}>
              <span className="whitespace-nowrap">
                Who does what.
                <br />
                <span className="text-ivory/45">The care is all people.</span>
              </span>
            </h2>
            <p data-reveal style={{ ["--d" as string]: "200ms" }} className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-ivory/70">
              The assistant prepares and reminds. Your dentists diagnose, plan treatment and sign every note.
            </p>
          </div>
          <HandoffHub />
          <p className="mt-14 text-center">
            <Link href="/privacy" className="inline-flex items-center gap-2 font-medium text-ivory underline-offset-4 hover:underline">
              How we look after your records <ArrowRightIcon size={16} weight="bold" aria-hidden />
            </Link>
          </p>
        </div>
      </section>
    </>
  );
}
