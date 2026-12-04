"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";

export type Doctor = { name: string; role: string; creds: string; img: string };
export type Treatment = {
  title: string;
  body: string;
  from: string;
  time: string;
  img: string;
};
export type Slide = { src: string; alt: string };
export type Review = { quote: string; name: string; tag: string; img: string };

const NAV = [
  ["Treatments", "#treatments"],
  ["Experience", "#experience"],
  ["Specialists", "#specialists"],
  ["Pricing", "#pricing"],
] as const;

/* ---------- Scroll reveal and counters: one observer for the page ---------- */
export function Motion() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("motion-ready");
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;

    const count = (el: HTMLElement) => {
      const end = Number(el.dataset.count);
      const dec = (el.dataset.count!.split(".")[1] || "").length;
      if (reduce) return void (el.textContent = end.toFixed(dec));
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / 1800);
        el.textContent = (end * (1 - Math.pow(1 - p, 4))).toFixed(dec);
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          const el = e.target as HTMLElement;
          el.classList.add("is-in");
          if (el.dataset.count) count(el);
          io.unobserve(el);
        }),
      { threshold: 0.15, rootMargin: "0px 0px -8% 0px" },
    );
    document.querySelectorAll("[data-reveal],[data-count]").forEach((el) => io.observe(el));

    return () => io.disconnect();
  }, []);
  return null;
}

/* ---------- Navigation: a conventional clinic header.
   Transparent over the hero; once scrolled it becomes a solid cream bar. ---------- */
const MENU_IMG = "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=600&q=80";

const PhoneIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
);

const CalendarIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden>
    <rect x="3.5" y="5" width="17" height="15.5" rx="1.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </svg>
);

export function Nav({ treatments }: { treatments: { title: string; from: string }[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [pastHero, setPastHero] = useState(false);
  const [open, setOpen] = useState(false);
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState("");

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 24);
      setPastHero(window.scrollY > window.innerHeight * 0.6);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
  }, [open]);

  useEffect(() => {
    const spy = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    NAV.forEach(([, h]) => {
      const el = document.querySelector(h);
      if (el) spy.observe(el);
    });
    return () => spy.disconnect();
  }, []);

  // is a light (cream) section under the bar? flips the glass tone
  const [light, setLight] = useState(false);
  useEffect(() => {
    const hits = new Set<Element>();
    const io = new IntersectionObserver(
      (es) => {
        es.forEach((e) => (e.isIntersecting ? hits.add(e.target) : hits.delete(e.target)));
        setLight(hits.size > 0);
      },
      { rootMargin: "-36px 0px -94% 0px" },
    );
    document.querySelectorAll('[data-nav="light"]').forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  const solid = scrolled || menu;

  return (
    <>
      <header
        onMouseLeave={() => setMenu(false)}
        onKeyDown={(e) => e.key === "Escape" && setMenu(false)}
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,color,box-shadow,border-color] duration-500 ${
          solid && !open
            ? `border-b backdrop-blur-xl backdrop-saturate-150 ${
                light
                  ? "border-ink/8 bg-ivory/65 text-ink shadow-[inset_0_1px_0_rgba(255,255,255,.7)]"
                  : "border-white/10 bg-[#07110f]/45 text-ivory shadow-[inset_0_1px_0_rgba(255,255,255,.08)]"
              }`
            : "border-b border-transparent text-legible text-ivory"
        }`}
      >
        {/* main row */}
        <div className="mx-auto grid h-16 max-w-[1320px] grid-cols-[1fr_auto] items-center px-5 md:px-8 lg:h-[72px] lg:grid-cols-[1fr_auto_1fr]">
          <Logo className="justify-self-start" />

          <nav aria-label="Primary" className="hidden items-center gap-9 lg:flex">
            <a
              href="#treatments"
              aria-current={active === "#treatments"}
              aria-expanded={menu}
              aria-haspopup="true"
              onMouseEnter={() => setMenu(true)}
              onFocus={() => setMenu(true)}
              className="nav-link inline-flex items-center gap-1.5"
            >
              Treatments
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden className={`transition-transform duration-300 ${menu ? "rotate-180" : ""}`}>
                <path d="M2 3.5 5 6.5 8 3.5" fill="none" stroke="currentColor" strokeWidth="1.3" />
              </svg>
            </a>
            {NAV.slice(1).map(([l, h]) => (
              <a key={h} href={h} aria-current={active === h} onMouseEnter={() => setMenu(false)} className="nav-link">
                {l}
              </a>
            ))}
          </nav>

          <div className="flex items-center justify-self-end gap-3 lg:gap-5">
            <a href="tel:+15125550142" className="group hidden items-center gap-3 xl:flex">
              <PhoneIcon size={18} />
              <span className="leading-tight">
                <span className="block text-[0.7rem] tracking-wide opacity-65">Call us today</span>
                <span className="block text-[0.95rem] font-medium tabular-nums underline-offset-4 group-hover:underline">(512) 555-0142</span>
              </span>
            </a>
            <span aria-hidden className="hidden h-8 w-px bg-current opacity-20 xl:block" />
            <a href="tel:+15125550142" aria-label="Call the studio" className="nav-icon grid size-10 place-items-center rounded-sm lg:hidden">
              <PhoneIcon />
            </a>
            <a
              href="#book"
              className={`hidden h-11 items-center gap-2.5 rounded-sm px-5 text-[0.88rem] font-medium [text-shadow:none] shadow-sm transition duration-300 hover:-translate-y-px hover:shadow-md sm:inline-flex ${
                solid && light ? "bg-teal text-ivory hover:bg-teal-800" : "bg-ivory text-ink hover:bg-white"
              }`}
            >
              <CalendarIcon />
              Book appointment
            </a>
            <MenuButton open={open} onClick={() => setOpen(!open)} className="lg:hidden" />
          </div>
        </div>

        {/* treatments menu */}
        <div
          onMouseEnter={() => setMenu(true)}
          className={`absolute top-full left-1/2 hidden w-[700px] -translate-x-1/2 pt-2 transition-all duration-300 ease-out-expo lg:block ${
            menu ? "visible translate-y-0 opacity-100" : "invisible -translate-y-1 opacity-0"
          }`}
        >
          <div className="grid grid-cols-[1fr_236px] gap-3 rounded-2xl border border-ink/8 bg-ivory p-3 text-ink [text-shadow:none] shadow-[0_24px_60px_-20px_rgba(14,11,9,.35)]">
            <ul className="py-1">
              {treatments.map((x) => (
                <li key={x.title}>
                  <a
                    href="#treatments"
                    onClick={() => setMenu(false)}
                    className="nav-item group flex h-11 items-center justify-between gap-6 rounded-xl px-3.5"
                  >
                    <span className="text-[0.92rem]">{x.title}</span>
                    <span className="flex items-center gap-3 text-xs whitespace-nowrap text-ink/55 tabular-nums">
                      from {x.from}
                      <span aria-hidden className="-translate-x-1 text-teal opacity-0 transition duration-300 group-hover:translate-x-0 group-hover:opacity-100">→</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a
              href="tel:+15125550142"
              onClick={() => setMenu(false)}
              className="group relative flex flex-col justify-end overflow-hidden rounded-xl p-5 text-ivory"
            >
              <Image src={MENU_IMG} alt="" fill sizes="236px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
              <span className="absolute inset-0 bg-gradient-to-t from-teal-950/95 via-teal-950/55 to-teal-950/10" />
              <span className="relative text-[1.05rem] leading-tight font-medium">Dental emergency?</span>
              <span className="relative mt-1.5 text-[0.8rem] leading-snug text-ivory/80">Same-day slots every weekday, and a clinician on call after hours.</span>
              <span className="relative mt-4 inline-flex items-center gap-2 self-start rounded-sm bg-ivory px-3.5 py-2 text-[0.8rem] font-medium text-ink">
                <PhoneIcon size={13} /> Call now
              </span>
            </a>
          </div>
        </div>
      </header>

      {/* mobile sheet */}
      <div
        className={`fixed inset-0 z-40 flex flex-col bg-teal-950 px-6 pt-28 pb-10 text-ivory transition-opacity duration-500 lg:hidden ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <nav className="flex flex-col">
          {[...NAV, ["Book appointment", "#book"] as const].map(([l, h], i) => (
            <a
              key={h}
              href={h}
              onClick={() => setOpen(false)}
              style={{ transitionDelay: open ? `${80 + i * 60}ms` : "0ms" }}
              className={`border-b border-ivory/10 py-4 text-3xl tracking-tight transition-all duration-700 ease-out-expo ${
                open ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
              }`}
            >
              {l}
            </a>
          ))}
        </nav>
        <div className="mt-auto space-y-1 text-sm text-ivory/60">
          <p>1180 Rosewood Ave, Austin TX · Mon–Fri 8am–6pm</p>
          <a href="tel:+15125550142" className="block text-lg text-ivory">
            (512) 555-0142
          </a>
        </div>
      </div>

      {/* mobile sticky booking bar */}
      <div
        className={`fixed inset-x-3 bottom-3 z-40 transition-all duration-700 ease-out-expo lg:hidden ${
          pastHero && !open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-24 opacity-0"
        }`}
      >
        <a
          href="#book"
          className="flex h-14 items-center justify-between rounded-sm bg-ivory pr-1.5 pl-6 font-medium text-ink shadow-[0_12px_32px_-8px_rgba(0,0,0,.35)]"
        >
          Book appointment
          <span className="grid size-11 place-items-center rounded-sm bg-teal text-ivory">→</span>
        </a>
      </div>
    </>
  );
}

function MenuButton({ open, onClick, className = "" }: { open: boolean; onClick: () => void; className?: string }) {
  return (
    <button
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      className={`nav-icon relative z-[60] grid size-10 place-items-center rounded-sm ${className}`}
    >
      <span className="relative block h-3 w-5">
        <span className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
        <span className={`absolute left-0 h-px w-full bg-current transition-all duration-500 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
      </span>
    </button>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#hero" className={`flex items-center gap-2.5 ${className}`} aria-label="Aurelia Dental Studio, home">
      <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden>
        <path
          d="M7 3h18a4 4 0 0 1 4 4v7c0 8-3.2 15-6.4 15-2.2 0-2.7-6.6-6.6-6.6S11.6 29 9.4 29C6.2 29 3 22 3 14V7a4 4 0 0 1 4-4Z"
          fill="currentColor"
        />
        <circle cx="22" cy="10" r="2.6" fill="var(--color-teal)" />
      </svg>
      <span className="text-[1.15rem] font-medium tracking-tight">
        Aurelia<span className="serif-i ml-1 text-[1.2rem] opacity-70">dental</span>
      </span>
    </a>
  );
}

/* ---------- Live studio clock (client-only so prerendering stays static) ---------- */
export function Clock() {
  const [t, setT] = useState("");
  const [isOpen, setIsOpen] = useState<boolean | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "America/Chicago",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const day = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", weekday: "short" });
    const tick = () => {
      const now = new Date();
      const s = fmt.format(now);
      const h = Number(s.slice(0, 2));
      const d = day.format(now);
      setT(s);
      setIsOpen(d === "Sun" ? false : d === "Sat" ? h >= 9 && h < 14 : h >= 8 && h < 18);
    };
    tick();
    const id = setInterval(tick, 1000);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="inline-flex items-center gap-2 tabular-nums">
      {t || "--:--:--"} CST
      {isOpen !== null && (
        <span className="inline-flex items-center gap-1.5 text-ivory/70">
          <span className={`size-1.5 rounded-full ${isOpen ? "animate-pulse bg-emerald-300" : "bg-ivory/40"}`} />
          {isOpen ? "Open now" : "Closed"}
        </span>
      )}
    </span>
  );
}

/* ---------- Full-bleed hero slideshow ----------
   One box sized like object-cover via container units; desktop pins it to full width so the
   photos are cropped as little as possible, and its bottom fades into the hero. */
const BOX =
  "absolute top-1/2 left-1/2 aspect-[1376/768] w-[max(100cqw,calc(100cqh*1376/768))] -translate-1/2 lg:top-0 lg:left-0 lg:w-full lg:translate-0";

export function HeroSlides({ slides }: { slides: Slide[] }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setTimeout(() => setI((v) => (v + 1) % slides.length), 6500);
    return () => clearTimeout(id);
  }, [i, slides.length]);

  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[56svh] overflow-hidden [container-type:size] lg:h-full">
      <div className={`${BOX} [mask-image:linear-gradient(to_bottom,#000_90%,transparent)]`}>
        {slides.map((s, n) => (
          <Image
            key={s.src}
            src={s.src}
            alt={n === i ? s.alt : ""}
            fill
            priority={n === 0}
            sizes="100vw"
            className={`object-cover transition-[opacity,transform] duration-[1600ms] ease-out-expo ${
              n === i ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
            }`}
          />
        ))}
      </div>

      {/* light legibility shading: only where text sits */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(4,26,23,.35)_0%,rgba(4,26,23,.06)_32%,transparent_55%,transparent_70%,rgba(4,26,23,.3)_100%)]" />
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-teal-950/45 via-teal-950/15 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(45%_40%_at_0%_0%,rgba(4,26,23,.45),transparent),radial-gradient(45%_40%_at_100%_0%,rgba(4,26,23,.45),transparent)]" />
      <div className="absolute inset-x-0 bottom-0 h-[30%] bg-gradient-to-t from-teal-950/50 via-teal-950/5 to-transparent lg:h-[18%]" />

    </div>
  );
}

/* ---------- Hero specialist rail: native scroll-snap, mouse drag, cards bleed off the right edge ---------- */
export function DoctorRail({ doctors }: { doctors: Doctor[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const next = () => {
    const el = ref.current;
    if (!el) return;
    const step = (el.firstElementChild as HTMLElement).offsetWidth + 8;
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 4;
    el.scrollTo({ left: atEnd ? 0 : el.scrollLeft + step, behavior: "smooth" });
  };

  const endDrag = () => {
    const el = ref.current;
    if (!el || !drag.current) return;
    drag.current = null;
    const step = (el.firstElementChild as HTMLElement).offsetWidth + 8;
    el.style.scrollSnapType = "";
    el.scrollTo({ left: Math.round(el.scrollLeft / step) * step, behavior: "smooth" });
  };

  return (
    <div className="relative">
      <button
        onClick={next}
        aria-label="Next specialist"
        className="group absolute top-0 left-0 z-10 flex h-9 w-[4.75rem] items-center gap-1.5 text-[0.8rem] text-ivory/75 hover:text-ivory"
      >
        Next <span className="transition-transform group-hover:translate-x-0.5">›</span>
      </button>
      <div
        ref={ref}
        aria-label="Our specialists"
        className="flex cursor-grab snap-x snap-mandatory gap-2 overflow-x-auto overscroll-x-contain [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
        // notch at top-left for the Next control, fixed while cards scroll beneath it
        style={{ clipPath: "polygon(0 2.25rem, 4.75rem 2.25rem, 4.75rem 0, 100% 0, 100% 100%, 0 100%)" }}
        onPointerDown={(e) => {
          if (e.pointerType !== "mouse" || !ref.current) return;
          drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false };
          ref.current.style.scrollSnapType = "none";
        }}
        onPointerMove={(e) => {
          const d = drag.current;
          if (!d || !ref.current) return;
          if (Math.abs(e.clientX - d.x) > 3) d.moved = true;
          ref.current.scrollLeft = d.left - (e.clientX - d.x);
        }}
        onPointerUp={endDrag}
        onPointerLeave={endDrag}
      >
        {doctors.map((d) => (
          <figure
            key={d.name}
            className="relative aspect-[9/10] w-[clamp(12.5rem,15.5vw,17rem)] shrink-0 snap-start overflow-hidden bg-ink select-none max-sm:w-[72vw]"
          >
            <Image
              src={d.img}
              alt={`${d.name}, ${d.role}`}
              fill
              draggable={false}
              sizes="(min-width:1024px) 19vw, 72vw"
              className="object-cover"
            />
            <figcaption className="absolute bottom-0 left-0 bg-ink px-3 py-2 text-[0.78rem]">{d.name}</figcaption>
          </figure>
        ))}
      </div>
    </div>
  );
}

/* ---------- Treatments: editorial index + crossfading image ---------- */
export function Treatments({ items }: { items: Treatment[] }) {
  const [a, setA] = useState(0);
  return (
    <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
      <ol className="border-t border-ink/15">
        {items.map((t, n) => {
          const on = a === n;
          return (
            <li key={t.title} className="border-b border-ink/15">
              <button
                onClick={() => setA(n)}
                onMouseEnter={() => matchMedia("(hover:hover)").matches && setA(n)}
                aria-expanded={on}
                className="group flex w-full items-baseline gap-5 py-6 text-left md:py-7"
              >
                <span className={`w-8 text-xs tabular-nums transition-colors ${on ? "text-teal" : "text-ink/40"}`}>
                  {String(n + 1).padStart(2, "0")}
                </span>
                <span
                  className={`flex-1 text-[clamp(1.6rem,3.2vw,2.6rem)] leading-none tracking-[-0.03em] transition-all duration-500 ${
                    on ? "translate-x-2 text-ink" : "text-ink/45 group-hover:text-ink/70"
                  }`}
                >
                  {t.title}
                </span>
                <span
                  className={`grid size-9 shrink-0 place-items-center rounded-sm border transition-all duration-500 ${
                    on ? "rotate-45 border-teal bg-teal text-ivory" : "border-ink/20 text-ink/50"
                  }`}
                  aria-hidden
                >
                  +
                </span>
              </button>
              <div
                className={`grid transition-[grid-template-rows] duration-700 ease-out-expo ${
                  on ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <div className="pb-8 pl-13">
                    <div className="relative mb-5 aspect-[4/3] overflow-hidden rounded-2xl lg:hidden">
                      <Image src={t.img} alt="" fill sizes="100vw" className="photo object-cover" />
                    </div>
                    <p className="max-w-md text-[0.98rem] leading-relaxed text-ink/70">{t.body}</p>
                    <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
                      <span>
                        <span className="text-ink/45">From </span>
                        {t.from}
                      </span>
                      <span>
                        <span className="text-ink/45">Chair time </span>
                        {t.time}
                      </span>
                      <a href="#book" className="ml-auto font-medium text-teal underline-offset-4 hover:underline">
                        Book consult →
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>

      <div className="relative hidden lg:block">
        <div className="sticky top-28 aspect-[4/5] overflow-hidden rounded-[28px] bg-bone">
          {items.map((t, n) => (
            <Image
              key={t.title}
              src={t.img}
              alt={t.title}
              fill
              sizes="(min-width:1024px) 40vw, 100vw"
              className={`photo object-cover transition-all duration-[1200ms] ease-out-expo ${
                a === n ? "scale-100 opacity-100" : "scale-105 opacity-0"
              }`}
            />
          ))}
          <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-ink/0 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 p-8 text-ivory">
            <p className="max-w-xs text-2xl leading-tight tracking-tight">{items[a].title}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------- Patient stories ---------- */
export function Testimonials({ items }: { items: Review[] }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused) return;
    const id = setTimeout(() => setI((v) => (v + 1) % items.length), 7000);
    return () => clearTimeout(id);
  }, [i, paused, items.length]);
  const r = items[i];
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="grid items-end gap-10 lg:grid-cols-[1fr_280px]">
        <blockquote key={i} className="hero-in" aria-live="polite">
          <p className="text-[clamp(1.7rem,3.6vw,3.3rem)] leading-[1.12] tracking-[-0.02em] text-ivory">
            <span className="serif-i text-mint">“</span>
            {r.quote}
            <span className="serif-i text-mint">”</span>
          </p>
          <footer className="mt-10 flex items-center gap-4">
            <span className="relative size-14 overflow-hidden rounded-full">
              <Image src={r.img} alt="" fill sizes="56px" className="object-cover" />
            </span>
            <span>
              <span className="block font-medium">{r.name}</span>
              <span className="text-sm text-ivory/55">{r.tag}</span>
            </span>
            <span className="ml-auto text-mint" aria-label="5 out of 5 stars">
              ★★★★★
            </span>
          </footer>
        </blockquote>
        <div className="flex items-center gap-3 lg:justify-end">
          <button
            onClick={() => setI((i - 1 + items.length) % items.length)}
            aria-label="Previous story"
            className="grid size-12 place-items-center rounded-sm border border-ivory/20 transition hover:bg-ivory hover:text-ink"
          >
            ←
          </button>
          <button
            onClick={() => setI((i + 1) % items.length)}
            aria-label="Next story"
            className="grid size-12 place-items-center rounded-sm border border-ivory/20 transition hover:bg-ivory hover:text-ink"
          >
            →
          </button>
        </div>
      </div>
      <div className="mt-12 grid grid-cols-4 gap-2">
        {items.map((_, n) => (
          <button
            key={n}
            onClick={() => setI(n)}
            aria-label={`Story ${n + 1}`}
            className="h-6 py-2.5"
          >
            <span className="block h-px overflow-hidden bg-ivory/15">
              <span
                key={i}
                className="block h-full bg-mint"
                style={
                  n === i
                    ? { animation: "fill 7s linear forwards", animationPlayState: paused ? "paused" : "running" }
                    : { width: n < i ? "100%" : "0%" }
                }
              />
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ---------- Booking request ----------
   Treatment, day and time are tiles; the summary beside the button reads back the choice live.
   Days are computed after mount (keeps prerender static); without script the native date input shows. */
const SLOTS = ["8:30", "10:00", "11:30", "1:30", "3:00", "4:30"];
type Choice = { title: string; from: string };

function nextWeekdays(n: number) {
  const out: Date[] = [];
  const d = new Date();
  while (out.length < n) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) out.push(new Date(d)); // studio is closed on Sundays
  }
  return out;
}

// selection is driven by state, not :checked + hover order, so a hovered selected tile stays selected
const tile = (on: boolean) =>
  `block h-full cursor-pointer rounded-sm border px-4 py-3.5 transition-colors duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-teal ${
    on ? "border-teal bg-teal text-ivory" : "border-ink/12 bg-white text-ink hover:border-teal/60"
  }`;
const input =
  "w-full rounded-sm border border-ink/15 bg-white px-4 py-3.5 text-[0.98rem] text-ink outline-none transition-colors placeholder:text-ink/45 focus:border-teal";

export function BookingForm({ treatments }: { treatments: Choice[] }) {
  const [treat, setTreat] = useState(treatments[0].title);
  const [days, setDays] = useState<Date[]>([]);
  const [picked, setDay] = useState("");
  const day = picked || (days[0] ? days[0].toISOString().slice(0, 10) : "");
  const [slot, setSlot] = useState(SLOTS[1]);
  const [sent, setSent] = useState<null | { name: string; when: string }>(null);

  useEffect(() => {
    const id = requestAnimationFrame(() => setDays(nextWeekdays(10)));
    return () => cancelAnimationFrame(id);
  }, []);

  const label = (iso: string, opts: Intl.DateTimeFormatOptions) =>
    iso ? new Date(iso + "T12:00").toLocaleDateString("en-US", opts) : "";
  const summary = [treat, label(day, { weekday: "short", day: "numeric", month: "short" }), slot].filter(Boolean).join(" · ");

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    setSent({
      name: String(f.get("name")).split(" ")[0],
      when: `${label(String(f.get("day")), { weekday: "long", month: "long", day: "numeric" })} at ${slot}`,
    });
  };

  if (sent)
    return (
      <div className="hero-in flex h-full min-h-[560px] flex-col justify-center bg-ivory p-8 text-ink md:p-14">
        <span className="grid size-14 place-items-center rounded-sm bg-teal text-ivory">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden>
            <path d="m5 12.5 4.5 4.5L19 7.5" />
          </svg>
        </span>
        <h3 className="mt-8 text-[2.4rem] leading-tight tracking-tight">Thank you, {sent.name}.</h3>
        <p className="mt-4 max-w-md text-lg leading-relaxed">
          We&rsquo;ve pencilled you in for <b className="font-medium">{treat.toLowerCase()}</b> on {sent.when}. Our
          patient coordinator will call within one working hour to confirm.
        </p>
        <button onClick={() => setSent(null)} className="mt-10 self-start font-medium text-teal underline underline-offset-4">
          Make another request
        </button>
      </div>
    );

  return (
    <form onSubmit={submit} className="min-w-0 bg-ivory p-6 text-ink md:p-10 [&_fieldset]:min-w-0">
      <fieldset>
        <legend className="text-xl tracking-tight">What can we help with?</legend>
        <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3">
          {treatments.map((t) => (
            <label key={t.title}>
              <input type="radio" name="treatment" value={t.title} checked={treat === t.title} onChange={() => setTreat(t.title)} className="peer sr-only" />
              <span className={tile(treat === t.title)}>
                <span className="block font-medium">{t.title}</span>
                <span className="mt-0.5 block text-sm opacity-70">from {t.from}</span>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-9">
        <legend className="text-xl tracking-tight">Pick a day</legend>
        {days.length ? (
          <div className="mt-4 grid grid-cols-5 gap-2">
            {days.map((d) => {
              const iso = d.toISOString().slice(0, 10);
              return (
                <label key={iso}>
                  <input type="radio" name="day" value={iso} checked={day === iso} onChange={() => setDay(iso)} className="peer sr-only" />
                  <span className={`${tile(day === iso)} !px-1 text-center`}>
                    <span className="block text-sm opacity-70">{d.toLocaleDateString("en-US", { weekday: "short" })}</span>
                    <span className="block text-xl leading-tight tabular-nums sm:text-2xl">{d.getDate()}</span>
                    <span className="block text-sm opacity-70">{d.toLocaleDateString("en-US", { month: "short" })}</span>
                  </span>
                </label>
              );
            })}
          </div>
        ) : (
          <input type="date" name="day" required className={`${input} mt-4`} onChange={(e) => setDay(e.target.value)} />
        )}
      </fieldset>

      <fieldset className="mt-9">
        <legend className="text-xl tracking-tight">And a time</legend>
        <div className="mt-4 grid grid-cols-3 gap-2 sm:grid-cols-6">
          {SLOTS.map((s) => (
            <label key={s}>
              <input type="radio" name="slot" value={s} checked={slot === s} onChange={() => setSlot(s)} className="peer sr-only" />
              <span className={`${tile(slot === s)} text-center tabular-nums`}>{s}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className="mt-9">
        <legend className="text-xl tracking-tight">Your details</legend>
        <div className="mt-4 grid gap-3 sm:grid-cols-2">
          <label className="block">
            <span className="sr-only">Full name</span>
            <input name="name" required autoComplete="name" placeholder="Full name" className={input} />
          </label>
          <label className="block">
            <span className="sr-only">Phone</span>
            <input name="phone" required type="tel" autoComplete="tel" placeholder="Phone" className={input} />
          </label>
          <label className="block sm:col-span-2">
            <span className="sr-only">Email</span>
            <input name="email" type="email" autoComplete="email" placeholder="Email (optional)" className={input} />
          </label>
        </div>
      </fieldset>

      <div className="mt-9 flex flex-col gap-4 bg-ink/[0.05] p-4 sm:flex-row sm:items-center sm:justify-between sm:pl-6">
        <p aria-live="polite" className="leading-snug">
          <span className="block text-sm text-ink/65">Your request</span>
          <span className="font-medium">{summary || "Choose a treatment, day and time"}</span>
        </p>
        <button className="group inline-flex h-14 items-center justify-center gap-3 rounded-sm bg-teal px-7 text-[1.02rem] font-medium text-ivory transition-colors hover:bg-teal-800 active:translate-y-px">
          Request appointment
          <span aria-hidden className="transition-transform duration-300 group-hover:translate-x-1">→</span>
        </button>
      </div>
      <p className="mt-4 text-sm text-ink/65">No payment needed. We reply within one working hour, and your details stay private.</p>
    </form>
  );
}
