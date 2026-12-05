import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon } from "@phosphor-icons/react/ssr";
import { SERVICES } from "../../services";
import { PageHead } from "../../ui";

export const metadata: Metadata = { title: "Services" };

export default function Services() {
  return (
    <>
      <PageHead a="Everyday dentistry," b="done gently." body="General dentistry for adults and children, from check-ups to same-day crowns, and help when something hurts." />
      <section data-nav="light" className="bg-ivory text-ink">
        <ul className="mx-auto grid w-full max-w-[1320px] gap-3 px-5 py-24 md:grid-cols-2 md:px-10 md:py-28 lg:grid-cols-3">
          {SERVICES.map((s, k) => (
            <li key={s.slug} data-reveal style={{ ["--d" as string]: `${k * 70}ms` }}>
              <Link
                href={`/services/${s.slug}`}
                className={`group flex h-full min-h-[15rem] flex-col justify-between rounded-[22px] p-7 transition-colors ${
                  s.slug === "emergency" ? "bg-melon text-white" : "bg-bone hover:bg-sand"
                }`}
              >
                <span>
                  <span className="font-display block text-2xl font-bold tracking-[-0.02em]">{s.title}</span>
                  <span className={`mt-3 block leading-relaxed ${s.slug === "emergency" ? "text-white/90" : "text-ink/70"}`}>{s.line}</span>
                </span>
                <span className="mt-8 inline-flex items-center gap-2 font-medium">
                  Read more <ArrowRightIcon size={16} weight="bold" aria-hidden className="transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
