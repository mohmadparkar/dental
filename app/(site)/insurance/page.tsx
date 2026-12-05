import type { Metadata } from "next";
import { SITE } from "../../site";
import { BookButton, PageHead } from "../../ui";

export const metadata: Metadata = { title: "Insurance and Membership" };

/* handbook 04: no specific plans listed as accepted; use the agreed wording. No prices. */
export default function Insurance() {
  const blocks: [string, string[]][] = [
    ["Insurance", [SITE.insurance, "Send us your insurance details before your visit and we check your benefits ahead of time, so there are fewer surprises at the desk."]],
    ["Membership plan", ["No insurance? Our in-house membership plan covers your routine care for one fee and is available from day one.", "Full details will be shared before we open. Join the opening list and we will send them to you first."]],
    ["Estimates before anything starts", ["You get your dentist's plan, the alternatives and a written estimate in plain language before any treatment begins. Nothing is added without your say."]],
  ];
  const faq: [string, string][] = [
    ["Which insurance plans do you take?", "We are joining major PPO networks and will list them here once they are confirmed. Out-of-network benefits are available from day one."],
    ["Can I use out-of-network benefits?", "Yes. We will help you understand what your plan covers before your visit."],
    ["Do I need insurance to be seen?", "No. The membership plan is there for patients without insurance."],
  ];
  return (
    <>
      <PageHead a="How paying" b="works." body={SITE.insurance} />
      <section data-nav="light" className="bg-ivory text-ink">
        <div className="mx-auto w-full max-w-[1320px] px-5 py-24 md:px-10 md:py-28">
          <div className="grid gap-3 lg:grid-cols-3">
            {blocks.map(([t, ps], k) => (
              <article key={t} data-reveal style={{ ["--d" as string]: `${k * 90}ms` }} className={`rounded-[22px] p-7 md:p-9 ${k === 1 ? "bg-teal-950 text-ivory" : "bg-bone"}`}>
                <h2 className="font-display text-2xl font-bold tracking-[-0.02em]">{t}</h2>
                {ps.map((p) => (
                  <p key={p} className={`mt-4 leading-relaxed ${k === 1 ? "text-ivory/80" : "text-ink/75"}`}>
                    {p}
                  </p>
                ))}
              </article>
            ))}
          </div>
          <div className="mt-20 grid gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,7fr)] lg:gap-16">
            <h2 className="font-display text-2xl font-bold tracking-[-0.02em]">Questions</h2>
            <div className="border-t border-ink/15">
              {faq.map(([q, a]) => (
                <details key={q} className="group border-b border-ink/15">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-lg font-medium">
                    {q}
                    <span className="faq-plus text-2xl leading-none text-rind transition-transform duration-300" aria-hidden>+</span>
                  </summary>
                  <p className="faq-body pb-6 leading-relaxed text-ink/70">{a}</p>
                </details>
              ))}
              <div className="pt-10">
                <BookButton />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
