import type { Metadata } from "next";
import { SITE } from "../../site";
import { Legal } from "../../ui";

export const metadata: Metadata = { title: "Terms" };

export default function Terms() {
  return (
    <Legal
      a="Terms"
      b="of use."
      intro={`The terms for using the ${SITE.name} website.`}
      sections={[
        ["About this website", [`This website gives general information about ${SITE.name} and its services. It is not medical advice and does not replace a visit with a dentist.`]],
        [`${SITE.assistant}`, [`${SITE.assistant} is an AI assistant. The chat on this website is a preview with scripted answers and cannot give medical advice. In an emergency, call 911.`]],
        ["Images", ["Some images on this site are AI-generated. They show the look of the practice and are not photographs of real patients."]],
        ["Changes", ["We may update these terms. The version on this page is the current one."]],
      ]}
    />
  );
}
