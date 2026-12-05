"use client";

/* Who does what, as a hub (adapted from a 21st.dev automation hero, without its dependencies):
   the AI team's busywork on the left tracks, the dentists' decisions on the right, and each
   piece of busywork routed to the decision it prepares for. A pulse runs along the active pair;
   it cycles on its own and follows hover / tap / focus. Pulse = CSS keyframes (.hub-pulse). */
import Image from "next/image";
import { useEffect, useId, useMemo, useState, type ReactNode } from "react";
import { Mark } from "./interactive";
import {
  ArrowRightIcon,
  CalendarCheckIcon,
  ChatCircleTextIcon,
  ClipboardTextIcon,
  NotepadIcon,
  PillIcon,
  ShieldCheckIcon,
  SignatureIcon,
  ToothIcon,
} from "@phosphor-icons/react";

type Side = "ai" | "dentist";
type Node = { id: string; name: string; icon: ReactNode };
type Rule = { id: string; ai: string; dentist: string; text: string };

const P = "#FF4F6E";
const G = "#35C05A";
const C = "#F3F9E3";

/* premium duotone icons (Phosphor): leaf green for the AI's work, melon pink for the dentists' */
const ai = "size-6 text-leaf xl:size-7";
const dr = "size-6 text-melon xl:size-7";
const ICON = {
  booking: <CalendarCheckIcon weight="duotone" className={ai} aria-hidden />,
  forms: <ClipboardTextIcon weight="duotone" className={ai} aria-hidden />,
  insurance: <ShieldCheckIcon weight="duotone" className={ai} aria-hidden />,
  aftercare: <ChatCircleTextIcon weight="duotone" className={ai} aria-hidden />,
  diagnosis: <ToothIcon weight="duotone" className={dr} aria-hidden />,
  plan: <NotepadIcon weight="duotone" className={dr} aria-hidden />,
  rx: <PillIcon weight="duotone" className={dr} aria-hidden />,
  notes: <SignatureIcon weight="duotone" className={dr} aria-hidden />,
};

const AI: Node[] = [
  { id: "booking", name: "Booking & reminders", icon: ICON.booking },
  { id: "forms", name: "Forms & paperwork", icon: ICON.forms },
  { id: "insurance", name: "Insurance benefits", icon: ICON.insurance },
  { id: "aftercare", name: "Aftercare messages", icon: ICON.aftercare },
];
const DENTIST: Node[] = [
  { id: "diagnosis", name: "Diagnosis", icon: ICON.diagnosis },
  { id: "plan", name: "Treatment plan", icon: ICON.plan },
  { id: "rx", name: "Prescriptions", icon: ICON.rx },
  { id: "notes", name: "Clinical notes", icon: ICON.notes },
];
const RULES: Rule[] = [
  { id: "r1", ai: "booking", dentist: "diagnosis", text: "Mellie books the visit and sends reminders. Your dentist examines and diagnoses." },
  { id: "r2", ai: "forms", dentist: "notes", text: "Forms arrive filled in and an AI scribe drafts notes. Your dentist reviews and signs them." },
  { id: "r3", ai: "insurance", dentist: "plan", text: "Benefits are checked ahead. Your dentist's plan comes with a plain-language estimate." },
  { id: "r4", ai: "aftercare", dentist: "rx", text: "Mellie sends your dentist's aftercare. Any prescription is your dentist's call alone." },
];

type Track = { x: number; y: number; tail: string; from: { x: number; y: number }; main: string };
const LEFT: Track[] = [
  { x: 168, y: 88, from: { x: 72, y: 32 }, tail: "M 72 32 L 168 88", main: "M 168 88 L 204 109 C 234 126.5, 256 186, 296 186 L 335 186" },
  { x: 204, y: 174, from: { x: 138, y: 174 }, tail: "M 138 174 L 204 174", main: "M 204 174 C 248 174, 258 208, 298 208 L 335 208" },
  { x: 204, y: 266, from: { x: 138, y: 266 }, tail: "M 138 266 L 204 266", main: "M 204 266 C 248 266, 258 232, 298 232 L 335 232" },
  { x: 168, y: 352, from: { x: 72, y: 408 }, tail: "M 72 408 L 168 352", main: "M 168 352 L 204 331 C 234 313.5, 256 254, 296 254 L 335 254" },
];
const RIGHT: Track[] = [
  { x: 952, y: 88, from: { x: 1048, y: 32 }, tail: "M 952 88 L 1048 32", main: "M 785 186 L 824 186 C 864 186, 886 126.5, 916 109 L 952 88" },
  { x: 916, y: 174, from: { x: 982, y: 174 }, tail: "M 916 174 L 982 174", main: "M 785 208 L 822 208 C 862 208, 872 174, 916 174" },
  { x: 916, y: 266, from: { x: 982, y: 266 }, tail: "M 916 266 L 982 266", main: "M 785 232 L 822 232 C 862 232, 872 266, 916 266" },
  { x: 952, y: 352, from: { x: 1048, y: 408 }, tail: "M 952 352 L 1048 408", main: "M 785 254 L 824 254 C 864 254, 886 313.5, 916 331 L 952 352" },
];

const LINE = "rgba(249,252,241,.18)";

function NodeButton({
  node,
  side,
  active,
  onPick,
  onHover,
  className = "",
  style,
}: {
  node: Node;
  side: Side;
  active: boolean;
  onPick: () => void;
  onHover: (on: boolean) => void;
  className?: string;
  style?: React.CSSProperties;
}) {
  return (
    <button
      type="button"
      style={style}
      onClick={onPick}
      onMouseEnter={() => onHover(true)}
      onMouseLeave={() => onHover(false)}
      onFocus={() => onHover(true)}
      onBlur={() => onHover(false)}
      aria-pressed={active}
      aria-label={`${side === "ai" ? "AI team" : "Your dentist"}: ${node.name}`}
      title={node.name}
      className={`group flex flex-col items-center gap-2 ${className}`}
    >
      <span
        className={`grid size-12 place-items-center xl:size-16 rounded-full border bg-[#0d3a20] transition-[transform,border-color,box-shadow] duration-200 group-active:scale-95 ${
          active
            ? side === "ai"
              ? "border-leaf/80 shadow-[0_0_0_6px_rgba(53,192,90,.15)]"
              : "border-melon/80 shadow-[0_0_0_6px_rgba(255,79,110,.15)]"
            : "border-white/15 group-hover:border-white/40"
        }`}
      >
        {node.icon}
      </span>
      <span className={`max-w-[5.5rem] text-center text-[0.72rem] xl:text-[0.85rem] leading-tight transition-colors lg:max-w-none lg:rounded-md lg:bg-teal-950 lg:px-2 lg:py-0.5 lg:whitespace-nowrap ${active ? "text-ivory" : "text-ivory/50"}`}>{node.name}</span>
    </button>
  );
}

/* who stands behind each side: Mellie for the busywork, the two dentists (their own faces) for the care */
const AiTeam = () => (
  <div className="flex items-center gap-3">
    <Mark size={44} />
    <p className="text-left leading-tight">
      <span className="font-display block text-[1.15rem] font-semibold text-ivory">Mellie&rsquo;s AI team</span>
      <span className="text-sm text-leaf">prepares</span>
    </p>
  </div>
);
const Dentists = () => (
  <div className="flex items-center gap-3">
    <span className="flex -space-x-3">
      {["/team/dr-jude-roy.jpg", "/team/dr-karmen-battikha.jpg"].map((src) => (
        <span key={src} className="relative size-11 overflow-hidden rounded-full ring-2 ring-teal-950">
          <Image src={src} alt="" fill sizes="44px" className="object-cover object-top" />
        </span>
      ))}
    </span>
    <p className="text-left leading-tight">
      <span className="font-display block text-[1.15rem] font-semibold text-ivory">Dr. Roy &amp; Dr. Battikha</span>
      <span className="text-sm text-melon">decide</span>
    </p>
  </div>
);

export function HandoffHub() {
  const uid = useId().replace(/:/g, "");
  const [picked, setPicked] = useState(RULES[0].id);
  const [hover, setHover] = useState<string | null>(null);

  // cycle through the pairs on its own until someone points at one
  useEffect(() => {
    if (hover) return;
    const t = setInterval(() => setPicked((cur) => RULES[(RULES.findIndex((r) => r.id === cur) + 1) % RULES.length].id), 3600);
    return () => clearInterval(t);
  }, [hover]);

  const rule = RULES.find((r) => r.id === (hover ?? picked)) ?? RULES[0];
  const li = AI.findIndex((n) => n.id === rule.ai);
  const ri = DENTIST.findIndex((n) => n.id === rule.dentist);
  const ruleFor = useMemo(() => (id: string, side: Side) => RULES.find((r) => (side === "ai" ? r.ai : r.dentist) === id)!, []);

  const node = (n: Node, side: Side, extra?: { className: string; style: React.CSSProperties }) => {
    const r = ruleFor(n.id, side);
    return (
      <NodeButton
        key={`${side}-${n.id}${extra ? "" : "-m"}`}
        node={n}
        side={side}
        active={side === "ai" ? rule.ai === n.id : rule.dentist === n.id}
        onPick={() => setPicked(r.id)}
        onHover={(on) => setHover(on ? r.id : null)}
        className={extra?.className}
        style={extra?.style}
      />
    );
  };

  const status = (
    <p aria-live="polite" className="mt-5 flex flex-wrap items-center justify-center gap-x-2.5 gap-y-1 text-sm lg:text-[0.95rem]">
      <span className="font-medium text-leaf">{AI[li].name}</span>
      <ArrowRightIcon size={16} weight="bold" className="text-ivory/50" aria-hidden />
      <span className="font-medium text-melon">{DENTIST[ri].name}</span>
    </p>
  );

  const copy = (
    <>
      <h3 className="font-display text-[1.7rem] leading-tight font-bold tracking-[-0.03em] lg:text-[clamp(2rem,2.6vw,2.8rem)]">
        The busywork, <span className="text-ivory/45">then the care.</span>
      </h3>
      <p key={rule.id} className="hero-in mx-auto mt-3 min-h-[3.2rem] max-w-sm text-sm leading-relaxed text-ivory/70 lg:max-w-md lg:text-base" style={{ animationDuration: ".5s" }}>
        {rule.text}
      </p>
      {status}
    </>
  );

  return (
    <div>
      {/* laptops: the symmetrical curved-track hub */}
      <div className="relative mx-auto hidden w-full max-w-[1440px] lg:block">
        <div className="absolute -top-2 left-[2%]">
          <AiTeam />
        </div>
        <div className="absolute -top-2 right-[2%]">
          <Dentists />
        </div>
        <div className="relative aspect-[1120/440] w-full">
          <svg viewBox="0 0 1120 440" fill="none" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden>
            <defs>
              {/* a glossy edge: bright at the top-left and bottom-right corners, quiet between */}
              <linearGradient id={`${uid}-gloss`} x1="335" y1="62" x2="785" y2="378" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor={C} stopOpacity=".55" />
                <stop offset="35%" stopColor={C} stopOpacity=".12" />
                <stop offset="65%" stopColor={C} stopOpacity=".12" />
                <stop offset="100%" stopColor={C} stopOpacity=".45" />
              </linearGradient>
              {LEFT.map((t, k) => (
                <linearGradient key={k} id={`${uid}-tl${k}`} x1={t.from.x} y1={t.from.y} x2={t.x} y2={t.y} gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor={C} stopOpacity="0" />
                  <stop offset="100%" stopColor={C} stopOpacity=".25" />
                </linearGradient>
              ))}
              {RIGHT.map((t, k) => (
                <linearGradient key={k} id={`${uid}-tr${k}`} x1={t.x} y1={t.y} x2={t.from.x} y2={t.from.y} gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor={C} stopOpacity=".25" />
                  <stop offset="100%" stopColor={C} stopOpacity="0" />
                </linearGradient>
              ))}
            </defs>

            <rect x="335" y="62" width="450" height="316" rx="24" fill="rgba(249,252,241,.035)" stroke={`url(#${uid}-gloss)`} strokeWidth="1.25" />
            {LEFT.map((t, k) => (
              <g key={`l${k}`}>
                <path d={t.tail} stroke={`url(#${uid}-tl${k})`} strokeWidth="1.25" />
                <path d={t.main} stroke={LINE} strokeWidth="1.25" />
              </g>
            ))}
            {RIGHT.map((t, k) => (
              <g key={`r${k}`}>
                <path d={t.main} stroke={LINE} strokeWidth="1.25" />
                <path d={t.tail} stroke={`url(#${uid}-tr${k})`} strokeWidth="1.25" />
              </g>
            ))}

            {/* the active pair: lit track plus a travelling pulse, keyed so it restarts per pair */}
            <path d={LEFT[li].main} stroke={G} strokeOpacity=".6" strokeWidth="1.75" />
            <path key={`pl-${rule.id}`} d={LEFT[li].main} stroke={G} strokeWidth="2.75" strokeLinecap="round" className="hub-pulse" />
            <path d={RIGHT[ri].main} stroke={P} strokeOpacity=".6" strokeWidth="1.75" />
            <path key={`pr-${rule.id}`} d={RIGHT[ri].main} stroke={P} strokeWidth="2.75" strokeLinecap="round" className="hub-pulse hub-pulse-late" />
          </svg>

          {AI.map((n, k) =>
            node(n, "ai", {
              className: "absolute -translate-x-1/2 -translate-y-[24px] xl:-translate-y-[32px]",
              style: { left: `${(LEFT[k].x / 1120) * 100}%`, top: `${(LEFT[k].y / 440) * 100}%` },
            }),
          )}
          {DENTIST.map((n, k) =>
            node(n, "dentist", {
              className: "absolute -translate-x-1/2 -translate-y-[24px] xl:-translate-y-[32px]",
              style: { left: `${(RIGHT[k].x / 1120) * 100}%`, top: `${(RIGHT[k].y / 440) * 100}%` },
            }),
          )}

          <div className="absolute inset-y-0 right-[30.5%] left-[30.5%] flex flex-col items-center justify-center px-6 text-center">
            <span className="flex items-center gap-2" aria-hidden>
              <span className="grid size-9 place-items-center rounded-full bg-leaf/15">{ICON.booking}</span>
              <span className="h-px w-8 bg-gradient-to-r from-leaf to-melon" />
              <span className="grid size-9 place-items-center rounded-full bg-melon/15">{ICON.diagnosis}</span>
            </span>
            <div className="mt-4">{copy}</div>
          </div>
        </div>
      </div>

      {/* phones and tablets: AI nodes, curves into the card, curves out to the dentist nodes */}
      <div className="mx-auto flex w-full max-w-xl flex-col items-center lg:hidden">
        <div className="mb-5">
          <AiTeam />
        </div>
        <div className="grid w-full grid-cols-4 gap-2">{AI.map((n) => node(n, "ai"))}</div>
        <svg viewBox="0 0 320 36" fill="none" className="h-9 w-64" aria-hidden>
          {[40, 120, 200, 280].map((x, k) => (
            <path key={x} d={`M ${x} 0 C ${x} 18, 160 18, 160 36`} stroke={k === li ? G : LINE} strokeWidth={k === li ? 1.75 : 1.25} />
          ))}
        </svg>
        <div className="w-full rounded-[22px] border border-white/10 bg-white/[0.04] px-5 py-7 text-center">{copy}</div>
        <svg viewBox="0 0 320 36" fill="none" className="h-9 w-64" aria-hidden>
          {[40, 120, 200, 280].map((x, k) => (
            <path key={x} d={`M 160 0 C 160 18, ${x} 18, ${x} 36`} stroke={k === ri ? P : LINE} strokeWidth={k === ri ? 1.75 : 1.25} />
          ))}
        </svg>
        <div className="grid w-full grid-cols-4 gap-2">{DENTIST.map((n) => node(n, "dentist"))}</div>
        <div className="mt-5">
          <Dentists />
        </div>
      </div>
    </div>
  );
}
