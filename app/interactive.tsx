"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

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

    const show = (el: HTMLElement) => {
      el.classList.add("is-in");
      if (el.dataset.count) count(el);
    };
    // Most things reveal once they are clearly inside the screen (12% up from the bottom), so the
    // motion is seen rather than finished off-screen. The footer triggers at the edge, since the
    // end of the page can't climb any higher.
    const watch = (margin: string, onHit: (el: HTMLElement) => void) => {
      const o: IntersectionObserver = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return;
            onHit(e.target as HTMLElement);
            o.unobserve(e.target);
          }),
        { threshold: 0, rootMargin: margin },
      );
      return o;
    };
    const io = watch("0px 0px -12% 0px", show);
    const edge = watch("0px", show);
    // A [data-late] block (the centred interludes) plays as one staggered sequence, started when
    // its headline is ~40% up the screen, where the eye already is.
    const late = watch("0px 0px -40% 0px", (anchor) =>
      anchor.closest("[data-late]")!.querySelectorAll<HTMLElement>("[data-reveal],[data-count]").forEach(show),
    );
    document.querySelectorAll<HTMLElement>("[data-late]").forEach((block) => {
      late.observe(block.querySelector(".mask") ?? block);
    });
    // Lines start squeezed to a point by their transform (scaleX/Y(0)), and the observer measures
    // that point, so a line growing from a low corner never "enters". Lines are triggered by their
    // parent instead: when the frame or block arrives, every line in it draws.
    const lineWatch = watch("0px 0px -12% 0px", (box) =>
      box.querySelectorAll<HTMLElement>(':scope > [data-reveal="line-x"], :scope > [data-reveal="line-y"]').forEach(show),
    );
    const boxes = new Set<HTMLElement>();
    document.querySelectorAll<HTMLElement>("[data-reveal],[data-count]").forEach((el) => {
      if (el.closest("[data-late]")) return;
      const isLine = el.dataset.reveal === "line-x" || el.dataset.reveal === "line-y";
      if (isLine && el.parentElement) {
        if (!boxes.has(el.parentElement)) {
          boxes.add(el.parentElement);
          lineWatch.observe(el.parentElement);
        }
        return;
      }
      (el.closest("footer") ? edge : io).observe(el);
    });

    return () => {
      io.disconnect();
      late.disconnect();
      edge.disconnect();
      lineWatch.disconnect();
    };
  }, []);
  return null;
}

/* ---------- Navigation: logo, phone, book and a menu button on every screen size.
   The menu opens full screen (after the reference): large tracked-caps links staggering in,
   with gold-headed groups for treatments and visiting. ---------- */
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

const MENU = [
  ["Home", "#hero"],
  ["Treatments", "#treatments"],
  ["The experience", "#experience"],
  ["Meet the specialists", "#specialists"],
  ["Patient stories", "#stories"],
  ["Membership & pricing", "#pricing"],
  ["Questions", "#faq"],
  ["Book an appointment", "#book"],
] as const;

export function Nav({ treatments }: { treatments: { title: string; from: string }[] }) {
  const [scrolled, setScrolled] = useState(false);
  const [far, setFar] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#hero");

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 24);
      setFar(window.scrollY > window.innerHeight * 0.8);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    if (!open) return;
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    addEventListener("keydown", esc);
    return () => removeEventListener("keydown", esc);
  }, [open]);

  // which section is in view: shown in bold in the menu, like the reference's "HOME"
  useEffect(() => {
    const linked = new Set<string>(MENU.map(([, h]) => h));
    const spy = new IntersectionObserver(
      (es) =>
        es.forEach((e) => {
          if (!e.isIntersecting) return;
          const id = `#${e.target.id}`;
          if (linked.has(id)) setActive(id);
        }),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    document.querySelectorAll("main > section").forEach((el) => spy.observe(el));
    return () => spy.disconnect();
  }, []);

  const close = () => setOpen(false);
  const stagger = (i: number) => ({ transitionDelay: open ? `${120 + i * 45}ms` : "0ms" });
  const rise = `transition-[opacity,transform] duration-700 ease-out-expo ${open ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"}`;

  return (
    <>
      {/* overlay navigation: no bar, just the logo (over the hero) and one outlined button box */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="flex items-start justify-between px-4 pt-4 md:px-6 md:pt-5">
          <Logo
            className={`text-legible pointer-events-auto mt-2.5 text-ivory transition-opacity duration-500 md:mt-3.5 ${
              scrolled && !open ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          />
          <div className="pointer-events-auto flex border border-ivory/75 bg-[#07110f]/80 text-ivory shadow-[0_0_0_1px_rgba(4,26,23,.35),0_10px_30px_-12px_rgba(0,0,0,.4)] backdrop-blur-sm">
            {/* our pieces, inside the reference's divided outline */}
            <a href="tel:+15125550142" className="group hidden h-12 items-center gap-3 px-5 transition-colors hover:bg-ivory/10 md:h-14 xl:flex">
              <PhoneIcon size={18} />
              <span className="leading-tight">
                <span className="block text-[0.7rem] tracking-wide opacity-65">Call us today</span>
                <span className="block text-[0.95rem] font-medium tabular-nums">(512) 555-0142</span>
              </span>
            </a>
            <a
              href="tel:+15125550142"
              aria-label="Call the studio"
              className="grid size-12 place-items-center transition-colors hover:bg-ivory/10 md:size-14 xl:hidden"
            >
              <PhoneIcon size={18} />
            </a>
            <a
              href="#book"
              onClick={close}
              className="hidden h-12 items-center gap-2.5 border-l border-ivory/75 px-6 text-[0.9rem] font-medium transition-colors hover:bg-ivory/10 sm:flex md:h-14"
            >
              <CalendarIcon />
              Book appointment
            </a>
            <MenuButton open={open} onClick={() => setOpen(!open)} />
          </div>
        </div>
      </header>

      {/* back to top: appears once the hero is behind you, styled like the nav box */}
      <button
        type="button"
        aria-label="Back to top"
        tabIndex={far && !open ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed right-4 bottom-4 z-40 grid size-12 place-items-center border border-ivory/75 bg-[#07110f]/80 text-ivory shadow-[0_0_0_1px_rgba(4,26,23,.35),0_10px_30px_-12px_rgba(0,0,0,.4)] backdrop-blur-sm transition-[opacity,transform,background-color] duration-500 ease-out-expo hover:bg-[#0f2420]/90 md:right-6 md:bottom-6 md:size-14 ${
          far && !open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden>
          <path d="M12 19V5M5 12l7-7 7 7" />
        </svg>
      </button>

      {/* full-screen menu */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-40 overflow-y-auto bg-teal-950 text-ivory transition-opacity duration-500 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="mx-auto grid min-h-full max-w-[1320px] gap-14 px-5 pt-28 pb-12 md:px-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-20 lg:pt-36">
          <nav aria-label="Main menu" className="flex flex-col gap-1 lg:gap-2">
            {MENU.map(([label, href], i) => (
              <a
                key={href}
                href={href}
                onClick={close}
                tabIndex={open ? 0 : -1}
                aria-current={active === href ? "true" : undefined}
                style={stagger(i)}
                className={`group py-1 text-[clamp(1.5rem,3.1vw,2.5rem)] leading-tight tracking-[0.12em] uppercase ${rise} ${
                  active === href ? "font-semibold" : "font-normal text-ivory/85 hover:text-ivory"
                }`}
              >
                <span className="relative">
                  {label}
                  <span aria-hidden className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-gold transition-transform duration-500 ease-out-expo group-hover:scale-x-100" />
                </span>
              </a>
            ))}
          </nav>

          <div className="flex flex-col gap-12 lg:pt-3">
            <div style={stagger(MENU.length)} className={rise}>
              <p className="text-[clamp(1.3rem,2.2vw,1.9rem)] font-semibold tracking-[0.1em] text-gold uppercase">Treatments</p>
              <ul className="mt-5 grid max-w-md gap-y-2.5">
                {treatments.map((t) => (
                  <li key={t.title}>
                    <a href="#treatments" onClick={close} tabIndex={open ? 0 : -1} className="flex items-baseline justify-between gap-4 text-ivory/85 hover:text-ivory">
                      <span>{t.title}</span>
                      <span className="shrink-0 text-sm whitespace-nowrap text-ivory/50 tabular-nums">from {t.from}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div style={stagger(MENU.length + 1)} className={rise}>
              <p className="text-[clamp(1.3rem,2.2vw,1.9rem)] font-semibold tracking-[0.1em] text-gold uppercase">Visit the studio</p>
              <div className="mt-5 grid gap-6 text-ivory/85 sm:grid-cols-2">
                <p className="leading-relaxed">
                  1180 Rosewood Ave
                  <br />
                  Austin, TX 78702
                </p>
                <p className="leading-relaxed tabular-nums">
                  Mon–Fri 8:00–18:00
                  <br />
                  Sat 9:00–14:00
                </p>
                <a href="tel:+15125550142" tabIndex={open ? 0 : -1} className="text-2xl tracking-tight text-ivory tabular-nums hover:text-mint sm:col-span-2">
                  (512) 555-0142
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function MenuButton({ open, onClick }: { open: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      className="grid size-12 place-items-center border-l border-ivory/75 transition-colors hover:bg-ivory/10 md:size-14"
    >
      <span className="relative block h-4 w-7">
        <span className={`absolute left-0 h-[2px] w-full rounded-full bg-current transition-all duration-500 ${open ? "top-[7px] rotate-45" : "top-0"}`} />
        <span className={`absolute top-[7px] left-0 h-[2px] w-full rounded-full bg-current transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`} />
        <span className={`absolute left-0 h-[2px] w-full rounded-full bg-current transition-all duration-500 ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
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
    <div className="pointer-events-none absolute inset-x-0 top-0 h-[calc(58svh+9rem)] overflow-hidden [container-type:size] lg:h-full">
      <div className={BOX}>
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
      <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-teal-950 from-[12%] via-teal-950/60 to-transparent lg:h-[18%] lg:from-teal-950/50 lg:from-0% lg:via-teal-950/5" />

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

/* ---------- Treatments: one screen. All six rows are always visible (one line each, fixed height);
   hovering or clicking a row swaps the preview and its details on the right. Nothing expands,
   so the section never changes height. ---------- */
export function Treatments({ items, children }: { items: Treatment[]; children: ReactNode }) {
  const [a, setA] = useState(0);
  const t = items[a];
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-10 lg:h-full lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
      <div className="flex min-w-0 flex-col lg:justify-center">
        {children}

        {/* phones: swipeable cards, each one carries its own photo and details */}
        <div
          aria-label="Treatments"
          className="-mx-5 mt-8 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 md:scroll-px-10 [scrollbar-width:none] md:-mx-10 md:px-10 lg:hidden [&::-webkit-scrollbar]:hidden"
        >
          {items.map((x, n) => (
            <article
              key={x.title}
              data-reveal
              style={{ ["--d" as string]: `${200 + n * 60}ms` }}
              className="w-[80vw] max-w-[22rem] shrink-0 snap-start bg-white/70"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-bone">
                <Image src={x.img} alt={x.title} fill sizes="80vw" className="object-cover" />
              </div>
              <div className="p-5">
                <h3 className="text-xl tracking-tight">{x.title}</h3>
                <p className="mt-1 text-sm text-ink/60 tabular-nums">
                  From <span className="text-teal">{x.from}</span> · {x.time}
                </p>
                <p className="mt-3 text-[0.95rem] leading-relaxed text-ink/80">{x.body}</p>
                <a href="#book" className="mt-4 inline-flex items-center gap-2 border-b border-current pb-0.5 text-sm font-medium text-teal">
                  Book consult <span aria-hidden>→</span>
                </a>
              </div>
            </article>
          ))}
        </div>
        <p className="mt-3 text-sm text-ink/50 lg:hidden" aria-hidden>
          Swipe to see all six →
        </p>

        <ul className="mt-8 hidden border-t border-ink/15 lg:mt-[3svh] lg:block">
          {items.map((x, n) => {
            const on = a === n;
            return (
              <li key={x.title} data-reveal style={{ ["--d" as string]: `${200 + n * 60}ms` }}>
                <button
                  onClick={() => setA(n)}
                  onMouseEnter={() => setA(n)}
                  onFocus={() => setA(n)}
                  aria-pressed={on}
                  className="group flex w-full items-center justify-between gap-6 border-b border-ink/15 py-3.5 text-left lg:py-[min(1rem,1.7svh)]"
                >
                  <span
                    className={`flex items-center text-[clamp(1.15rem,1.7vw,1.55rem)] tracking-tight transition-colors duration-300 ${
                      on ? "text-ink" : "text-ink/45 group-hover:text-ink/75"
                    }`}
                  >
                    <span aria-hidden className={`mr-3 h-px bg-teal transition-[width] duration-500 ease-out-expo ${on ? "w-8" : "w-0"}`} />
                    {x.title}
                  </span>
                  <span className={`shrink-0 text-sm whitespace-nowrap tabular-nums transition-colors ${on ? "text-teal" : "text-ink/50"}`}>from {x.from}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      <div
        data-reveal="open"
        style={{ ["--d" as string]: "200ms", ["--cover" as string]: "var(--color-ivory)" }}
        className="relative hidden overflow-hidden bg-bone text-ivory lg:block lg:h-full"
      >
        {items.map((x, n) => (
          <Image
            key={x.title}
            src={x.img}
            alt={n === a ? x.title : ""}
            fill
            sizes="(min-width:1024px) 55vw, 100vw"
            className={`object-cover transition-[opacity,transform] duration-700 ease-out-expo ${
              a === n ? "scale-100 opacity-100" : "scale-[1.04] opacity-0"
            }`}
          />
        ))}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent" />
        <div key={a} className="hero-in absolute inset-x-0 bottom-0 p-6 md:p-10" style={{ animationDuration: "0.6s" }}>
          <h3 className="text-[clamp(1.5rem,2.2vw,2.1rem)] leading-tight font-normal tracking-[0.08em] uppercase">{t.title}</h3>
          <p className="mt-3 max-w-lg leading-relaxed text-ivory/85">{t.body}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-8 gap-y-3 text-sm">
            <span>
              <span className="text-ivory/60">From </span>
              {t.from}
            </span>
            <span>
              <span className="text-ivory/60">Chair time </span>
              {t.time}
            </span>
            <a
              href="#book"
              className="ml-auto inline-flex items-center gap-3 rounded-sm border border-gold/70 px-5 py-2.5 text-xs font-medium tracking-[0.14em] uppercase transition-colors hover:bg-ivory hover:text-ink"
            >
              Book consult <span aria-hidden>→</span>
            </a>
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
  return (
    <div onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="grid items-end gap-10 lg:grid-cols-[1fr_280px]">
        <div className="grid" aria-live="polite">
          {items.map((q, n) => (
            <blockquote
              key={q.name}
              aria-hidden={n !== i}
              className={`[grid-area:1/1] transition-[opacity,transform] duration-700 ease-out-expo ${
                n === i ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
              }`}
            >

            <p className="text-[clamp(1.7rem,3.6vw,3.3rem)] leading-[1.12] tracking-[-0.02em] text-ivory">
              <span className="serif-i text-mint">“</span>
              {q.quote}
              <span className="serif-i text-mint">”</span>
            </p>
            <footer className="mt-10 flex items-center gap-4">
              <span className="relative size-14 overflow-hidden rounded-full">
                <Image src={q.img} alt="" fill sizes="56px" className="object-cover" />
              </span>
              <span>
                <span className="block font-medium">{q.name}</span>
                <span className="text-sm text-ivory/55">{q.tag}</span>
              </span>
              <span className="ml-auto text-mint" aria-label="5 out of 5 stars">
                ★★★★★
              </span>
            </footer>
            </blockquote>
          ))}
        </div>
        <div className="flex items-center justify-center gap-3 lg:justify-end">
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
          // placeholder tiles hold the grid's exact height until the dates are computed
          <div aria-hidden className="mt-4 grid grid-cols-5 gap-2">
            {Array.from({ length: 10 }, (_, k) => (
              <span key={k} className="h-[6.25rem] rounded-sm border border-ink/12 bg-white" />
            ))}
          </div>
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
