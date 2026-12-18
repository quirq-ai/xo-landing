import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BrandLogo } from "@/components/brand-logo";
import { FooterSection } from "@/components/landing/footer-section";
import { StructuredData } from "@/components/structured-data";
import { ABOUT_FOUNDER, ABOUT_XO_LABS, PRESS, PRESS_CONTACT, pressNote } from "@/lib/press";
import { ORGANIZATION, ORGANIZATION_ID, PERSON, PERSON_ID, PERSON_URL, SITE_URL } from "@/lib/site-identity";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return PRESS.map((note) => ({ slug: note.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const note = pressNote(slug);
  if (!note) return {};
  const url = `${SITE_URL}/press/${note.slug}`;
  return {
    title: `${note.title} | XO`,
    description: note.summary,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title: note.title, description: note.summary, publishedTime: note.date },
  };
}

export default async function PressNotePage({ params }: Props) {
  const { slug } = await params;
  const note = pressNote(slug);
  if (!note) notFound();

  const url = `${SITE_URL}/press/${note.slug}`;
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      ORGANIZATION,
      PERSON,
      {
        "@type": "NewsArticle",
        "@id": `${url}#article`,
        headline: note.title,
        description: note.summary,
        datePublished: note.date,
        url,
        mainEntityOfPage: url,
        inLanguage: "en",
        author: { "@id": ORGANIZATION_ID },
        publisher: { "@id": ORGANIZATION_ID },
        about: [{ "@id": ORGANIZATION_ID }, { "@id": PERSON_ID }],
      },
    ],
  };
  const [first, ...rest] = note.body;

  return (
    <main className="min-h-screen bg-black text-white">
      <StructuredData data={data} />
      <article className="mx-auto max-w-[760px] px-6 pt-16 pb-20">
        <Link href="/" aria-label="XO home" className="inline-flex rounded focus-visible:outline focus-visible:outline-offset-4"><BrandLogo className="h-12 w-12" /></Link>
        <p className="mt-10 text-sm text-white/60"><Link className="underline underline-offset-4" href="/press">Press</Link></p>
        <h1 className="mt-4 font-display text-3xl leading-tight md:text-4xl">{note.title}</h1>
        <p className="mt-6 text-lg leading-relaxed text-white/75">{note.summary}</p>

        <div className="mt-10 space-y-5 leading-relaxed text-white/85">
          <p><strong className="font-semibold text-white">{note.dateline}.</strong> {first}</p>
          {note.quote ? (
            <blockquote className="border-l border-white/30 pl-5">
              <p>&ldquo;{note.quote.text}&rdquo;</p>
              <footer className="mt-2 text-sm text-white/60">{note.quote.by}</footer>
            </blockquote>
          ) : null}
          {rest.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>

        <section className="mt-12 space-y-4 leading-relaxed text-white/75">
          <h2 className="text-2xl font-semibold text-white">Facts</h2>
          <ul className="list-disc space-y-2 pl-5">
            {note.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
          <ul className="space-y-2">
            {note.links.map((link) => (
              <li key={link.href}><a className="underline underline-offset-4" href={link.href}>{link.label}</a></li>
            ))}
          </ul>
        </section>

        <section className="mt-12 space-y-5 leading-relaxed text-white/75">
          <h2 className="text-2xl font-semibold text-white">About XO Labs</h2>
          <p>{ABOUT_XO_LABS} <Link className="underline underline-offset-4" href="/about">More about XO Labs</Link>.</p>
        </section>
        <section className="mt-12 space-y-5 leading-relaxed text-white/75">
          <h2 className="text-2xl font-semibold text-white">About Suraj Sharma</h2>
          <p>{ABOUT_FOUNDER} <a className="underline underline-offset-4" href={`${PERSON_URL}/about/`}>More about Suraj Sharma</a>.</p>
        </section>
        <section className="mt-12 space-y-5 leading-relaxed text-white/75">
          <h2 className="text-2xl font-semibold text-white">Contact</h2>
          <p><a className="underline underline-offset-4" href={`mailto:${PRESS_CONTACT}`}>{PRESS_CONTACT}</a></p>
        </section>
      </article>
      <FooterSection />
    </main>
  );
}
