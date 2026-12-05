import { Chapter, Children, Crowns, Hero, Interlude, Join, MeetMellie, TechTeaser, TwoDentists, still } from "../ui";

/* Home, in the handbook's eight-section order (part 03) */
export default function Home() {
  const calm = still("karmenPlan");
  const confident = still("royScan");
  const cared = still("hero");
  return (
    <>
      <Hero />
      <Interlude top="Ready to feel" />
      <Chapter
        word={["Calm"]}
        img={calm.src}
        alt={calm.alt}
        body="Tell Mellie once that dentists make you nervous and, with your OK, the whole team knows before you arrive. You never have to explain it twice."
        cta={["The experience", "/experience"]}
      />
      <Chapter
        light
        flip
        word={["Confi-", "dent"]}
        img={confident.src}
        alt={confident.alt}
        body="You get your dentist's plan, the alternatives and an estimate in plain language, before anything starts."
        cta={["A visit, step by step", "/experience#visit"]}
      />
      <Chapter
        word={["Cared", "for"]}
        img={cared.src}
        alt={cared.alt}
        body="We send your dentist's aftercare instructions and check in on you. Anything worrying goes straight to our staff."
        cta={["Meet the doctors", "/doctors"]}
      />
      <TwoDentists />
      <Crowns />
      <TechTeaser />
      <Children />
      <MeetMellie />
      <Join />
    </>
  );
}
