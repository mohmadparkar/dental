import type { ServiceSlug } from "./site";

/* Service pages (handbook part 03). The services list has not been supplied yet; these five are the
   page stubs the handbook names. Copy is plain and claims nothing beyond general dentistry:
   both doctors are general dentists, no specialist titles. Confirm each page with the doctors. */

export type Service = {
  slug: ServiceSlug;
  title: string;
  line: string;
  what: string;
  when: string[];
  steps: [string, string][];
  faq: [string, string][];
  first?: string[];
};

export const SERVICES: Service[] = [
  {
    slug: "general",
    title: "General dentistry",
    line: "Check-ups, cleanings and the everyday care that keeps small things small.",
    what: "A full check of your teeth and gums, a professional clean, and X-rays when you need them. Your dentist explains what they see in plain words and shows you on the screen.",
    when: ["Every six months, or as your dentist suggests", "If you have not seen a dentist in a while", "Bleeding gums, sensitivity or a change you have noticed"],
    steps: [
      ["Settle in", "Tell us how you like your visits to go: what to explain, what to skip, when to pause."],
      ["Check and clean", "Your teeth and gums are checked, then cleaned and polished."],
      ["See what we see", "Your dentist walks you through anything they found, on the screen."],
      ["Plan the next step", "If anything needs doing, you get the options and an estimate before anything starts."],
    ],
    faq: [
      ["How long does a check-up take?", "Plan for about an hour on your first visit, a little less after that."],
      ["Will I need X-rays?", "Only when they are useful. Your dentist will tell you why before taking any."],
    ],
  },
  {
    slug: "cosmetic",
    title: "Cosmetic dentistry",
    line: "Whitening, bonding and small changes that make a smile feel like yours.",
    what: "Treatments that change how your teeth look: whitening, tooth-coloured bonding to repair chips and gaps, and other options your dentist can talk through with you.",
    when: ["Stained or darker teeth", "A chip, gap or uneven edge", "A smile you would like to feel more confident about"],
    steps: [
      ["Talk it through", "Tell your dentist what you would like to change, and what you would not."],
      ["See the options", "Your dentist explains what is possible, what each option involves and what it costs."],
      ["Treatment", "Done at the pace you are comfortable with, often in one or two visits."],
      ["Look after it", "Simple aftercare so the result lasts."],
    ],
    faq: [
      ["Does whitening hurt?", "Some people have short-lived sensitivity. Your dentist will suggest the gentlest approach for you."],
      ["Is cosmetic treatment covered by insurance?", "Usually not, but our membership plan may help. We will tell you the cost before anything starts."],
    ],
  },
  {
    slug: "restorative",
    title: "Restorative dentistry",
    line: "Fillings, crowns and repairs, including crowns made the same day.",
    what: "Repairing teeth that are decayed, cracked or worn. Fillings, crowns and other repairs, with many crowns designed and made here in the practice in a single visit.",
    when: ["A cavity or a broken filling", "A cracked, worn or weak tooth", "A tooth that has had a root canal and needs protecting"],
    steps: [
      ["Scan", "A quick digital scan of the tooth. No trays of impression paste."],
      ["Design", "Your dentist designs the repair on screen, with you in the room."],
      ["Make", "Many crowns are made here in the practice while you wait."],
      ["Fit", "The repair is fitted and checked so your bite feels right."],
    ],
    faq: [
      ["Can every crown be made the same day?", "Many can. Your dentist will tell you if yours needs a second visit."],
      ["Will it look like my own tooth?", "Crowns and fillings are matched to the colour of your teeth."],
    ],
  },
  {
    slug: "emergency",
    title: "Emergency dentistry",
    line: "Tooth trouble at 9pm? Here is what to do first.",
    what: "Help when something goes wrong: a bad toothache, a broken or knocked-out tooth, a lost filling or crown, or swelling. Call us and we will see you as soon as we can.",
    first: [
      "Call 911 straight away for severe swelling, trouble breathing or swallowing, or bleeding that will not stop.",
      "Knocked-out adult tooth: hold it by the top, not the root. Rinse it gently, put it back in place if you can, or keep it in milk. Call us right away.",
      "Toothache: rinse with warm salt water and take a pain reliever you normally use, as directed on the pack.",
      "Broken tooth or lost filling: keep any pieces, avoid chewing on that side and call us.",
    ],
    when: ["Pain that keeps you awake", "A broken, chipped or knocked-out tooth", "A lost filling or crown", "Swelling in your face or gums"],
    steps: [
      ["Call us", `Tell us what happened. If it sounds urgent, we will tell you what to do while you wait.`],
      ["Be seen", "We make room for emergencies on the same day whenever we can."],
      ["Ease the pain", "Your dentist treats the pain first, then explains what caused it."],
      ["Fix it properly", "If more treatment is needed, you get the plan and an estimate before it starts."],
    ],
    faq: [
      ["Can Mellie help in an emergency?", "Mellie is an AI assistant and cannot give medical advice. For anything urgent, call us, or call 911 in a life-threatening emergency."],
      ["Do you see emergencies for new patients?", "Yes. You do not need to be a patient yet to call."],
    ],
  },
  {
    slug: "children",
    title: "Children's dentistry",
    line: "Mellie's first visit: gentle care from the very first tooth.",
    what: "Check-ups, cleans and gentle care for children, from their first tooth. Visits are short, unhurried and explained in words children understand.",
    when: ["By your child's first birthday, or when the first tooth appears", "Every six months after that", "A worry about a tooth, a fall or a habit like thumb-sucking"],
    steps: [
      ["Say hello to the big chair", "It goes up, down and back, like a ride."],
      ["Look with the little mirror", "A tiny mirror to see every tooth."],
      ["Count the teeth", "Counted out loud, together."],
      ["Be brave", "Every first visit ends with a bravery certificate."],
    ],
    faq: [
      ["Can I stay with my child?", "Yes. Parents are welcome in the room for every visit."],
      ["What if my child is nervous?", "We go at their pace. A first visit can simply be meeting the chair and saying hello."],
    ],
  },
];

export const service = (slug: string) => SERVICES.find((s) => s.slug === slug);
