import type { Metadata } from "next";
import { SITE } from "../../site";
import { Legal, Privacy } from "../../ui";

export const metadata: Metadata = { title: "Privacy" };

/* condensed from the home page's privacy section (handbook 03); "practice-controlled", never "hack-proof" */
export default function PrivacyPage() {
  return (
    <>
      <Legal
        a="Privacy"
        b="notice."
        intro="How we collect, use and protect your information."
        sections={[
          ["What we collect", ["The details you give us to book and receive care: your name, contact details, date of birth, insurance information and dental history.", "If you join the opening list, only your email address."]],
          ["How we use it", ["To provide your care, arrange appointments, send reminders and aftercare, and check your insurance benefits. We do not sell your information."]],
          [
            `${SITE.assistant}, our AI assistant`,
            [
              `${SITE.assistant} always says she is an AI assistant, never gives medical advice and hands you to a person whenever you ask.`,
              "The chat on this website is a preview with scripted answers. Nothing you type in it leaves the page.",
            ],
          ],
          ["How we protect it", ["Patient records are kept on practice-controlled systems, with access limited to the people and tools that need it, and every action recorded so it can be checked.", "Phone, text and booking services run through vendors who sign a HIPAA business associate agreement with the practice."]],
          ["Your choices", ["You can ask to see or correct your information, and you can leave the opening list at any time."]],
        ]}
      />
      <Privacy />
    </>
  );
}
