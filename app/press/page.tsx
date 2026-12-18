import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { FooterSection } from "@/components/landing/footer-section";
import { StructuredData } from "@/components/structured-data";
import { ABOUT_FOUNDER, ABOUT_XO_LABS, PRESS, PRESS_CONTACT } from "@/lib/press";
import { PERSON_URL, SITE_IDENTITY, SITE_URL } from "@/lib/site-identity";

export const metadata: Metadata = {
  title: "Press | XO",
  description:
    "Announcements from XO Labs: XO Space releases, the quirq whitepaper and company milestones, with a company description and press contact.",
  alternates: { canonical: `${SITE_URL}/press` },
};

export default function Press() {
  const notes = [...PRESS].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <main className="min-h-screen bg-black text-white">
      <StructuredData data={SITE_IDENTITY} />
      <article className="mx-auto max-w-[760px] px-6 pt-16 pb-20">
        <Link href="/" aria-label="XO home" className="inline-flex rounded focus-visible:outline focus-visible:outline-offset-4"><BrandLogo className="h-12 w-12" /></Link>
        <h1 className="mt-10 font-display text-4xl md:text-5xl">Press</h1>
        <p className="mt-6 text-lg leading-relaxed text-white/75">Announcements from XO Labs. Each note is dated to the event it records.</p>

        <ul className="mt-12 divide-y divide-white/15 border-y border-white/15">
          {notes.map((note) => (
            <li key={note.slug} className="py-6">
              <p className="text-sm text-white/60">{note.dateLabel}</p>
              <h2 className="mt-2 text-xl font-semibold leading-snug">
                <Link className="underline underline-offset-4" href={`/press/${note.slug}`}>{note.title}</Link>
              </h2>
              <p className="mt-2 leading-relaxed text-white/75">{note.summary}</p>
            </li>
          ))}
        </ul>

        <section className="mt-12 space-y-5 leading-relaxed text-white/75">
          <h2 className="text-2xl font-semibold text-white">About XO Labs</h2>
          <p>{ABOUT_XO_LABS} <Link className="underline underline-offset-4" href="/about">More about XO Labs</Link>.</p>
        </section>
        <section className="mt-12 space-y-5 leading-relaxed text-white/75">
          <h2 className="text-2xl font-semibold text-white">About the founder</h2>
          <p>{ABOUT_FOUNDER} <a className="underline underline-offset-4" href={`${PERSON_URL}/press/`}>Biography, facts and photos</a>.</p>
        </section>
        <section className="mt-12 space-y-5 leading-relaxed text-white/75">
          <h2 className="text-2xl font-semibold text-white">Contact</h2>
          <p>Press questions: <a className="underline underline-offset-4" href={`mailto:${PRESS_CONTACT}`}>{PRESS_CONTACT}</a>.</p>
        </section>
      </article>
      <FooterSection />
    </main>
  );
}
