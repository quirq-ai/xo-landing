import type { Metadata } from "next";
import Link from "next/link";
import { BrandLogo } from "@/components/brand-logo";
import { FooterSection } from "@/components/landing/footer-section";
import { StructuredData } from "@/components/structured-data";
import { PERSON_URL, SITE_IDENTITY, SITE_URL, QUIRQ_URL } from "@/lib/site-identity";

export const metadata: Metadata = {
  title: "About XO Labs | XO",
  description: "XO Labs develops XO Space and researches how to measure AI agent work. Learn about XO, spaces and the quirq measurement concept.",
  alternates: { canonical: `${SITE_URL}/about` },
};

export default function About() {
  return (
    <main className="min-h-screen bg-black text-white">
      <StructuredData data={SITE_IDENTITY} />
      <article className="mx-auto max-w-[760px] px-6 pt-16 pb-20">
        <Link href="/" aria-label="XO home" className="inline-flex rounded focus-visible:outline focus-visible:outline-offset-4"><BrandLogo className="h-12 w-12" /></Link>
        <h1 className="mt-10 font-display text-4xl md:text-5xl">About XO Labs</h1>
        <p className="mt-6 text-lg leading-relaxed text-white/75">XO Labs develops XO Space and researches how to measure AI agent work.</p>
        <section className="mt-12 space-y-5 leading-relaxed text-white/75">
          <h2 className="text-2xl font-semibold text-white">Work inside an agent session</h2>
          <p>XO is the product identity. XO Space helps people set up and manage work from inside existing agent sessions, including Claude Code and Codex. A space is the environment where that work happens.</p>
          <p>Open-source XO Space supports local work. Managed cloud extends that environment to hosted work. Read the <a className="underline underline-offset-4" href="https://docs.xo.builders">XO documentation</a> for the available setup paths.</p>
        </section>
        <section className="mt-12 space-y-5 leading-relaxed text-white/75">
          <h2 className="text-2xl font-semibold text-white">quirq: researching delivered work</h2>
          <p>quirq is a research and measurement concept developed by XO Labs: a proposed unit of verified, owner-valued AI work. The research asks how to account for delivered work using an owner-defined outcome, a budget, captured state and verification.</p>
          <p>The whitepaper, <cite>quirq: a unit of work for intelligence</cite>, is authored by Suraj Sharma, XO Labs. It is a research proposal with claims and experiments at different evidence levels; publication does not establish quirq as an industry standard.</p>
          <p><Link className="underline underline-offset-4" href="/whitepaper">Read the whitepaper</Link> · <a className="underline underline-offset-4" href={`${QUIRQ_URL}/about`}>About quirq</a> · <a className="underline underline-offset-4" href={`${QUIRQ_URL}/research`}>Research notes and experiments</a></p>
        </section>
        <section className="mt-12 space-y-5 leading-relaxed text-white/75">
          <h2 className="text-2xl font-semibold text-white">Founder</h2>
          <p>XO Labs was co-founded in January 2025 by <a className="underline underline-offset-4" href={`${PERSON_URL}/`}>Suraj Sharma</a>, who is its CEO. Before XO Labs he was a software engineer at Microsoft from 2018 to 2022, working on the ChakraCore and V8 JavaScript engines. He studied computer science at Stony Brook University.</p>
          <p><a className="underline underline-offset-4" href={`${PERSON_URL}/about/`}>About Suraj Sharma</a> · <Link className="underline underline-offset-4" href="/press">Press</Link></p>
        </section>
        <section className="mt-12 space-y-5 leading-relaxed text-white/75">
          <h2 className="text-2xl font-semibold text-white">Official profiles and contact</h2>
          <p>The company LinkedIn profile uses the name quirq; its earlier XO Builders address redirects to the same profile.</p>
          <ul className="list-disc space-y-3 pl-5">
            <li><a className="underline underline-offset-4" href="https://www.linkedin.com/company/quirqai">XO Labs on LinkedIn, under quirq</a></li>
            <li><a className="underline underline-offset-4" href="https://github.com/quirq-ai">Open source on GitHub</a></li>
            <li><a className="underline underline-offset-4" href="https://x.com/xo_builders">XO on X</a> · <a className="underline underline-offset-4" href="https://x.com/quirq_ai">quirq on X</a></li>
          </ul>
          <p>Contact: <a className="underline underline-offset-4" href="mailto:team@xo.builders">team@xo.builders</a>. Research questions and corrections: <a className="underline underline-offset-4" href="mailto:suraj@xo.builders">suraj@xo.builders</a>.</p>
        </section>
      </article>
      <FooterSection />
    </main>
  );
}
