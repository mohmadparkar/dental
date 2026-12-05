/* Mellie, the watermelon tooth fairy (handbook part 02), from the approved character design and
   expression sheet (public/mellie: a full-body cut-out and six faces). Illustrated spots only:
   the chat avatar, the children's graphics and icons; never composited into a photograph. */
import Image from "next/image";

export type Mood = "happy" | "excited" | "sleepy" | "worried" | "nervous" | "wink";

const FACE_W: Record<Mood, number> = { happy: 497, excited: 517, sleepy: 499, worried: 492, nervous: 489, wink: 503 };

/* the full figure: wings, pearly tooth body, toothbrush staff */
export function Mellie({ className = "", label = "Mellie, the Watermelon Dental tooth fairy", priority = false }: { className?: string; label?: string; priority?: boolean }) {
  return <Image src="/mellie/mellie.webp" alt={label} width={1039} height={1100} priority={priority} sizes="(min-width:1024px) 20rem, 60vw" className={`h-auto ${className}`} />;
}

/* her face and shoulders in one of the six approved expressions */
export function MellieFace({ mood = "happy", size = 36, label = "" }: { mood?: Mood; size?: number; label?: string }) {
  return (
    <Image
      src={`/mellie/face-${mood}.webp`}
      alt={label}
      aria-hidden={label ? undefined : true}
      width={FACE_W[mood]}
      height={420}
      sizes={`${size * 2}px`}
      className="shrink-0 object-contain"
      style={{ width: size, height: "auto" }}
    />
  );
}
