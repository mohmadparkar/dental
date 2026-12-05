import type { Metadata } from "next";
import { SITE } from "../../site";
import { Join, PageHead } from "../../ui";

export const metadata: Metadata = { title: "Contact" };

export default function Contact() {
  return (
    <>
      <PageHead a="Come and" b="say hello." body={`${SITE.address.area}, from ${SITE.address.line1}, ${SITE.address.city}. We open in ${SITE.opening}.`} />
      <section data-nav="light" className="bg-ivory text-ink">
        <div className="mx-auto grid w-full max-w-[1320px] gap-10 px-5 py-24 md:px-10 md:py-28 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <dl className="space-y-8 text-lg">
            <div>
              <dt className="text-sm text-ink/55">Address</dt>
              <dd className="mt-1 leading-snug">
                {SITE.address.line1}
                <br />
                {SITE.address.city}
                <a href={SITE.address.maps} target="_blank" rel="noreferrer" className="mt-2 block text-base font-medium text-rind underline-offset-4 hover:underline">
                  Get directions
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-ink/55">Phone</dt>
              <dd className="mt-1">
                <a href={`tel:${SITE.phone.tel}`} className="font-display text-3xl font-bold tracking-[-0.02em] tabular-nums hover:text-rind">
                  {SITE.phone.display}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-ink/55">Hours, once we open</dt>
              <dd className="mt-1 space-y-1">
                {SITE.hours.map(([d, h]) => (
                  <p key={d} className="flex justify-between gap-6 border-b border-ink/10 pb-1">
                    <span>{d}</span>
                    <span className="text-ink/70">{h}</span>
                  </p>
                ))}
              </dd>
            </div>
            <div>
              <dt className="text-sm text-ink/55">We speak</dt>
              <dd className="mt-1">{SITE.languages.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-sm text-ink/55">Patients</dt>
              <dd className="mt-1">{SITE.patients}</dd>
            </div>
          </dl>
          <div className="relative min-h-[24rem] overflow-hidden rounded-[22px] bg-sand lg:min-h-0">
            <iframe
              title={`Map showing ${SITE.name} at ${SITE.address.line1}`}
              src={SITE.address.embed}
              className="absolute inset-0 h-full w-full border-0"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
      <Join />
    </>
  );
}
