"use client";

import Image from "next/image";
import { useLanguage } from "@/components/language-provider";
import { ArrowUpRight, FileText, Globe, Mail } from "lucide-react";
import { Github } from "@/components/icons/github";
import { Linkedin } from "@/components/icons/linkedin";
import {
  copy,
  copyrights,
  experience,
  expertiseTags,
  navLabel,
  profile,
  projects,
  publications,
  research,
  skills,
  tx,
} from "@/lib/portfolio-data";
import { Reveal } from "./reveal";
import { ContactForm } from "./contact-form";

function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|\[\[[^\]]+\]\])/).map((part, i) => {
        if (part.startsWith("**")) {
          return <strong key={i} className="font-medium text-[#111111]">{part.slice(2, -2)}</strong>;
        }
        if (part.startsWith("[[")) {
          const [label, href] = part.slice(2, -2).split("|");
          return (
            <a
              key={i}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#111111] underline decoration-[#2563EB] decoration-1 underline-offset-4 transition-colors hover:text-[#2563EB]"
            >
              {label}
            </a>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

const label = "text-[11px] font-medium uppercase tracking-[0.1em] text-[#888888]";
const link =
  "inline-flex items-center gap-1 text-[13px] text-[#666666] transition-colors hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]";
const row = "border-t border-dashed border-[#DADADA] py-6 first:border-t-0 first:pt-0";
const btn =
  "inline-flex items-center gap-2 rounded-md border border-[#E5E5E5] bg-white px-3.5 py-1.5 text-[13px] font-medium transition-colors hover:border-[#111111]";

function Section({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="scroll-mt-24 py-10 md:scroll-mt-4">
      <Reveal>
        <h2 id={`${id}-title`} className="mb-6 text-sm font-medium uppercase tracking-[0.08em] text-[#111111]">
          {title}
        </h2>
        {children}
      </Reveal>
    </section>
  );
}

export function Hero() {
  const { language: lang } = useLanguage();
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 pb-10 pt-8 md:scroll-mt-4 md:pt-8">
      <Reveal>
        <h2 id="about-title" className="text-[26px] font-medium leading-[1.25] tracking-tight text-[#111111] sm:text-[30px]">
          {copy.heroLead[lang]} <span className="text-[#8A9199]">{copy.heroSub[lang]}</span>
        </h2>
        <div className="mt-6 space-y-4 text-[15px] leading-[1.7] text-[#444444]">
          {copy.about.map((para, i) => (
            <p key={i}><Rich text={para[lang]} /></p>
          ))}
        </div>
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="Expertise">
          {expertiseTags.map((tag) => (
            <li key={tx(tag, "US")} className="rounded-md border border-[#111111] px-2.5 py-1 text-[11px] font-medium uppercase tracking-wider text-[#111111]">
              {tx(tag, lang)}
            </li>
          ))}
        </ul>
      </Reveal>
    </section>
  );
}

export function Projects() {
  const { language: lang } = useLanguage();
  return (
    <Section id="projects" title={navLabel("projects", lang)}>
      <div>
        {projects.map((p) => (
          <article key={p.title} className={`${row} flex flex-col gap-4 sm:flex-row sm:gap-7`}>
            <div className="relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-sm border border-[#E5E5E5] bg-white sm:w-[300px]">
              <Image
                src={p.image}
                alt={`${p.title} screenshot`}
                fill
                sizes="(min-width: 640px) 300px, 100vw"
                className="object-cover object-top"
              />
            </div>
            <div className="min-w-0 flex-1">
              <p className={label}>{p.stack.map((x) => tx(x, lang)).join(" · ")}</p>
              <h3 className="mt-1.5 text-lg font-medium leading-snug tracking-tight text-[#111111]">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-[#666666]">{p.description[lang]}</p>
              {p.demo && (
                <div className="mt-3 flex gap-4">
                  <a href={p.demo} target="_blank" rel="noopener noreferrer" className={link}>
                    <Globe className="size-3.5" /> {copy.demo[lang]}
                  </a>
                </div>
              )}
            </div>
          </article>
        ))}
      </div>
      <a href={profile.github} target="_blank" rel="noopener noreferrer" className={`${link} mt-2`}>
        <Github className="size-3.5" /> {copy.moreGithub[lang]} <ArrowUpRight className="size-3" />
      </a>
    </Section>
  );
}

export function Research() {
  const { language: lang } = useLanguage();
  return (
    <Section id="research" title={navLabel("research", lang)}>
      <article className={row}>
        <p className={label}>{research.status[lang]}</p>
        <h3 className="mt-1.5 text-lg font-medium leading-snug tracking-tight text-[#111111]">{research.title[lang]}</h3>
        <p className="mt-1.5 text-sm leading-6 text-[#666666]">{research.abstract[lang]}</p>
        <p className="mt-2 text-xs text-[#888888]">{research.tags.map((x) => tx(x, lang)).join(" · ")}</p>
        {research.links.length > 0 && <div className="mt-3 flex flex-wrap gap-4">
          {research.links.map((l) => (
            <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className={link}>
              <FileText className="size-3.5" /> {l.label[lang]}
            </a>
          ))}
        </div>}
      </article>
      <h3 className="mb-2 mt-4 text-[13px] font-medium text-[#111111]">{copy.researchPapers[lang]}</h3>
      {publications.map((p) => (
        <article key={p.href} className={row}>
          <p className={label}>{copy.paper[lang]}</p>
          <h3 className="mt-1.5 text-base font-medium leading-snug text-[#111111]">{p.title[lang]}</h3>
          <div className="mt-3">
            <a href={p.href} target="_blank" rel="noopener noreferrer" className={link}>
              <FileText className="size-3.5" /> {copy.paper[lang]}
            </a>
          </div>
        </article>
      ))}
    </Section>
  );
}

export function Hki() {
  const { language: lang } = useLanguage();
  return (
    <Section id="hki" title={navLabel("hki", lang)}>
      <p className="mb-6 text-[15px] leading-7 text-[#444444]">{copy.hkiIntro[lang]}</p>
      {copyrights.map((c) => (
        <article key={c.file} className={row}>
          <p className={label}>{copy.copyright[lang]}</p>
          <h3 className="mt-1.5 text-base font-medium leading-snug text-[#111111]">{c.title[lang]}</h3>
          <div className="mt-3">
            <a href={c.file} target="_blank" rel="noopener noreferrer" className={link}>
              <FileText className="size-3.5" /> {copy.openDoc[lang]}
            </a>
          </div>
        </article>
      ))}
    </Section>
  );
}

export function Experience() {
  const { language: lang } = useLanguage();
  return (
    <Section id="experience" title={navLabel("experience", lang)}>
      <ol>
        {experience.map((e) => (
          <li key={`${e.org}-${e.period.US}`} className={`${row} grid gap-1 sm:grid-cols-[150px_1fr] sm:gap-7`}>
            <p className="pt-0.5 text-xs text-[#888888]">{e.period[lang]}</p>
            <div>
              <h3 className="text-[15px] font-medium text-[#111111]">
                {e.role[lang]} <span className="font-normal text-[#666666]">· {e.org}</span>
              </h3>
              <p className="mt-1 text-sm leading-6 text-[#666666]">{e.description[lang]}</p>
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

export function Skills() {
  const { language: lang } = useLanguage();
  return (
    <Section id="skills" title={navLabel("skills", lang)}>
      <dl>
        {skills.map((g) => (
          <div key={g.group.US} className={`${row} grid gap-1 sm:grid-cols-[150px_1fr] sm:gap-7`}>
            <dt className="text-[15px] font-medium text-[#111111]">{g.group[lang]}</dt>
            <dd className="text-sm leading-6 text-[#666666]">{g.items.map((x) => tx(x, lang)).join(" · ")}</dd>
          </div>
        ))}
      </dl>
    </Section>
  );
}

export function Contact() {
  const { language: lang } = useLanguage();
  return (
    <Section id="contact" title={navLabel("contact", lang)}>
      <p className="text-[15px] leading-7 text-[#444444]">
        {copy.contactIntro[lang]}
      </p>
      <div className="mt-4 flex flex-wrap items-center gap-2">
        <a href={`mailto:${profile.email}`} className="inline-flex items-center gap-2 rounded-md bg-[#2563EB] px-3.5 py-1.5 text-[13px] font-medium text-white transition-colors hover:bg-[#1d4fd8]">
          <Mail className="size-4" /> {copy.emailMe[lang]}
        </a>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className={btn}><Github className="size-4" /> GitHub</a>
        <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className={btn}><Linkedin className="size-4" /> LinkedIn</a>
        <a href={profile.cv} target="_blank" rel="noopener noreferrer" className={btn}><FileText className="size-4" /> CV</a>
      </div>
      <ContactForm />
    </Section>
  );
}
