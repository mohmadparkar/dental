import type { Metadata } from "next";
import { SITE } from "../../site";
import { Legal } from "../../ui";

export const metadata: Metadata = { title: "Accessibility" };

export default function Accessibility() {
  return (
    <Legal
      a="Accessibility"
      b="for everyone."
      intro="We want this website, and the practice, to work for everyone."
      sections={[
        ["This website", ["We aim to meet the WCAG 2.2 AA guidelines: readable contrast, full keyboard navigation, text alternatives for images and support for your device's reduced-motion setting."]],
        ["In the practice", [`We see adults and children, and speak ${SITE.languages.slice(0, -1).join(", ")} and ${SITE.languages.at(-1)}. Tell us what would make your visit easier and we will plan for it.`]],
        ["Something not working?", ["If any part of this website is hard to use, please let us know and we will fix it."]],
      ]}
    />
  );
}
