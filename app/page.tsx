import Image from "next/image";
import {
  BookingForm,
  Clock,
  DoctorRail,
  HeroSlides,
  Logo,
  Motion,
  Nav,
  Testimonials,
  Treatments,
  type Doctor,
  type Slide,
  type Review,
  type Treatment,
} from "./interactive";

// Placeholder photography (Unsplash) — swap for the clinic's own shoot before launch.
const u = (id: string, w = 1400) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

const SLIDES: Slide[] = [
  { src: "/hero/1-lady.jpg", alt: "Smiling patient in the studio lounge" },
  { src: "/hero/2-man.jpg", alt: "Patient laughing in a warm, plant-filled room" },
  { src: "/hero/3-smile.jpg", alt: "Close-up of a smile after porcelain veneers" },
  { src: "/hero/4-teeth.jpg", alt: "Close-up of a bright, natural smile" },
  { src: "/hero/5-teeth.jpg", alt: "Close-up of a smile with glossy lips" },
];

const DOCTORS: Doctor[] = [
  { name: "Dr. Elena Marsh", role: "Prosthodontist", creds: "DDS, MSc · 14 yrs · 2,100+ implants", img: u("1559839734-2b71ea197ec2", 600) },
  { name: "Dr. Arjun Mehta", role: "Implant surgeon", creds: "DMD, FICOI · Guided surgery lead", img: u("1612349317150-e413f6a5b16d", 600) },
  { name: "Dr. Sofia Reyes", role: "Orthodontist", creds: "DDS, MS Ortho · Clear aligner specialist", img: u("1594824476967-48c8b964273f", 600) },
  { name: "Dr. Marcus Hale", role: "Cosmetic dentist", creds: "DDS, AACD · Smile design & veneers", img: u("1622253692010-333f2da6031d", 600) },
];

const TREATMENTS: Treatment[] = [
  {
    title: "Preventive care",
    body: "Unhurried 60-minute check-ups with a hygienist and dentist together, low-dose digital X-rays and an intra-oral camera tour of your own mouth — so you see what we see.",
    from: "$145",
    time: "60 min",
    img: u("1607613009820-a29f7bb81c04"),
  },
  {
    title: "Dental implants",
    body: "3D-planned, guided placement for a single tooth or a full arch. Most patients leave the same day with a fixed temporary — no gaps, no removable plate.",
    from: "$3,200",
    time: "1–2 visits",
    img: u("1600170311833-c2cf5280ce49"),
  },
  {
    title: "Clear aligners",
    body: "Digitally mapped tray series with a preview of your final smile before you commit. Check-ins can be virtual, so treatment fits around your diary.",
    from: "$3,900",
    time: "4–14 months",
    img: u("1609840114035-3c981b782dfe"),
  },
  {
    title: "Veneers & smile design",
    body: "Porcelain veneers layered by our in-house ceramist. You test-drive the new smile as a mock-up first — shape, length and shade signed off together.",
    from: "$1,450 / tooth",
    time: "2–3 visits",
    img: u("1606811971618-4486d14f3f99"),
  },
  {
    title: "Whitening",
    body: "Sensitivity-managed in-chair whitening combined with custom take-home trays to keep results lasting years, not weeks.",
    from: "$395",
    time: "75 min",
    img: u("1606265752439-1f18756aa5fc"),
  },
  {
    title: "Emergency dentistry",
    body: "Toothache, chipped tooth or lost crown? We hold same-day slots every weekday and a clinician answers the out-of-hours line.",
    from: "$95",
    time: "Same day",
    img: u("1588776814546-daab30f310ce"),
  },
];

const REVIEWS: Review[] = [
  {
    quote: "I'd avoided the dentist for eight years. They walked me through everything on a screen, gave me headphones and a blanket — and I actually look forward to coming now.",
    name: "Hannah W.",
    tag: "Preventive care · Patient since 2022",
    img: u("1494790108377-be9c29b29330", 200),
  },
  {
    quote: "One morning appointment and I walked out with a fixed tooth where the gap was. Six months on, nobody can tell which one is the implant — including me.",
    name: "Daniel K.",
    tag: "Single implant · 2025",
    img: u("1507003211169-0a1dd7228f2d", 200),
  },
  {
    quote: "Seeing the 3D preview of my smile before starting aligners sold me. It looks exactly like the simulation. Worth every single check-in.",
    name: "Priya S.",
    tag: "Clear aligners · 9 months",
    img: u("1580489944761-15a19d654956", 200),
  },
  {
    quote: "The veneers are subtle, which is what I wanted. Dr. Hale obsessed over the shade more than I did. Honestly the most considered service I've had anywhere.",
    name: "Michael R.",
    tag: "Veneers · 6 teeth",
    img: u("1500648767791-00dcc994a43e", 200),
  },
];

const PLANS = [
  { name: "Essential", price: 29, note: "For healthy smiles", items: ["2 check-ups & hygiene visits", "All routine X-rays", "1 emergency exam", "10% off treatment"] },
  { name: "Complete", price: 49, note: "Most chosen", featured: true, items: ["Everything in Essential", "Annual whitening top-up", "Intra-oral scan & smile report", "15% off implants & aligners", "Priority booking"] },
  { name: "Family", price: 129, note: "Up to 4 people", items: ["Complete plan for each member", "Children's fissure sealants", "Shared priority line", "Free sports mouthguards"] },
];

const FAQ = [
  ["Do you take my insurance?", "We're in-network with most major PPO plans including Delta Dental, Cigna, MetLife, Aetna and Guardian, and we file claims for you. Not insured? Our membership plans cover routine care for a flat monthly fee."],
  ["I'm nervous about the dentist. Can you help?", "Most of our patients say the same. We offer a 'pause' signal, noise-cancelling headphones, weighted blankets and, when it's right for you, oral or IV sedation administered by a certified clinician."],
  ["How much will my treatment cost?", "You'll receive a written, itemised plan before anything starts — no surprises. We offer 0% financing for 12 months on treatment over $1,000."],
  ["Can I get an appointment quickly?", "New patients are typically seen within 3 working days, and we keep same-day slots for emergencies every weekday."],
  ["Is parking available?", "Yes — free, reserved patient parking directly beside the studio, plus a covered drop-off point."],
];

export default function Home() {
  return (
    <>
      <Motion />
      <Nav treatments={TREATMENTS.map(({ title, from }) => ({ title, from }))} />

      <main>
        <Hero />
        <Interlude top="Ready to feel" />
        <Chapter
          word={["Calm"]}
          img={u("1629909613654-28e377c37b09", 1600)}
          alt="A quiet treatment room with daylight"
          body="Longer appointments, a quiet room and a clinician who explains every step on screen. Nervous patients tell us it is the first visit they did not dread."
          cta={["The experience", "#experience"]}
        />
        <Chapter
          light
          flip
          word={["Confi-", "dent"]}
          img="/hero/4-teeth.jpg"
          alt="Close-up of a bright, natural smile"
          body="Veneers layered by hand, implants planned in 3D and aligners you preview before you start. Results that look like you, only well rested."
          cta={["See treatments", "#treatments"]}
        />
        <Chapter
          word={["Cared", "for"]}
          img="/hero/2-man.jpg"
          alt="A patient laughing in a warm, plant-filled room"
          body="A direct line to your clinician, check-ins that fit your diary and a written price before anything begins. Care that carries on long after the chair."
          cta={["Meet the specialists", "#specialists"]}
        />
        <Interlude top="Crafting confident smiles" bottom="in Austin since 2011" stats />
        <FramedFeature />

        {/* ---------------- TREATMENTS ---------------- */}
        <section data-nav="light" id="treatments" className="bg-ivory text-ink lg:h-[100svh] lg:min-h-[640px] lg:pt-[72px]">
          <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 lg:h-full lg:py-[min(3rem,5svh)]">
            <Treatments items={TREATMENTS}>
              <GoldLine className="mb-8 h-14 md:h-16 lg:mb-[2svh] lg:h-[4svh]" />
              <h2 data-reveal="rise" className="mask text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1.1] font-normal tracking-[0.08em] uppercase lg:text-[min(2.3rem,2.35vw,4.6svh)]">
                <span>
                  Every treatment, <br className="max-sm:hidden" />
                  <span className="font-semibold">considered.</span>
                </span>
              </h2>
              <p data-reveal style={{ ["--d" as string]: "120ms" }} className="mt-5 max-w-sm leading-relaxed text-ink/65 lg:mt-[2svh]">
                Every plan is designed in-house by a specialist and priced in writing before you begin.
              </p>
            </Treatments>
          </div>
        </section>

        <Experience />
        <Technology />

        {/* ---------------- SPECIALISTS ---------------- */}
        <section data-nav="light" id="specialists" className="bg-ivory text-ink lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center">
          <div className="mx-auto w-full max-w-[1320px] px-5 py-24 md:px-10 md:py-36 lg:py-28">
            <div className="mb-14 lg:mb-[4svh] flex flex-wrap items-end justify-between gap-6">
              <div>
                <GoldLine className="mb-8 h-14 md:h-16 lg:mb-[2.5svh] lg:h-[5svh]" />
                <h2 data-reveal="rise" className="mask text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1.1] font-normal tracking-[0.08em] uppercase">
                  <span>Specialists, <br /><span className="font-semibold">not generalists.</span></span>
                </h2>
              </div>
              <p data-reveal style={{ ["--d" as string]: "250ms" }} className="max-w-sm leading-relaxed text-ink/65">
                Four board-certified specialists under one roof — so your implant, aligner or veneer case never gets
                referred out.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-6">
              {DOCTORS.map((d, n) => (
                <article key={d.name} data-reveal style={{ ["--d" as string]: `${n * 90}ms` }} className="group">
                  <div data-reveal="wipe" style={{ ["--d" as string]: `${n * 120}ms`, ["--cover" as string]: "var(--color-ivory)" }} className="relative aspect-[3/4] overflow-hidden bg-sand lg:aspect-auto lg:h-[min(40svh,26rem)]">
                    <Image
                      src={d.img}
                      alt={`${d.name}, ${d.role}`}
                      fill
                      sizes="(min-width:1024px) 25vw, 50vw"
                      className="mono object-cover group-hover:scale-[1.04]"
                    />
                    <span className="absolute top-4 left-4 rounded-sm bg-ivory/85 px-3 py-1 text-[0.7rem] backdrop-blur">
                      {d.role}
                    </span>
                  </div>
                  <h3 className="mt-5 text-xl tracking-tight lg:mt-[1.6svh]">{d.name}</h3>
                  <p className="mt-1 text-sm text-ink/55">{d.creds}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- STORIES ---------------- */}
        <section id="stories" className="relative overflow-hidden bg-teal-950 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center">
          <div className="mx-auto w-full max-w-[1320px] px-5 py-24 md:px-10 md:py-36 lg:py-28">
            <div data-reveal className="mb-14 lg:mb-[5svh] flex flex-wrap items-center justify-between gap-6 border-b border-gold/25 pb-8">
              <div className="flex items-center gap-6 text-sm text-ivory/70">
                <span>
                  <b className="text-xl font-medium text-ivory">4.9</b> Google · 1,240 reviews
                </span>
                <span className="h-4 w-px bg-ivory/20" />
                <span>
                  <b className="text-xl font-medium text-ivory">5.0</b> Healthgrades
                </span>
              </div>
            </div>
            <div data-reveal style={{ ["--d" as string]: "200ms" }}>
              <Testimonials items={REVIEWS} />
            </div>
          </div>
        </section>

        <Pricing />

        {/* ---------------- FAQ ---------------- */}
        <section data-nav="light" id="faq" className="bg-ivory text-ink lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center">
          <div className="mx-auto grid w-full max-w-[1320px] gap-12 px-5 py-24 md:px-10 md:py-36 lg:grid-cols-[0.8fr_1.2fr] lg:py-28">
            <div>
              <GoldLine className="mb-8 h-14 md:h-16 lg:mb-[2.5svh] lg:h-[5svh]" />
              <h2 data-reveal="rise" className="mask text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1.1] font-normal tracking-[0.08em] uppercase">
                <span>Good to <br /><span className="font-semibold">know.</span></span>
              </h2>
              <p className="mt-6 max-w-xs text-ink/60">
                Something else on your mind? Call us on{" "}
                <a href="tel:+15125550142" className="text-ink underline underline-offset-4">
                  (512) 555-0142
                </a>
                .
              </p>
            </div>
            <div className="border-t border-ink/15">
              {FAQ.map(([q, a], k) => (
                <details key={q} name="faq" className="group border-b border-ink/15" data-reveal style={{ ["--d" as string]: `${k * 80}ms` }}>
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg tracking-tight md:text-xl lg:py-[min(1.5rem,2.4svh)]">
                    {q}
                    <span className="faq-plus grid size-9 shrink-0 place-items-center rounded-sm border border-ink/20 text-lg transition-transform duration-500">
                      +
                    </span>
                  </summary>
                  <p className="faq-body max-w-2xl pb-7 leading-relaxed text-ink/65">{a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <Booking />
      </main>

      <Footer />
    </>
  );
}

/* ================================================================== */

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

      {/* body */}
      <div className={`text-legible relative z-10 grid flex-1 grid-cols-[minmax(0,1fr)] px-5 md:px-8 ${cols}`}>
        {/* left: headline (photo is the backdrop) */}
        <div className="relative flex flex-col lg:pr-14">
          <div className="flex flex-1 flex-col justify-end pt-8 pb-10 max-lg:min-h-[58svh] lg:pt-12 lg:pb-12">
            {/* badge sits between title lines, so the heading is given to screen readers whole */}
            <h1 className="sr-only">Total Oral Wellness &amp; Aesthetic Dentistry Services</h1>
            <div className="text-[clamp(2.1rem,5vw,5.6rem)] leading-[1.06] font-normal tracking-[-0.035em] lg:leading-[1.02]">
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                <span aria-hidden className="hero-in block" style={{ animationDelay: "260ms" }}>Total Oral</span>
                <ReviewBadge className="max-lg:hidden" />
              </div>
              <span aria-hidden className="hero-in block sm:whitespace-nowrap lg:pl-[1.6em]" style={{ animationDelay: "340ms" }}>
                Wellness &amp; Aesthetic
              </span>
              <span aria-hidden className="hero-in block lg:whitespace-nowrap" style={{ animationDelay: "420ms" }}>Dentistry Services</span>
            </div>
            {/* on phones the badge sits under the whole title instead of splitting it */}
            <ReviewBadge className="mt-7 lg:hidden" />
          </div>


        </div>

        {/* right: specialists */}
        <div className="flex flex-col justify-between gap-8 lg:pt-12 lg:pl-8">
          <p className="hero-in max-w-[18rem] text-base leading-snug font-medium text-ivory max-lg:hidden lg:text-[1.05rem]" style={{ animationDelay: "560ms" }}>
            Choose from our team of highly skilled, experienced specialists.
          </p>
          <div className="hero-in -mr-5 md:-mr-8" style={{ animationDelay: "700ms" }}>
            <DoctorRail doctors={DOCTORS} />
          </div>
        </div>
      </div>

      {/* bottom strip */}
      <div className="text-legible relative z-10 border-t border-ivory/15">
        <div className="grid grid-cols-2 gap-y-4 px-5 py-6 text-[0.8rem] leading-snug text-ivory md:px-8 lg:grid-cols-[minmax(0,20fr)_minmax(0,49fr)_minmax(0,31fr)] lg:py-6">
          <p>
            Best Cosmetic Practice
            <br />
            2025
          </p>
          <p>
            Austin, Texas
            <br />
            <Clock />
          </p>
          <p className="max-lg:hidden lg:pl-8">
            Advanced Dental
            <br />
            Technologies
          </p>
        </div>
      </div>
    </section>
  );
}

function ReviewBadge({ className = "" }: { className?: string }) {
  return (
    <a
      href="#stories"
      aria-label="Rated 4.9 from over 1,240 Google reviews"
      className={`hero-in flex items-center gap-3 text-base tracking-normal ${className}`}
      style={{ animationDelay: "480ms" }}
    >
      <span className="flex -space-x-3">
        {REVIEWS.slice(0, 3).map((r) => (
          <span key={r.name} className="relative size-11 overflow-hidden rounded-full ring-2 ring-teal-950/80 lg:size-12">
            <Image src={r.img} alt="" fill sizes="48px" className="object-cover" />
          </span>
        ))}
      </span>
      <span className="leading-tight">
        <span className="block text-[1.05rem] font-medium lg:text-[1.2rem]">1,240+</span>
        <span className="flex items-center gap-1.5 text-[0.78rem] text-ivory/80 lg:text-[0.85rem]">
          <span className="tracking-[0.12em] text-[#f3c76f]">★★★★★</span> Google reviews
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

function Interlude({ top, bottom, stats = false }: { top: string; bottom?: string; stats?: boolean }) {
  return (
    <section data-late className="flex min-h-[85svh] flex-col items-center justify-center bg-teal-950 px-5 py-24 text-center lg:min-h-[100svh] lg:pt-[72px]">
      <GoldLine className="h-28 md:h-[min(10rem,16svh)]" />
      <p className="my-10 text-[clamp(1.6rem,4.2vw,4rem)] leading-[1.1] tracking-[0.08em] uppercase md:tracking-[0.12em] lg:my-[min(3rem,5svh)]">
        <span className="mask" data-reveal="rise" style={{ ["--d" as string]: "250ms" }}>
          <span>
            {top}
            {!bottom && "…"}
          </span>
        </span>
        {bottom && (
          <span className="mask" data-reveal="rise" style={{ ["--d" as string]: "380ms" }}>
            <span className="font-semibold">{bottom}</span>
          </span>
        )}
      </p>
      <GoldLine className="h-28 md:h-[min(10rem,16svh)]" d={500} />
      {stats && (
        <dl className="mt-16 grid w-full max-w-3xl grid-cols-2 gap-y-10 md:grid-cols-4 lg:mt-[min(4rem,6svh)]">
          {[
            ["15", "", "years in Austin"],
            ["12", "k+", "smiles restored"],
            ["4.9", "", "average rating"],
            ["98", "%", "would recommend"],
          ].map(([n, suf, label], k) => (
            <div key={label} data-reveal style={{ ["--d" as string]: `${650 + k * 90}ms` }}>
              <dt className="sr-only">{label}</dt>
              <dd className="text-[clamp(2.2rem,3.6vw,3rem)] leading-none tracking-[-0.03em]">
                <span data-count={n}>{n}</span>
                <span className="text-mint">{suf}</span>
              </dd>
              <dd className="mt-2 text-sm text-ivory/70">{label}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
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
          className={`parallax relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-[calc(100svh-72px-min(10rem,14svh))] ${flip ? "lg:order-2" : ""}`}
        >
          <Image src={img} alt={alt} fill sizes="(min-width:1024px) 58vw, 100vw" className="object-cover" />
        </div>
        <div className="flex flex-col items-center text-center">
          <h2
            data-reveal="slide"
            style={{ ["--d" as string]: "200ms" }}
            className="text-[min(11vw,6.8rem)] leading-[0.9] font-semibold tracking-[0.04em] whitespace-nowrap uppercase lg:text-[min(6.8rem,6vw,10svh)] lg:whitespace-normal lg:[writing-mode:vertical-rl]"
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
            <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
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
            alt="Inside the studio: a bright treatment suite"
            fill
            sizes="(min-width:1024px) 1100px, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/5 to-transparent" />
          <p className="absolute right-5 bottom-5 left-5 text-[1rem] leading-snug tracking-[0.1em] uppercase md:right-10 md:bottom-10 md:left-auto md:max-w-sm md:text-right md:text-[clamp(1.1rem,2vw,1.6rem)]">
            Inside the studio
            <br />
            on Rosewood Avenue
          </p>
        </div>
      </div>
    </section>
  );
}

function Experience() {
  const steps = [
    ["Welcome & listen", "20 min", "A coffee, a quiet room and a conversation about what you want from your smile — before anyone picks up an instrument."],
    ["3D scan & smile design", "30 min", "Radiation-light CBCT and an intra-oral scan build a digital twin of your mouth. You'll see your future smile on screen."],
    ["Your written plan", "Same day", "Clear options, honest timelines and a fixed, itemised price. Take it home, think it over — no pressure, ever."],
    ["Care that continues", "Lifelong", "Aftercare check-ins, a direct line to your clinician and reminders tuned to you, not to a sales calendar."],
  ];
  return (
    <section id="experience" className="relative overflow-hidden bg-teal-950 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center">
      <div className="relative z-10 mx-auto w-full max-w-[1320px] px-5 py-24 md:px-10 md:py-36 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <div>
            <GoldLine className="mb-8 h-14 md:h-16 lg:mb-[2.5svh] lg:h-[5svh]" />
            <h2 data-reveal="rise" className="mask text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1.1] font-normal tracking-[0.08em] uppercase">
              <span>Your first visit,
              <br />
              <span className="font-semibold">step by step.</span></span>
            </h2>
          </div>
          <p data-reveal style={{ ["--d" as string]: "250ms" }} className="max-w-md leading-relaxed text-ivory/80 lg:justify-self-end">
            Ninety minutes that replace anxiety with clarity. Most new patients tell us it&rsquo;s the first time a
            dentist has truly explained things.
          </p>
        </div>

        <ol className="mt-16 grid gap-4 md:grid-cols-2 lg:mt-[5svh] lg:grid-cols-4">
          {steps.map(([t, time, body], k) => (
            <li
              key={t}
              data-reveal
              style={{ ["--d" as string]: `${k * 110}ms` }}
              className="group relative flex min-h-[300px] flex-col border border-gold/30 bg-white/[0.03] p-7 transition-[transform,background-color] duration-500 ease-out-expo hover:-translate-y-1.5 hover:bg-white/[0.06] lg:h-[min(19rem,32svh)] lg:min-h-0 lg:p-[min(1.75rem,2.8svh)]"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="text-3xl font-semibold tracking-[0.04em] text-mint">0{k + 1}</span>
                <span className="rounded-sm border border-ivory/20 px-3 py-1 text-xs text-ivory/75">{time}</span>
              </div>
              <h3 className="mt-auto pt-12 text-2xl tracking-tight lg:pt-0">{t}</h3>
              <p className="mt-3 text-[0.94rem] leading-relaxed text-ivory/70">{body}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-gold/20 pt-8 text-sm text-ivory/75 lg:mt-[4svh] lg:pt-[3svh]">
          {["Noise-cancelling headphones", "Weighted blankets", "Netflix on the ceiling", "Warm towels", "Sedation on request"].map((c) => (
            <span key={c} className="rounded-sm border border-ivory/20 px-3 py-1">{c}</span>
          ))}
        </div>
      </div>
    </section>
  );
}

function Technology() {
  const tech = [
    ["3D CBCT imaging", "Full 3D view of bone and nerves at a fraction of conventional radiation — so implants are planned to the millimetre.", u("1600170311833-c2cf5280ce49", 900)],
    ["Digital diagnostics", "AI-assisted radiograph reading highlights early decay we'd otherwise only spot months later.", u("1588776814546-1ffcf47267a5", 900)],
    ["Microscope dentistry", "Root canals and fine margins performed under 25× magnification for restorations that fit and last.", u("1588776813677-77aaf5595b83", 900)],
  ];
  return (
    <section className="relative overflow-hidden bg-[#072622] lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center">
      <span
        aria-hidden
        className="vertical pointer-events-none absolute top-0 right-[-1.5vw] hidden text-[13vw] leading-none font-semibold tracking-[-0.02em] text-ivory/[0.045] select-none lg:block"
      >
        PRECISION
      </span>
      <div className="relative mx-auto w-full max-w-[1320px] px-5 py-24 md:px-10 md:py-36 lg:py-28">
        <div className="max-w-2xl">
          <GoldLine className="mb-8 h-14 md:h-16 lg:mb-[2.5svh] lg:h-[5svh]" />
          <h2 data-reveal="rise" className="mask text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1.1] font-normal tracking-[0.08em] uppercase">
            <span>Seen in 3D.
            <br />
            <span className="font-semibold">Placed with precision.</span></span>
          </h2>
        </div>
        <div className="mt-16 grid gap-px overflow-hidden border border-gold/20 bg-gold/20 md:grid-cols-3 lg:mt-[5svh] lg:mr-[10vw]">
          {tech.map(([t, body, img], k) => (
            <article key={t} data-reveal style={{ ["--d" as string]: `${k * 110}ms` }} className="group bg-[#072622] p-6 md:p-8 lg:p-[min(2rem,3svh)]">
              <div data-reveal="wipe" style={{ ["--d" as string]: `${k * 140}ms`, ["--cover" as string]: "#072622" }} className="parallax relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:h-[min(16rem,24svh)]">
                <Image src={img} alt={t} fill sizes="(min-width:768px) 30vw, 100vw" className="mono object-cover group-hover:scale-105" />
              </div>
              <h3 className="mt-7 text-xl tracking-tight lg:mt-[2.4svh]">{t}</h3>
              <p className="mt-3 text-[0.94rem] leading-relaxed text-ivory/60">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Pricing() {
  return (
    <section data-nav="light" id="pricing" className="bg-ivory text-ink lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center">
      <div className="mx-auto w-full max-w-[1320px] px-5 py-24 md:px-10 md:py-36 lg:py-28">
        <div className="mb-14 lg:mb-[4svh] grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <GoldLine className="mb-8 h-14 md:h-16 lg:mb-[2.5svh] lg:h-[5svh]" />
            <h2 data-reveal="rise" className="mask text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1.1] font-normal tracking-[0.08em] uppercase">
              <span>Clear fees. <br /><span className="font-semibold">No surprises.</span></span>
            </h2>
          </div>
          <p data-reveal style={{ ["--d" as string]: "250ms" }} className="max-w-sm leading-relaxed text-ink/65">
            No insurance? Our in-house plans cover routine care for one monthly fee. In-network with most PPOs, and
            0% financing on treatment over $1,000.
          </p>
        </div>
        <div className="grid gap-4 lg:grid-cols-3">
          {PLANS.map((p, k) => (
            <article
              key={p.name}
              data-reveal
              style={{ ["--d" as string]: `${k * 100}ms` }}
              className={`flex flex-col p-8 md:p-10 lg:p-[min(2.5rem,3.4svh)] ${
                p.featured ? "relative overflow-hidden bg-teal-950 text-ivory" : "border border-ink/15 bg-white/50"
              }`}
            >
              <div className="relative z-10 flex items-center justify-between">
                <h3 className="text-xl tracking-tight">{p.name}</h3>
                <span className={`rounded-sm px-3 py-1 text-xs ${p.featured ? "bg-ivory text-teal-800" : "border border-ink/15 text-ink/60"}`}>
                  {p.note}
                </span>
              </div>
              <p className="relative z-10 mt-10 flex items-baseline gap-1 lg:mt-[2.6svh]">
                <span className="text-6xl tracking-[-0.04em] lg:text-[min(3.75rem,6.5svh)]">${p.price}</span>
                <span className={p.featured ? "text-ivory/70" : "text-ink/50"}>/ month</span>
              </p>
              <ul className={`relative z-10 mt-8 flex-1 space-y-3 border-t pt-8 text-[0.95rem] lg:mt-[2.4svh] lg:space-y-[1.1svh] lg:pt-[2.4svh] ${p.featured ? "border-ivory/20" : "border-ink/12"}`}>
                {p.items.map((i) => (
                  <li key={i} className="flex gap-3">
                    <span className={p.featured ? "text-mint" : "text-teal"}>✓</span>
                    {i}
                  </li>
                ))}
              </ul>
              <a
                href="#book"
                className={`relative z-10 mt-10 rounded-sm border py-3.5 text-center text-sm font-medium tracking-[0.14em] uppercase transition lg:mt-[2.8svh] ${
                  p.featured ? "border-gold/70 hover:bg-ivory hover:text-ink" : "border-ink/40 hover:bg-ink hover:text-ivory"
                }`}
              >
                Join {p.name}
              </a>
            </article>
          ))}
        </div>
        <p data-reveal className="mt-10 text-center text-sm text-ink/50 lg:mt-[3svh]">
          In-network: Delta Dental · Cigna · MetLife · Aetna · Guardian · United Concordia
        </p>
      </div>
    </section>
  );
}

function Booking() {
  return (
    <section id="book" className="bg-teal-950 lg:flex lg:min-h-[100svh] lg:flex-col lg:justify-center">
      <div className="mx-auto w-full max-w-[1320px] px-5 py-24 md:px-10 md:py-36 lg:py-28">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <GoldLine className="mb-8 h-14 md:h-16 lg:mb-[2.5svh] lg:h-[5svh]" />
            <h2 data-reveal="rise" className="mask text-[clamp(1.9rem,3.6vw,3.4rem)] leading-[1.1] font-normal tracking-[0.08em] uppercase">
              <span>Your new smile starts
              <br />
              <span className="font-semibold">with a conversation.</span></span>
            </h2>
          </div>
          <p data-reveal style={{ ["--d" as string]: "250ms" }} className="max-w-sm text-lg leading-relaxed text-ivory lg:pb-3">
            New patients are usually seen within three working days. Prefer to talk first? A real person answers,
            every time.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:mt-[4svh] lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* left: the studio and how to reach it */}
          <div className="flex flex-col gap-6">
            <div data-reveal="wipe" className="parallax relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:flex-1">
              <Image
                src={u("1629909615184-74f495363b67", 1200)}
                alt="A treatment room at the studio, lit by daylight"
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="object-cover"
              />
            </div>
            <dl data-reveal style={{ ["--d" as string]: "80ms" }} className="grid grid-cols-2 gap-x-6 gap-y-7 bg-ivory/[0.06] p-7 md:p-8 lg:gap-y-[2svh] lg:p-[min(2rem,3svh)]">
              <div className="col-span-2">
                <dt className="text-sm text-ivory/65">Call the studio</dt>
                <dd className="mt-1">
                  <a href="tel:+15125550142" className="text-[1.9rem] leading-tight tracking-tight tabular-nums hover:text-mint">
                    (512) 555-0142
                  </a>
                  <span className="mt-1 block text-sm text-ivory/65">Clinician on call 24/7 for emergencies</span>
                </dd>
              </div>
              <div>
                <dt className="text-sm text-ivory/65">Studio</dt>
                <dd className="mt-1.5 leading-relaxed">
                  1180 Rosewood Ave
                  <br />
                  Austin, TX 78702
                </dd>
              </div>
              <div>
                <dt className="text-sm text-ivory/65">Hours</dt>
                <dd className="mt-1.5 leading-relaxed tabular-nums">
                  Mon–Fri 8:00–18:00
                  <br />
                  Sat 9:00–14:00
                </dd>
              </div>
            </dl>
          </div>

          {/* right: the request */}
          <div data-reveal style={{ ["--d" as string]: "140ms" }}>
            <BookingForm
              treatments={[
                { title: "Check-up", from: "$145" },
                { title: "Implants", from: "$3,200" },
                { title: "Aligners", from: "$3,900" },
                { title: "Veneers", from: "$1,450" },
                { title: "Whitening", from: "$395" },
                { title: "Emergency", from: "$95" },
              ]}
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#031210] pt-20 pb-28 lg:pb-10">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div data-reveal>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/55">
              Specialist-led dentistry in East Austin. Implants, aligners, cosmetic and family care since 2011.
            </p>
          </div>
          {[
            ["Treatments", ["Preventive care", "Dental implants", "Clear aligners", "Veneers", "Whitening"]],
            ["Studio", ["Our specialists", "Technology", "Membership", "Patient stories"]],
            ["Connect", ["Instagram", "Google reviews", "hello@aureliadental.com", "(512) 555-0142"]],
          ].map(([h, links], k) => (
            <div key={h as string} data-reveal style={{ ["--d" as string]: `${(k + 1) * 90}ms` }}>
              <p className="text-sm font-medium text-gold">{h}</p>
              <ul className="mt-5 space-y-2.5 text-sm text-ivory/70">
                {(links as string[]).map((l) => (
                  <li key={l}>
                    <a href="#" className="transition hover:text-ivory">{l}</a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      <p aria-hidden data-reveal="rise" className="mask mt-16 text-center text-[24vw] leading-[0.8] font-medium tracking-[-0.06em] select-none">
        <span className="bg-gradient-to-b from-teal-400/60 to-transparent bg-clip-text text-transparent">Aurelia</span>
      </p>
      <div data-reveal="fade" className="mx-auto mt-6 flex max-w-[1320px] flex-wrap justify-between gap-4 px-5 text-xs text-ivory/40 md:px-10">
        <span>© 2026 Aurelia Dental Studio</span>
        <span className="flex gap-5">
          <a href="#" className="hover:text-ivory">Privacy</a>
          <a href="#" className="hover:text-ivory">Accessibility</a>
          <a href="#" className="hover:text-ivory">Terms</a>
        </span>
      </div>
    </footer>
  );
}
