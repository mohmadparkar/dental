/* Small animated illustrations, one per idea. Pure SVG + CSS keyframes (globals.css, "vignettes"):
   transform and opacity only, and they only play while on screen (Motion toggles .is-playing).
   Every loop runs on one shared 7s timeline: k1…k5 appear in turn, then everything resets. */

const P = "#FF4F6E"; // melon
const G = "#35C05A"; // leaf
const R = "#218E3E"; // rind
const C = "#F3F9E3"; // cream rind
const INK = "#12211a";
const LINE = "rgba(249,252,241,.45)";
const PANEL = "rgba(249,252,241,.06)";

const Svg = ({ label, children, vb = "0 0 240 150" }: { label: string; vb?: string; children: React.ReactNode }) => (
  <svg viewBox={vb} role="img" aria-label={label} className="vg block h-full w-full" fontFamily="var(--font-geist), sans-serif">
    {children}
  </svg>
);

const Check = ({ x, y, s = 1, color = "#fff" }: { x: number; y: number; s?: number; color?: string }) => (
  <path d={`M${x - 3.5 * s} ${y} l${2.5 * s} ${2.6 * s} L${x + 4 * s} ${y - 3.4 * s}`} stroke={color} strokeWidth={1.8 * s} fill="none" strokeLinecap="round" strokeLinejoin="round" />
);

/* 1 · Say hello, any time: a late Sunday message, Melon typing, an answer and two open times */
export function HelloViz() {
  return (
    <Svg label="At 9pm on a Sunday, Melon answers a message and offers appointment times">
      <path d="M33 14a12 12 0 1 0 7 21 10 10 0 0 1-7-21Z" fill={C} opacity=".9" />
      {[[56, 16], [20, 52], [62, 46]].map(([x, y], k) => (
        <circle key={k} cx={x} cy={y} r="1.4" fill={C} className="twinkle" style={{ animationDelay: `${k * 0.7}s` }} />
      ))}
      <text x="14" y="70" fontSize="8" fill={C} opacity=".7">Sun · 9:00 pm</text>
      <rect x="82" y="8" width="88" height="136" rx="13" fill={PANEL} stroke={LINE} />
      <rect x="114" y="13" width="24" height="4" rx="2" fill={LINE} />
      <g className="k1">
        <rect x="112" y="28" width="50" height="16" rx="6" fill={P} />
        <text x="117" y="38.5" fontSize="6.5" fill="#fff">Open late?</text>
      </g>
      <g className="kt">
        {[0, 1, 2].map((d) => (
          <circle key={d} cx={96 + d * 6} cy="56" r="2" fill={C} className="hop" style={{ animationDelay: `${d * 0.12}s` }} />
        ))}
      </g>
      <g className="k3">
        <rect x="90" y="50" width="66" height="25" rx="6" fill={C} />
        <text x="95" y="60" fontSize="6.2" fill={INK}>Yes! Here are times</text>
        <text x="95" y="69" fontSize="6.2" fill={INK}>that suit you:</text>
      </g>
      <g className="k4">
        <rect x="90" y="82" width="34" height="14" rx="3" fill="none" stroke={G} />
        <text x="94" y="91.5" fontSize="6" fill={C}>Mon 8:30</text>
      </g>
      <g className="k5">
        <rect x="128" y="82" width="34" height="14" rx="3" fill={G} />
        <text x="132" y="91.5" fontSize="6" fill="#fff">Tue 5:00</text>
      </g>
      <rect x="90" y="124" width="72" height="10" rx="5" fill="none" stroke={LINE} opacity=".6" />
    </Svg>
  );
}

/* 2 · Arrive ready: forms tick themselves off at home, benefits are checked, the car pulls up */
export function ArriveViz() {
  return (
    <Svg label="Forms completed at home, insurance checked, and the car arrives at the practice">
      <rect x="12" y="12" width="74" height="72" rx="5" fill={C} />
      <rect x="37" y="8" width="24" height="8" rx="2" fill={R} />
      {[0, 1, 2].map((i) => {
        const y = 32 + i * 16;
        return (
          <g key={i}>
            <rect x="20" y={y - 5} width="9" height="9" rx="2" fill="none" stroke={R} />
            <g className={`k${i + 1}`}>
              <Check x={24.5} y={y - 0.2} s={0.8} color={R} />
            </g>
            <rect x="34" y={y - 2} width={42 - i * 6} height="4" rx="2" fill={R} opacity=".22" />
          </g>
        );
      })}
      <g className="k4">
        <rect x="96" y="22" width="62" height="17" rx="8.5" fill={G} />
        <Check x={106} y={30.8} s={0.8} />
        <text x="113" y="33.4" fontSize="7" fill="#fff">Benefits ok</text>
      </g>
      {/* the practice */}
      <rect x="168" y="62" width="60" height="66" fill={PANEL} stroke={LINE} />
      <path d="M162 62 198 42l36 20" fill="none" stroke={LINE} />
      <circle cx="198" cy="80" r="9" fill={R} />
      <circle cx="198" cy="78.6" r="8" fill={C} />
      <circle cx="198" cy="78" r="6.8" fill={P} />
      <rect x="190" y="100" width="16" height="28" fill={C} opacity=".25" />
      <line x1="6" y1="128" x2="234" y2="128" stroke={LINE} />
      <line x1="6" y1="138" x2="234" y2="138" stroke={LINE} strokeDasharray="8 8" opacity=".5" />
      {/* the car */}
      <g className="drive">
        <path d="M20 108l7-11h20l8 11Z" fill={P} opacity=".85" />
        <path d="M29 99h7v8h-11Zm10 0h7l5 8h-12Z" fill={C} opacity=".55" />
        <rect x="10" y="106" width="52" height="14" rx="5" fill={P} />
        <circle cx="22" cy="121" r="5" fill={INK} stroke={C} strokeWidth="1.5" />
        <circle cx="50" cy="121" r="5" fill={INK} stroke={C} strokeWidth="1.5" />
        <rect x="58" y="110" width="4" height="3" rx="1" fill={C} />
      </g>
    </Svg>
  );
}

/* 3 · See your dentist: the exam (a scan passing over a tooth), an AI-drafted note, the dentist signs */
export function DentistViz() {
  return (
    <Svg label="A tooth is examined while an AI drafts notes that the dentist reviews and signs">
      <path
        d="M38 46c7-7 16-6 22 0 6-6 15-7 22 0 8 9 4 24 1 35-2 10-4 28-10 28-6 0-6-19-13-19s-7 19-13 19c-7 0-8-18-10-28-3-11-7-26 1-35Z"
        fill={C}
      />
      <path d="M86 34l2 5 5 2-5 2-2 5-2-5-5-2 5-2Z" fill={C} className="twinkle" />
      <rect x="34" y="42" width="52" height="2.5" rx="1.2" fill={P} className="scan" />
      <rect x="118" y="16" width="104" height="118" rx="6" fill={PANEL} stroke={LINE} />
      <rect x="126" y="25" width="36" height="12" rx="6" fill={G} />
      <text x="131" y="33.5" fontSize="6.4" fill="#fff">AI draft</text>
      {[80, 66, 74, 50].map((w, k) => (
        <rect key={k} x="126" y={48 + k * 11} width={w} height="5" rx="2.5" fill={C} opacity=".5" className={`g${Math.min(k + 2, 4)}`} />
      ))}
      <path d="M128 112c7-12 11 6 17-4s8 9 14 0 10 3 15-2" stroke={P} strokeWidth="2" fill="none" strokeLinecap="round" className="sig" />
      <g className="k5">
        <circle cx="206" cy="110" r="9" fill={G} />
        <Check x={206} y={110.4} s={0.9} />
      </g>
    </Svg>
  );
}

/* 4 · Understand the plan: options and an estimate, laid out plainly before anything starts */
export function PlanViz() {
  const rows: [string, number, string][] = [
    ["Option A", 104, P],
    ["Option B", 70, C],
    ["Option C", 84, C],
  ];
  return (
    <Svg label="A treatment plan with three options compared and an estimate">
      <rect x="20" y="12" width="200" height="126" rx="8" fill={PANEL} stroke={LINE} />
      <text x="34" y="33" fontSize="10" fontWeight="600" fill={C}>Your plan</text>
      <text x="34" y="44" fontSize="6.5" fill={C} opacity=".6">in plain language</text>
      <g className="k5">
        <rect x="150" y="22" width="58" height="17" rx="8.5" fill={G} />
        <text x="158" y="33.2" fontSize="6.8" fill="#fff">Estimate ✓</text>
      </g>
      {rows.map(([t, w, c], k) => {
        const y = 66 + k * 22;
        return (
          <g key={t}>
            <text x="34" y={y + 3} fontSize="7" fill={C} opacity=".85">{t}</text>
            <rect x="80" y={y - 4} width="120" height="8" rx="4" fill={C} opacity=".1" />
            <rect x="80" y={y - 4} width={w} height="8" rx="4" fill={c} opacity={k ? 0.55 : 1} className={`g${k + 2}`} />
          </g>
        );
      })}
      <g className="k4">
        <circle cx="188" cy="66" r="6" fill={P} />
        <path d="M188 62.6l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3Z" fill="#fff" />
      </g>
    </Svg>
  );
}

/* 5 · Recover with backup: a check-in message, a reply, and the worry passed to a person */
export function RecoverViz() {
  return (
    <Svg label="After treatment, a check-in message, the patient's reply, and a handoff to staff">
      <path d="M40 30c-5-7-17-4-15 5 1 6 9 11 15 16 6-5 14-10 15-16 2-9-10-12-15-5Z" fill={P} className="beat" />
      <g className="k1">
        <rect x="80" y="14" width="146" height="24" rx="6" fill={C} />
        <circle cx="92" cy="26" r="6" fill={P} />
        <text x="103" y="28.4" fontSize="7" fill={INK}>How are you feeling today?</text>
      </g>
      <g className="k3">
        <rect x="144" y="46" width="82" height="18" rx="6" fill={P} />
        <text x="152" y="57.6" fontSize="7" fill="#fff">A little sore…</text>
      </g>
      <g className="k5">
        <rect x="80" y="72" width="146" height="18" rx="9" fill={G} />
        <text x="90" y="83.6" fontSize="7" fill="#fff">Passed to our team, they will call →</text>
      </g>
      <path
        d="M8 122h56l6-16 9 32 9-26 5 10h20l6-12 8 24 6-12h36l6-16 9 32 9-26 5 10h38"
        stroke={C}
        strokeOpacity=".7"
        strokeWidth="1.8"
        fill="none"
        strokeLinejoin="round"
        className="ecg"
      />
    </Svg>
  );
}

/* ---------- privacy ---------- */

/* Private by design: the data lives inside the practice, locked; the consumer cloud is crossed out */
export function PrivateViz() {
  return (
    <Svg label="Patient data kept on the practice's own locked system, not a consumer cloud" vb="0 0 240 140">
      <g opacity=".35">
        <path d="M22 54a10 10 0 0 1 3-19 13 13 0 0 1 24-2 9 9 0 0 1 3 18Z" fill="none" stroke={C} />
        <path d="M26 30l26 24M52 30 26 54" stroke={P} strokeWidth="2" />
      </g>
      <path d="M70 62 128 26l58 36v66H70Z" fill={PANEL} stroke={LINE} />
      <rect x="104" y="70" width="48" height="50" rx="4" fill={C} fillOpacity=".08" stroke={LINE} />
      {[0, 1, 2].map((r) => (
        <g key={r}>
          <rect x="110" y={78 + r * 14} width="26" height="6" rx="2" fill={C} opacity=".25" />
          <circle cx="143" cy={81 + r * 14} r="2" fill={G} className="blink" style={{ animationDelay: `${r * 0.4}s` }} />
        </g>
      ))}
      <rect x="120" y="46" width="16" height="13" rx="2.5" fill={P} />
      <path d="M123.5 46v-5a4.5 4.5 0 0 1 9 0v5" stroke={P} strokeWidth="2.4" fill="none" className="shackle" />
      <circle cx="128" cy="52" r="1.6" fill="#fff" />
    </Svg>
  );
}

/* Need to know only: a lens passes over many records and opens just the one its job needs */
export function NeedViz() {
  const cells = [];
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 4; i++) cells.push([46 + i * 40, 18 + j * 38, i === 2 && j === 1] as const);
  return (
    <Svg label="Each assistant can open only the one record its job requires" vb="0 0 240 140">
      {cells.map(([x, y, hit], k) => (
        <g key={k}>
          <rect x={x} y={y} width="30" height="28" rx="3" fill={C} fillOpacity=".07" stroke={LINE} strokeOpacity=".5" />
          <rect x={x + 6} y={y + 8} width="18" height="3" rx="1.5" fill={C} opacity=".25" />
          <rect x={x + 6} y={y + 15} width="12" height="3" rx="1.5" fill={C} opacity=".25" />
          {hit && (
            <g className="k4">
              <rect x={x} y={y} width="30" height="28" rx="3" fill={P} />
              <rect x={x + 6} y={y + 8} width="18" height="3" rx="1.5" fill="#fff" />
              <rect x={x + 6} y={y + 15} width="12" height="3" rx="1.5" fill="#fff" />
            </g>
          )}
        </g>
      ))}
      <g className="seek">
        <circle cx="61" cy="32" r="15" fill="none" stroke={C} strokeWidth="2.2" />
        <path d="m72 43 8 8" stroke={C} strokeWidth="3" strokeLinecap="round" />
      </g>
    </Svg>
  );
}

/* Everything is logged: an audit trail that keeps writing itself */
export function LogViz() {
  const rows = ["Reminder sent", "Form received", "Slot filled", "Benefits checked", "Aftercare sent"];
  const all = [...rows, ...rows];
  return (
    <Svg label="A running log of every action each assistant takes" vb="0 0 240 140">
      <defs>
        <clipPath id="log-clip">
          <rect x="30" y="16" width="180" height="108" rx="6" />
        </clipPath>
      </defs>
      <rect x="30" y="16" width="180" height="108" rx="6" fill={PANEL} stroke={LINE} />
      <g clipPath="url(#log-clip)">
        <g className="logroll">
          {all.map((t, k) => (
            <g key={k} transform={`translate(0 ${30 + k * 22})`}>
              <text x="42" y="3" fontSize="6.5" fill={C} opacity=".5" fontFamily="ui-monospace, monospace">
                {`09:${String(14 + k * 3).padStart(2, "0")}`}
              </text>
              <circle cx="72" cy="1" r="2.4" fill={G} />
              <text x="80" y="3" fontSize="7" fill={C} opacity=".85">{t}</text>
              <Check x={196} y={0.8} s={0.7} color={G} />
            </g>
          ))}
        </g>
      </g>
    </Svg>
  );
}

/* Emergencies go to people: an alert travels straight to a person, and on to 911 when urgent */
export function EmergencyViz() {
  return (
    <Svg label="An urgent symptom is sent straight to a person and to emergency services" vb="0 0 240 140">
      <circle cx="56" cy="70" r="18" fill={P} className="ring" />
      <circle cx="56" cy="70" r="18" fill={P} />
      <rect x="54.4" y="60" width="3.2" height="13" rx="1.6" fill="#fff" />
      <circle cx="56" cy="78.5" r="2" fill="#fff" />
      <path d="M82 70h72" stroke={C} strokeWidth="2" strokeDasharray="5 6" className="flow" />
      <path d="m150 64 8 6-8 6" stroke={C} strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="184" cy="56" r="11" fill={C} />
      <path d="M164 92a20 20 0 0 1 40 0Z" fill={C} />
      <path d="M173 52a11 11 0 0 1 22 0" stroke={G} strokeWidth="2.4" fill="none" />
      <rect x="170" y="52" width="4" height="7" rx="2" fill={G} />
      <rect x="194" y="52" width="4" height="7" rx="2" fill={G} />
      <g className="k3">
        <rect x="160" y="104" width="48" height="16" rx="8" fill={P} />
        <text x="172" y="114.6" fontSize="7" fill="#fff">911</text>
      </g>
    </Svg>
  );
}
