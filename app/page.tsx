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
        <Marquee />
        <Philosophy />

        {/* ---------------- TREATMENTS ---------------- */}
        <section data-nav="light" id="treatments" className="bg-ivory text-ink">
          <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 md:py-36">
            <div className="mb-14 grid gap-6 md:mb-20 md:grid-cols-[1fr_auto] md:items-end">
              <div data-reveal>
                <h2 className="text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.95] tracking-[-0.04em]">
                  Every treatment, <br className="max-sm:hidden" />
                  <span className="serif-i text-teal">considered.</span>
                </h2>
              </div>
              <p data-reveal style={{ ["--d" as string]: "120ms" }} className="max-w-sm leading-relaxed text-ink/65">
                From a first check-up to a full-arch restoration, every plan is designed in-house by a specialist and
                priced in writing before you begin.
              </p>
            </div>
            <Treatments items={TREATMENTS} />
          </div>
        </section>

        <Experience />
        <Technology />

        {/* ---------------- SPECIALISTS ---------------- */}
        <section data-nav="light" id="specialists" className="bg-bone text-ink">
          <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 md:py-36">
            <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
              <h2 data-reveal className="text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.95] tracking-[-0.04em]">
                Specialists, <span className="serif-i text-teal">not generalists.</span>
              </h2>
              <p data-reveal className="max-w-sm leading-relaxed text-ink/65">
                Four board-certified specialists under one roof — so your implant, aligner or veneer case never gets
                referred out.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-6">
              {DOCTORS.map((d, n) => (
                <article key={d.name} data-reveal style={{ ["--d" as string]: `${n * 90}ms` }} className="group">
                  <div className="relative aspect-[3/4] overflow-hidden rounded-[22px] bg-sand">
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
                  <h3 className="mt-5 text-xl tracking-tight">{d.name}</h3>
                  <p className="mt-1 text-sm text-ink/55">{d.creds}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ---------------- STORIES ---------------- */}
        <section id="stories" className="relative overflow-hidden bg-espresso">
          <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 md:py-36">
            <div className="mb-14 flex flex-wrap items-center justify-between gap-6 border-b border-gold/25 pb-8">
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
            <Testimonials items={REVIEWS} />
          </div>
        </section>

        <Pricing />

        {/* ---------------- FAQ ---------------- */}
        <section data-nav="light" className="bg-ivory text-ink">
          <div className="mx-auto grid max-w-[1320px] gap-12 px-5 pb-24 md:px-10 md:pb-36 lg:grid-cols-[0.8fr_1.2fr]">
            <div data-reveal>
              <h2 className="text-[clamp(2.2rem,4.4vw,3.8rem)] leading-[1] tracking-[-0.035em]">
                Good to <span className="serif-i text-teal">know.</span>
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
              {FAQ.map(([q, a]) => (
                <details key={q} className="group border-b border-ink/15" data-reveal="fade">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-lg tracking-tight md:text-xl">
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
    <section id="hero" className="hero grain relative isolate flex min-h-[100svh] flex-col overflow-hidden pt-16 lg:pt-[72px]">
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
          <div className="flex flex-1 flex-col justify-end pt-8 pb-8 max-lg:min-h-[54svh] lg:pt-12 lg:pb-12">
            {/* badge sits between title lines, so the heading is given to screen readers whole */}
            <h1 className="sr-only">Total Oral Wellness &amp; Aesthetic Dentistry Services</h1>
            <div className="text-[clamp(1.95rem,5vw,5.6rem)] leading-[1.02] font-normal tracking-[-0.035em]">
              <div className="flex flex-wrap items-center gap-x-7 gap-y-3">
                <span aria-hidden className="hero-in block" style={{ animationDelay: "260ms" }}>Total Oral</span>
                <ReviewBadge />
              </div>
              <span aria-hidden className="hero-in block pl-[0.6em] sm:whitespace-nowrap lg:pl-[1.6em]" style={{ animationDelay: "340ms" }}>
                Wellness &amp; Aesthetic
              </span>
              <span aria-hidden className="hero-in block lg:whitespace-nowrap" style={{ animationDelay: "420ms" }}>Dentistry Services</span>
            </div>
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

function ReviewBadge() {
  return (
    <a
      href="#stories"
      aria-label="Rated 4.9 from over 1,240 Google reviews"
      className="hero-in flex items-center gap-3 text-base tracking-normal"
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

function Marquee() {
  const items = [
    "Digital smile design",
    "3D CBCT imaging",
    "Same-day ceramic crowns",
    "Laser gum therapy",
    "IV & oral sedation",
    "Guided implant surgery",
    "Clear aligners",
    "In-house ceramist",
  ];
  return (
    <div className="overflow-hidden border-y border-ivory/8 bg-ink py-6" aria-label="Clinical capabilities">
      <div className="marquee">
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0 items-center" aria-hidden={k === 1}>
            {items.map((t) => (
              <span key={t} className="flex items-center gap-10 pr-10 text-[1.35rem] tracking-tight text-ivory/75 md:text-2xl">
                {t}
                <span className="text-sm text-teal">✦</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

function Philosophy() {
  const stats = [
    ["15", "", "years in Austin"],
    ["12", "k+", "smiles restored"],
    ["4.9", "", "average rating"],
    ["98", "%", "would recommend"],
  ];
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 md:py-40">
        <p
          data-reveal
          style={{ ["--d" as string]: "100ms" }}
          className="mt-8 max-w-[22ch] text-[clamp(2rem,4.8vw,4.4rem)] leading-[1.04] tracking-[-0.035em] text-ivory"
        >
          A dental visit should feel less like an appointment — and more like being{" "}
          <span className="serif-i text-mint">looked after.</span>
        </p>

        <div className="mt-20 grid gap-12 lg:grid-cols-[1.25fr_1fr] lg:gap-20">
          <div data-reveal="clip" className="relative aspect-[16/11] overflow-hidden rounded-[28px]">
            <Image
              src={u("1629909615184-74f495363b67", 1800)}
              alt="A bright, calm treatment room at the studio"
              fill
              sizes="(min-width:1024px) 55vw, 100vw"
              className="photo object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-teal-950/50 to-transparent" />
            <p className="absolute bottom-6 left-6 rounded-sm bg-ink/60 px-4 py-2 text-xs backdrop-blur">
              Treatment suite 02 — designed with natural light, not fluorescent tubes
            </p>
          </div>
          <div className="flex flex-col justify-between gap-12">
            <p data-reveal className="max-w-md text-lg leading-relaxed text-ivory/70">
              We keep appointments longer, explain every option on screen, and never recommend treatment you
              don&rsquo;t need. It&rsquo;s why 7 in 10 new patients come to us through a friend.
            </p>
            <dl className="grid grid-cols-2 border-t border-gold/25">
              {stats.map(([n, suf, label], k) => (
                <div
                  key={label}
                  data-reveal
                  style={{ ["--d" as string]: `${k * 80}ms` }}
                  className={`border-b border-gold/25 py-7 ${k % 2 ? "pl-6" : "border-r pr-6"}`}
                >
                  <dt className="sr-only">{label}</dt>
                  <dd className="text-[clamp(2.6rem,5vw,4rem)] leading-none tracking-[-0.04em]">
                    <span data-count={n}>{n}</span>
                    <span className="text-mint">{suf}</span>
                  </dd>
                  <dd className="mt-2 text-sm text-ivory/55">{label}</dd>
                </div>
              ))}
            </dl>
          </div>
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
    <section id="experience" className="hero grain relative overflow-hidden">
      <div className="relative z-10 mx-auto max-w-[1320px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:items-end">
          <h2 data-reveal className="text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.95] tracking-[-0.04em]">
            Your first visit,
            <br />
            <span className="serif-i text-mint">step by step.</span>
          </h2>
          <p data-reveal className="max-w-md leading-relaxed text-ivory/80 lg:justify-self-end">
            Ninety minutes that replace anxiety with clarity. Most new patients tell us it&rsquo;s the first time a
            dentist has truly explained things.
          </p>
        </div>

        <ol className="mt-16 grid gap-4 md:grid-cols-2 lg:mt-24 lg:grid-cols-4">
          {steps.map(([t, time, body], k) => (
            <li
              key={t}
              data-reveal
              style={{ ["--d" as string]: `${k * 110}ms` }}
              className="group relative flex min-h-[300px] flex-col rounded-[24px] border border-ivory/15 bg-teal-950/25 p-7 backdrop-blur-sm transition duration-700 ease-out-expo hover:-translate-y-1.5 hover:bg-teal-950/45"
            >
              <div className="flex items-center justify-between text-sm">
                <span className="serif-i text-4xl text-mint">0{k + 1}</span>
                <span className="rounded-sm border border-ivory/20 px-3 py-1 text-xs text-ivory/75">{time}</span>
              </div>
              <h3 className="mt-auto pt-12 text-2xl tracking-tight">{t}</h3>
              <p className="mt-3 text-[0.94rem] leading-relaxed text-ivory/70">{body}</p>
            </li>
          ))}
        </ol>

        <div data-reveal className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-ivory/15 pt-8 text-sm text-ivory/75">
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
    <section className="relative overflow-hidden bg-espresso">
      <span
        aria-hidden
        className="vertical pointer-events-none absolute top-0 right-[-1.5vw] hidden text-[13vw] leading-none font-semibold tracking-[-0.02em] text-ivory/[0.045] select-none lg:block"
      >
        PRECISION
      </span>
      <div className="relative mx-auto max-w-[1320px] px-5 py-24 md:px-10 md:py-36">
        <div className="max-w-2xl">
          <h2 data-reveal className="text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.95] tracking-[-0.04em]">
            Seen in 3D.
            <br />
            <span className="serif-i text-mint">Placed with precision.</span>
          </h2>
        </div>
        <div className="mt-16 grid gap-px overflow-hidden rounded-[28px] border border-gold/20 bg-gold/20 md:grid-cols-3 lg:mr-[10vw]">
          {tech.map(([t, body, img], k) => (
            <article key={t} data-reveal style={{ ["--d" as string]: `${k * 110}ms` }} className="group bg-espresso p-6 md:p-8">
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
                <Image src={img} alt={t} fill sizes="(min-width:768px) 30vw, 100vw" className="mono object-cover group-hover:scale-105" />
              </div>
              <h3 className="mt-7 text-xl tracking-tight">{t}</h3>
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
    <section data-nav="light" id="pricing" className="bg-ivory text-ink">
      <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 md:py-36">
        <div className="mb-14 grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
          <div data-reveal>
            <h2 className="text-[clamp(2.6rem,6vw,5.4rem)] leading-[0.95] tracking-[-0.04em]">
              Clear fees. <span className="serif-i text-teal">No surprises.</span>
            </h2>
          </div>
          <p data-reveal className="max-w-sm leading-relaxed text-ink/65">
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
              className={`flex flex-col rounded-[26px] p-8 md:p-10 ${
                p.featured ? "hero grain relative overflow-hidden text-ivory" : "border border-ink/12 bg-bone/50"
              }`}
            >
              <div className="relative z-10 flex items-center justify-between">
                <h3 className="text-xl tracking-tight">{p.name}</h3>
                <span className={`rounded-sm px-3 py-1 text-xs ${p.featured ? "bg-ivory text-teal-800" : "border border-ink/15 text-ink/60"}`}>
                  {p.note}
                </span>
              </div>
              <p className="relative z-10 mt-10 flex items-baseline gap-1">
                <span className="text-6xl tracking-[-0.04em]">${p.price}</span>
                <span className={p.featured ? "text-ivory/70" : "text-ink/50"}>/ month</span>
              </p>
              <ul className={`relative z-10 mt-8 flex-1 space-y-3 border-t pt-8 text-[0.95rem] ${p.featured ? "border-ivory/20" : "border-ink/12"}`}>
                {p.items.map((i) => (
                  <li key={i} className="flex gap-3">
                    <span className={p.featured ? "text-mint" : "text-teal"}>✓</span>
                    {i}
                  </li>
                ))}
              </ul>
              <a
                href="#book"
                className={`relative z-10 mt-10 rounded-sm py-3.5 text-center font-medium transition ${
                  p.featured ? "bg-ivory text-ink hover:bg-mint" : "border border-ink/20 hover:bg-ink hover:text-ivory"
                }`}
              >
                Join {p.name}
              </a>
            </article>
          ))}
        </div>
        <p data-reveal className="mt-10 text-center text-sm text-ink/50">
          In-network: Delta Dental · Cigna · MetLife · Aetna · Guardian · United Concordia
        </p>
      </div>
    </section>
  );
}

function Booking() {
  return (
    <section id="book" className="bg-teal-950">
      <div className="mx-auto max-w-[1320px] px-5 py-24 md:px-10 md:py-36">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <h2 data-reveal className="text-[clamp(2.4rem,5.2vw,5.4rem)] leading-[0.98] tracking-[-0.04em]">
            Your new smile starts
            <br />
            with a <span className="serif-i text-mint">conversation.</span>
          </h2>
          <p data-reveal style={{ ["--d" as string]: "80ms" }} className="max-w-sm text-lg leading-relaxed text-ivory lg:pb-3">
            New patients are usually seen within three working days. Prefer to talk first? A real person answers,
            every time.
          </p>
        </div>

        <div className="mt-14 grid gap-6 lg:mt-20 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          {/* left: the studio and how to reach it */}
          <div className="flex flex-col gap-6">
            <div data-reveal className="relative aspect-[4/3] overflow-hidden lg:aspect-auto lg:flex-1">
              <Image
                src={u("1629909615184-74f495363b67", 1200)}
                alt="A treatment room at the studio, lit by daylight"
                fill
                sizes="(min-width:1024px) 40vw, 100vw"
                className="photo object-cover"
              />
            </div>
            <dl data-reveal style={{ ["--d" as string]: "80ms" }} className="grid grid-cols-2 gap-x-6 gap-y-7 bg-ivory/[0.06] p-7 md:p-8">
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
    <footer className="relative overflow-hidden bg-ink pt-20 pb-28 lg:pb-10">
      <div className="mx-auto max-w-[1320px] px-5 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-ivory/55">
              Specialist-led dentistry in East Austin. Implants, aligners, cosmetic and family care since 2011.
            </p>
          </div>
          {[
            ["Treatments", ["Preventive care", "Dental implants", "Clear aligners", "Veneers", "Whitening"]],
            ["Studio", ["Our specialists", "Technology", "Membership", "Patient stories"]],
            ["Connect", ["Instagram", "Google reviews", "hello@aureliadental.com", "(512) 555-0142"]],
          ].map(([h, links]) => (
            <div key={h as string}>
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
      <p
        aria-hidden
        className="mt-16 bg-gradient-to-b from-teal-400/60 to-transparent bg-clip-text text-center text-[24vw] leading-[0.8] font-medium tracking-[-0.06em] text-transparent select-none"
      >
        Aurelia
      </p>
      <div className="mx-auto mt-6 flex max-w-[1320px] flex-wrap justify-between gap-4 px-5 text-xs text-ivory/40 md:px-10">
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
