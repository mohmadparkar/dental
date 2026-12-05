"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  ArrowRightIcon,
  ArrowUpIcon,
  ArrowUpRightIcon,
  ChatCircleDotsIcon,
  CheckCircleIcon,
  EnvelopeSimpleIcon,
  HeadsetIcon,
  MapPinIcon,
  PhoneCallIcon,
} from "@phosphor-icons/react";

export type Doctor = { name: string; role: string; creds: string; img: string };
export type Slide = { src: string; alt: string };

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
            // also reveal what is already above the screen (a reload or a jump landed past it)
            if (!e.isIntersecting && e.boundingClientRect.bottom > 0) return;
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

    // Safety net: a fast flick can carry an element straight through its trigger zone between two
    // observer callbacks, so it never "intersects". Anything already above the screen is shown.
    let raf = 0;
    const sweep = () => {
      raf = 0;
      document.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-in),[data-count]:not(.is-in)").forEach((el) => {
        if (el.getBoundingClientRect().top < window.innerHeight * 0.5) {
          const late = el.closest<HTMLElement>("[data-late]");
          if (late) late.querySelectorAll<HTMLElement>("[data-reveal],[data-count]").forEach(show);
          else show(el);
        }
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sweep);
    };
    addEventListener("scroll", onScroll, { passive: true });

    // vignettes only animate while on screen
    const play = new IntersectionObserver((es) => es.forEach((e) => e.target.classList.toggle("is-playing", e.isIntersecting)), {
      rootMargin: "10% 0px",
    });
    document.querySelectorAll(".vg").forEach((el) => play.observe(el));

    return () => {
      removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      play.disconnect();
      io.disconnect();
      late.disconnect();
      edge.disconnect();
      lineWatch.disconnect();
    };
  }, []);
  return null;
}

/* ---------- Navigation: logo, Melon, the opening list and a menu button on every screen size.
   The menu opens full screen (after the reference): large tracked-caps links staggering in,
   with gold-headed groups for the dentists and the visit. ---------- */
// premium icon set (Phosphor), duotone so the second tone picks up the current colour softly
const ChatIcon = ({ size = 20 }: { size?: number }) => <ChatCircleDotsIcon size={size} weight="duotone" aria-hidden />;
const MailIcon = () => <EnvelopeSimpleIcon size={18} weight="duotone" aria-hidden />;

/* frosted glass that reads its ground: clear and dark-on-light over cream sections,
   smoky and light-on-dark over the greens and photos */
const glass = (light: boolean) =>
  `backdrop-blur-xl backdrop-saturate-150 transition-[background-color,color,border-color,box-shadow] duration-500 ${
    light
      ? "border-white/70 bg-white/45 text-ink [--nb:rgba(18,33,26,.14)] shadow-[inset_0_1px_0_rgba(255,255,255,.8),0_12px_32px_-14px_rgba(18,33,26,.35)] [&_a:hover]:bg-ink/[0.06] [&_button:hover]:bg-ink/[0.06]"
      : "border-white/25 bg-white/[0.09] text-ivory [--nb:rgba(255,255,255,.22)] shadow-[inset_0_1px_0_rgba(255,255,255,.2),0_12px_32px_-14px_rgba(0,0,0,.55)] [&_a:hover]:bg-white/10 [&_button:hover]:bg-white/10"
  }`;

const MENU = [
  ["Home", "#hero"],
  ["Meet Melon", "#melon"],
  ["What a visit looks like", "#visit"],
  ["Your privacy", "#privacy"],
  ["Who does what", "#roles"],
  ["Your dentists", "#dentists"],
  ["Join the opening list", "#join"],
] as const;

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [far, setFar] = useState(false);
  // what is under the nav box (top) and the back-to-top button (bottom): light or dark ground
  const [lightTop, setLightTop] = useState(false);
  const [lightBottom, setLightBottom] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("#hero");

  useEffect(() => {
    const on = () => {
      setScrolled(window.scrollY > 24);
      // look at what is actually under each control (skipping the controls themselves):
      // anything inside a [data-nav="light"] block reads as a light ground
      const at = (x: number, y: number) => {
        const under = document.elementsFromPoint(x, y).find((el) => !el.closest("header, [data-glass]"));
        return !!under?.closest('[data-nav="light"]');
      };
      setLightTop(at(window.innerWidth - 60, 40));
      setLightBottom(at(window.innerWidth - 40, window.innerHeight - 40));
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
  const tab = open ? 0 : -1;

  return (
    <>
      {/* overlay navigation: no bar, just the logo (over the hero) and one outlined button box */}
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50">
        <div className="flex items-start justify-between px-4 pt-4 md:px-6 md:pt-5">
          <Logo
            className={`text-legible pointer-events-auto mt-1.5 text-ivory transition-opacity duration-500 md:mt-2.5 ${
              scrolled && !open ? "pointer-events-none opacity-0" : "opacity-100"
            }`}
          />
          <div className={`pointer-events-auto flex border ${glass(lightTop && !open)}`}>
            <a href="#melon" onClick={close} className="group hidden h-12 items-center gap-3 px-5 transition-colors md:h-14 xl:flex">
              <ChatIcon />
              <span className="leading-tight">
                <span className="block text-[0.7rem] tracking-wide opacity-65">Questions, any hour</span>
                <span className="block text-[0.95rem] font-medium">Talk to Melon</span>
              </span>
            </a>
            <a href="#melon" onClick={close} aria-label="Talk to Melon" className="grid size-12 place-items-center transition-colors md:size-14 xl:hidden">
              <ChatIcon />
            </a>
            <a
              href="#join"
              onClick={close}
              className="hidden h-12 items-center gap-2.5 border-l border-[color:var(--nb)] px-6 text-[0.9rem] font-medium transition-colors sm:flex md:h-14"
            >
              <MailIcon />
              Join the opening list
            </a>
            <MenuButton open={open} onClick={() => setOpen(!open)} />
          </div>
        </div>
      </header>

      {/* back to top: appears once the hero is behind you, styled like the nav box */}
      <button
        type="button"
        aria-label="Back to top"
        data-glass
        tabIndex={far && !open ? 0 : -1}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className={`fixed right-4 bottom-4 z-40 grid size-12 place-items-center border ${glass(lightBottom)} transition-[opacity,transform,background-color,color,border-color] duration-500 ease-out-expo md:right-6 md:bottom-6 md:size-14 ${
          far && !open ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
      >
        <ArrowUpIcon size={20} weight="bold" aria-hidden />
      </button>

      {/* full-screen menu */}
      <div
        aria-hidden={!open}
        className={`fixed inset-0 z-40 overflow-y-auto bg-teal-950 text-ivory transition-opacity duration-500 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <div className="mx-auto flex min-h-full max-w-[1320px] flex-col justify-center px-5 pt-28 pb-12 md:px-10 lg:pt-32">
          <nav aria-label="Main menu" className="flex flex-col gap-1 lg:gap-2">
            {MENU.map(([label, href], i) => (
              <a
                key={href}
                href={href}
                onClick={close}
                tabIndex={tab}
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
      className="grid size-12 place-items-center border-l border-[color:var(--nb)] transition-colors md:size-14"
    >
      <span className="relative block h-4 w-7">
        <span className={`absolute left-0 h-[2px] w-full rounded-full bg-current transition-all duration-500 ${open ? "top-[7px] rotate-45" : "top-0"}`} />
        <span className={`absolute top-[7px] left-0 h-[2px] w-full rounded-full bg-current transition-opacity duration-300 ${open ? "opacity-0" : "opacity-100"}`} />
        <span className={`absolute left-0 h-[2px] w-full rounded-full bg-current transition-all duration-500 ${open ? "top-[7px] -rotate-45" : "top-[14px]"}`} />
      </span>
    </button>
  );
}

/* the watermelon mark: pink flesh, two seeds, a cream-and-green rind underneath */
export function Mark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" aria-hidden className="shrink-0">
      <circle cx="50" cy="54" r="46" fill="#218E3E" />
      <circle cx="50" cy="48" r="43" fill="#F3F9E3" />
      <circle cx="50" cy="46" r="38" fill="#FF4F6E" />
      <path d="M38.5 33c-4.6 3.8-7.3 8-7.3 11.4a6.3 6.3 0 0 0 12.6 0c0-3.6-1.9-8-5.3-11.4Z" fill="#fff" />
      <path d="M61.5 33c-3.4 3.4-5.3 7.8-5.3 11.4a6.3 6.3 0 0 0 12.6 0c0-3.4-2.7-7.6-7.3-11.4Z" fill="#fff" />
    </svg>
  );
}

export function Logo({ className = "" }: { className?: string }) {
  return (
    <a href="#hero" className={`flex items-center gap-2.5 ${className}`} aria-label="Watermelon Dental, home">
      <Mark />
      <span className="leading-none">
        <span className="font-display block text-[1.2rem] font-bold tracking-[-0.03em]">watermelon</span>
        <span className="font-display mt-1 block text-[0.72rem] font-medium tracking-[0.42em] opacity-75">dental</span>
      </span>
    </a>
  );
}

/* ---------- Full-bleed hero slideshow ----------
   One box sized like object-cover via container units; desktop pins it to full width so the
   photos are cropped as little as possible, and its bottom fades into the hero. */
const BOX =
  "absolute top-1/2 left-1/2 aspect-[1376/768] w-[max(100cqw,calc(100cqh*1376/768))] -translate-1/2";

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

      {/* phones only: the photo sits on top and melts into the green the text and doctors sit on
          (laptops keep the photo clean, edge to edge) */}
      <div className="absolute inset-x-0 top-0 h-44 bg-gradient-to-b from-teal-950/45 via-teal-950/15 to-transparent lg:hidden" />
      <div className="absolute inset-x-0 bottom-0 h-[60%] bg-gradient-to-t from-teal-950 from-[12%] via-teal-950/60 to-transparent lg:hidden" />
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
        aria-label="Next dentist"
        className="group absolute top-0 left-0 z-10 flex h-9 w-[4.75rem] items-center gap-1.5 text-[0.8rem] text-ivory/75 hover:text-ivory"
      >
        Next <span className="transition-transform group-hover:translate-x-0.5">›</span>
      </button>
      <div
        ref={ref}
        aria-label="Our dentists"
        className="flex cursor-grab snap-x snap-mandatory gap-2 overflow-x-auto overflow-y-hidden overscroll-x-contain [scrollbar-width:none] active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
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

/* ---------- Melon chat. A working chat front end: type anything, answers stream in word by word,
   some come with an action card. The answers are matched locally from what the practice has approved,
   so nothing typed here leaves the page. To put a real model behind it, replace `reply()`.
   The thread scrolls inside the panel, so the page never jumps. ---------- */
type Card = "join" | "map" | "911" | "person";
type Msg = { id: number; me: boolean; text: string; card?: Card };

const SUGGEST = [
  "I'm nervous about the dentist",
  "Is my information private?",
  "Do you speak Spanish?",
  "Where are you?",
  "Book a visit",
  "I have a toothache",
  "Talk to a person",
];

const INTENTS: { test: RegExp; text: string; card?: Card }[] = [
  {
    test: /(swell|breath|bleed(ing)? (that )?(won'?t|will not|doesn'?t) stop|can'?t stop bleeding|911|emergency)/i,
    text: "If you have severe swelling, trouble breathing or bleeding that won't stop, please call 911 now. I'm an AI and can't assess symptoms, but I'll make sure our team knows you reached out.",
    card: "911",
  },
  {
    test: /(tooth ?ache|pain|hurt|sore|ache|broke|chipped|crack)/i,
    text: "I'm sorry it hurts. I'm an AI, so I can't look at it or give medical advice, but I can pass this straight to our team. If you have severe swelling, trouble breathing or bleeding that won't stop, call 911.",
    card: "person",
  },
  {
    test: /(nervous|anxious|anxiety|scared|afraid|fear|phobia|worried)/i,
    text: "That's very common, and you're in good hands. If you'd like, I'll remember that dentists make you nervous, so your dentist knows before you arrive and you never have to explain it twice.",
  },
  {
    test: /(privat|privacy|data|information|secure|security|record|hipaa|share)/i,
    text: "Your records stay with the practice, on systems it controls, never in consumer AI apps. Each assistant sees only what its job needs, everything it does is logged, and I only remember what you agree to share.",
  },
  {
    test: /(language|speak|spanish|espa[nñ]ol|tamil|arabic|عرب|தமிழ்|english|translate)/i,
    text: "We speak English, Español, தமிழ் and العربية. Tell me which you prefer and I'll remember it for next time.",
  },
  {
    test: /(where|address|location|located|direction|map|parking|sugar land|find you)/i,
    text: "We're at 7215 New Territory Blvd, Sugar Land, TX 77479. We open in February 2027.",
    card: "map",
  },
  {
    test: /(book|appointment|schedule|visit|slot|available|opening|open|when)/i,
    text: "Booking opens shortly before we do in February 2027. Join the opening list and we'll email you before anyone else.",
    card: "join",
  },
  {
    test: /(insurance|cost|price|pay|afford|estimate|fee|how much)/i,
    text: "We check your insurance benefits ahead of time, and your dentist gives you the plan, the alternatives and an estimate in plain language before anything starts.",
  },
  {
    test: /(dentist|doctor|dr\.?|who|jude|roy|karmen|battikha|team)/i,
    text: "Watermelon Dental is independent and owned by the two dentists who will treat you: Dr. Jude Roy and Dr. Karmen Battikha.",
  },
  {
    test: /(person|human|someone|staff|real|call|phone|speak to)/i,
    text: "Of course. I'll hand you to a member of our team whenever you ask, no questions.",
    card: "person",
  },
  {
    test: /(are you (an )?(ai|bot|robot|human)|who are you|what are you)/i,
    text: "I'm Melon, an AI assistant. I'll always tell you that, and I'll hand you to a person whenever you ask.",
  },
  { test: /^(hi|hey|hello|hola|yo|good (morning|afternoon|evening))\b/i, text: "Hello! I'm Melon. Ask me anything about Watermelon Dental, or pick one of the suggestions below." },
  { test: /(thank|thanks|great|perfect|cool)/i, text: "You're welcome. Anything else I can help with?" },
];

// swap this for a call to a real model (server route) when the practice is ready
function reply(q: string): Omit<Msg, "id" | "me"> {
  const hit = INTENTS.find((i) => i.test.test(q));
  return hit
    ? { text: hit.text, card: hit.card }
    : {
        text: "I'm still learning, and in this preview I only know a few things: our location, opening, languages, privacy and how visits work. Try one of the suggestions, or ask for a person.",
      };
}

const Avatar = () => (
  <span className="mt-0.5 shrink-0">
    <Mark size={28} />
  </span>
);

function ActionCard({ card }: { card: Card }) {
  const base = "mt-2 flex items-center justify-between gap-4 rounded-xl border px-4 py-3 text-sm font-medium transition-colors";
  if (card === "join")
    return (
      <a href="#join" className={`${base} border-rind/30 bg-white hover:border-rind`}>
        <span>
          <span className="block text-ink">Join the opening list</span>
          <span className="font-normal text-ink/55">One email when booking opens</span>
        </span>
        <ArrowRightIcon size={18} weight="bold" className="text-rind" aria-hidden />
      </a>
    );
  if (card === "map")
    return (
      <a href="https://maps.google.com/?q=7215+New+Territory+Blvd,+Sugar+Land,+TX+77479" target="_blank" rel="noreferrer" className={`${base} border-ink/10 bg-white hover:border-rind`}>
        <span className="flex items-center gap-3">
          <MapPinIcon size={24} weight="duotone" className="text-melon" aria-hidden />
          <span>
            <span className="block text-ink">7215 New Territory Blvd</span>
            <span className="font-normal text-ink/55">Open in Google Maps</span>
          </span>
        </span>
        <ArrowUpRightIcon size={18} weight="bold" className="text-rind" aria-hidden />
      </a>
    );
  if (card === "911")
    return (
      <a href="tel:911" className={`${base} border-melon bg-melon text-white hover:bg-[#e8405e]`}>
        <span className="flex items-center gap-2.5">
          <PhoneCallIcon size={20} weight="fill" aria-hidden />
          Call 911
        </span>
        <ArrowRightIcon size={18} weight="bold" aria-hidden />
      </a>
    );
  return (
    <p className={`${base} border-ink/10 bg-white text-ink`}>
      <span className="flex items-center gap-2.5">
        <HeadsetIcon size={20} weight="duotone" className="text-rind" aria-hidden />
        Handing you to our team
      </span>
      <span className="font-normal text-ink/50">after we open</span>
    </p>
  );
}

export function MelonChat({ mascot }: { mascot?: React.ReactNode }) {
  const [log, setLog] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [stream, setStream] = useState<{ id: number; words: number } | null>(null);
  const [draft, setDraft] = useState("");
  const box = useRef<HTMLDivElement>(null);
  const nextId = useRef(1);
  const busy = typing || stream !== null;

  // keep the newest line in view, scrolling the thread itself rather than the page
  useEffect(() => {
    const el = box.current;
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: "smooth" });
  }, [log, typing, stream]);

  // reveal the answer word by word, like a model streaming
  useEffect(() => {
    if (!stream) return;
    const msg = log.find((m) => m.id === stream.id);
    const total = msg ? msg.text.split(" ").length : 0;
    if (stream.words >= total) {
      const t = setTimeout(() => setStream(null), 0);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => setStream({ id: stream.id, words: stream.words + 2 }), 45);
    return () => clearTimeout(t);
  }, [stream, log]);

  const send = (q: string) => {
    const text = q.trim();
    if (!text || busy) return;
    setDraft("");
    setLog((l) => [...l, { id: nextId.current++, me: true, text }]);
    setTyping(true);
    setTimeout(() => {
      const id = nextId.current++;
      setTyping(false);
      setLog((l) => [...l, { id, me: false, ...reply(text) }]);
      setStream({ id, words: 0 });
    }, 650);
  };

  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    send(draft);
  };

  const asked = new Set(log.filter((m) => m.me).map((m) => m.text));
  const chips = SUGGEST.filter((c) => !asked.has(c));

  return (
    <div className="flex h-[min(30rem,68svh)] min-w-0 flex-col overflow-hidden rounded-[22px] border border-ink/10 bg-white shadow-[0_40px_80px_-50px_rgba(18,33,26,.55)] lg:h-[min(41rem,calc(100svh-9rem))]">
      {/* header */}
      <div className="flex items-center gap-3 border-b border-ink/8 px-5 py-3.5">
        <Mark size={36} />
        <p className="leading-tight">
          <span className="font-display block font-semibold">Melon</span>
          <span className="flex items-center gap-1.5 text-[0.8rem] text-ink/55">
            AI assistant<span className="max-sm:hidden">, replies instantly</span>
          </span>
        </p>
        {log.length > 0 && (
          <button
            type="button"
            onClick={() => {
              setLog([]);
              setStream(null);
            }}
            disabled={busy}
            className="ml-auto text-sm whitespace-nowrap text-ink/60 underline-offset-4 transition-colors hover:text-ink hover:underline disabled:opacity-50"
          >
            New chat
          </button>
        )}
      </div>

      {/* thread */}
      <div ref={box} aria-live="polite" className="min-h-0 flex-1 overflow-y-auto bg-[#fbfdf7] px-4 py-5 md:px-6">
        {log.length === 0 ? (
          <div className="flex h-full flex-col items-center justify-center text-center">
            <div className="w-24 md:w-36">{mascot}</div>
            <p className="font-display mt-4 text-[1.6rem] leading-tight font-bold tracking-[-0.03em]">Hi, I&rsquo;m Melon.</p>
            <p className="mt-1.5 max-w-xs text-ink/60">The AI at our front desk. Ask me anything about Watermelon Dental.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {log.map((m) => {
              const live = stream?.id === m.id;
              const text = live ? m.text.split(" ").slice(0, stream.words).join(" ") : m.text;
              return m.me ? (
                <p key={m.id} className="hero-in ml-auto w-fit max-w-[80%] rounded-2xl rounded-br-md bg-teal-950 px-4 py-2.5 text-[0.95rem] leading-relaxed text-ivory" style={{ animationDuration: ".4s" }}>
                  {m.text}
                </p>
              ) : (
                <div key={m.id} className="flex max-w-[88%] gap-2.5">
                  <Avatar />
                  <div className="min-w-0">
                    <p className="rounded-2xl rounded-tl-md bg-mint px-4 py-2.5 text-[0.95rem] leading-relaxed text-ink">
                      {text}
                      {live && <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] animate-pulse bg-ink/60" />}
                    </p>
                    {!live && m.card && <ActionCard card={m.card} />}
                  </div>
                </div>
              );
            })}
            {typing && (
              <div className="flex gap-2.5" aria-label="Melon is typing">
                <Avatar />
                <p className="inline-flex gap-1 rounded-2xl rounded-tl-md bg-mint px-4 py-3.5">
                  {[0, 1, 2].map((d) => (
                    <span key={d} className="size-1.5 animate-bounce rounded-full bg-ink/45" style={{ animationDelay: `${d * 120}ms` }} />
                  ))}
                </p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* suggestions + composer */}
      <div className="border-t border-ink/8 bg-white px-3 pt-3 pb-3 md:px-4">
        {chips.length > 0 && (
          <div className="-mx-3 mb-3 flex gap-2 overflow-x-auto overflow-y-hidden px-3 [scrollbar-width:none] md:-mx-4 md:px-4 [&::-webkit-scrollbar]:hidden">
            {chips.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => send(c)}
                disabled={busy}
                className="shrink-0 rounded-lg border border-rind/35 px-3.5 py-2 text-[0.85rem] whitespace-nowrap text-ink transition-colors hover:border-rind hover:bg-rind hover:text-white disabled:opacity-50"
              >
                {c}
              </button>
            ))}
          </div>
        )}
        <form onSubmit={submit} className="flex items-center gap-2 rounded-xl border border-ink/15 bg-white py-1.5 pr-1.5 pl-4 transition-colors focus-within:border-rind">
          <label htmlFor="melon-q" className="sr-only">
            Message Melon
          </label>
          <input
            id="melon-q"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Ask Melon anything…"
            autoComplete="off"
            maxLength={300}
            className="min-w-0 flex-1 bg-transparent py-2 text-[0.95rem] text-ink outline-none placeholder:text-ink/40"
          />
          <button
            aria-label="Send"
            disabled={!draft.trim() || busy}
            className="grid size-10 shrink-0 place-items-center rounded-lg bg-melon text-white transition-[background-color,opacity,transform] hover:bg-[#e8405e] active:scale-95 disabled:opacity-35"
          >
            <ArrowUpIcon size={18} weight="bold" aria-hidden />
          </button>
        </form>
        <p className="mt-2 px-2 text-center text-[0.72rem] text-ink/45">
          Preview: answers are scripted by the practice and nothing you type leaves this page. Melon doesn&rsquo;t give medical advice.
        </p>
      </div>
    </div>
  );
}

/* ---------- Opening list. Front end only for now: wire the submit to the real list before launch. ---------- */
export function OpeningList() {
  const [done, setDone] = useState(false);
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDone(true);
  };

  // fixed min-height on both states so the ticket never changes size
  if (done)
    return (
      <div className="hero-in flex min-h-[11.5rem] flex-col justify-center" aria-live="polite">
        <p className="font-display flex items-center gap-3 text-[1.6rem] leading-tight font-bold tracking-[-0.03em]">
          <CheckCircleIcon size={38} weight="fill" className="shrink-0 text-rind" aria-hidden />
          You&rsquo;re on the list.
        </p>
        <p className="mt-3 max-w-md leading-relaxed text-ink/70">We&rsquo;ll email you when booking opens, before anyone else. See you in Sugar Land.</p>
        <button onClick={() => setDone(false)} className="mt-5 self-start text-sm font-medium text-rind underline underline-offset-4">
          Add another email
        </button>
      </div>
    );

  return (
    <form onSubmit={submit} className="flex min-h-[11.5rem] flex-col justify-center">
      <label className="text-sm font-medium text-ink/70" htmlFor="join-email">
        Your email
      </label>
      <div className="mt-2 flex flex-col gap-2 rounded-xl border border-ink/15 bg-white p-1.5 transition-colors focus-within:border-rind sm:flex-row">
        <input
          id="join-email"
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="you@example.com"
          className="h-12 min-w-0 flex-1 bg-transparent px-4 text-[1rem] outline-none placeholder:text-ink/35"
        />
        <button className="group inline-flex h-12 items-center justify-center gap-2.5 rounded-lg bg-teal-950 px-6 font-medium text-ivory transition-colors hover:bg-rind active:translate-y-px">
          Save my spot
          <ArrowRightIcon size={18} weight="bold" aria-hidden className="transition-transform duration-300 group-hover:translate-x-1" />
        </button>
      </div>
      <p className="mt-3 text-sm text-ink/55">One email when booking opens. No spam, never shared.</p>
    </form>
  );
}

/* ---------- Days until opening month (client-only so the static page never shows a stale number) ---------- */
export function Countdown() {
  const [days, setDays] = useState<number | null>(null);
  useEffect(() => {
    const id = requestAnimationFrame(() =>
      // February 1 2027, start of the opening month, Central time
      setDays(Math.max(0, Math.ceil((Date.UTC(2027, 1, 1, 6) - Date.now()) / 86_400_000))),
    );
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <span className="tabular-nums" aria-live="polite">
      {days ?? "—"}
    </span>
  );
}

/* ---------- Live Sugar Land time (Central), for "Melon answers 24/7": proof by the clock ---------- */
export function SugarLandTime() {
  const [t, setT] = useState<{ time: string; day: string } | null>(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", hour: "numeric", minute: "2-digit" });
    const day = new Intl.DateTimeFormat("en-US", { timeZone: "America/Chicago", weekday: "long" });
    const tick = () => {
      const now = new Date();
      setT({ time: fmt.format(now).toLowerCase(), day: day.format(now) });
    };
    const first = requestAnimationFrame(tick);
    const id = setInterval(tick, 15_000);
    return () => {
      cancelAnimationFrame(first);
      clearInterval(id);
    };
  }, []);
  return (
    <>
      <span className="block tabular-nums">{t?.time ?? "9:00 pm"}</span>
      <span className="font-sans mt-3 block text-lg leading-snug font-normal tracking-normal whitespace-normal text-white/85">
        {t ? `${t.day} in Sugar Land. Melon is answering.` : "Any hour in Sugar Land. Melon is answering."}
      </span>
    </>
  );
}
