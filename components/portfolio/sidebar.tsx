"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { FileText, Mail } from "lucide-react";
import { Github } from "@/components/icons/github";
import { Linkedin } from "@/components/icons/linkedin";
import { useLanguage } from "@/components/language-provider";
import { navItems, profile } from "@/lib/portfolio-data";

function useActiveSection() {
  const [active, setActive] = useState<string>(navItems[0].id);

  useEffect(() => {
    const sections = navItems
      .map((n) => document.getElementById(n.id))
      .filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -60% 0px" }
    );
    sections.forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  return active;
}

const iconLink =
  "inline-flex size-9 items-center justify-center rounded-lg text-[#666666] transition-colors hover:bg-[#F8F8F8] hover:text-[#2563EB] focus-visible:outline-2 focus-visible:outline-[#2563EB]";

function LangSwitch() {
  const { language, setLanguage } = useLanguage();
  return (
    <div role="group" aria-label="Language" className="inline-flex rounded-md border border-[#E5E5E5] p-0.5 text-xs font-medium">
      {(["US", "ID"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLanguage(l)}
          aria-pressed={language === l}
          className="rounded px-2 py-1 text-[#666666] transition-colors hover:text-[#111111] aria-pressed:bg-[#111111] aria-pressed:text-white"
        >
          {l}
        </button>
      ))}
    </div>
  );
}

export function Sidebar() {
  const active = useActiveSection();
  const { language: lang } = useLanguage();

  const nav = (
    <ul className="flex gap-1 md:flex-col md:gap-0.5">
      {navItems.map((item) => (
        <li key={item.id}>
          <a
            href={`#${item.id}`}
            aria-current={active === item.id ? "true" : undefined}
            className="block whitespace-nowrap rounded-md px-3 py-1.5 text-xs font-medium uppercase tracking-[0.08em] text-[#666666] transition-colors hover:text-[#111111] aria-[current=true]:text-[#111111] aria-[current=true]:underline aria-[current=true]:decoration-[#2563EB] aria-[current=true]:decoration-2 aria-[current=true]:underline-offset-4 md:px-0 md:py-1"
          >
            {item.label[lang]}
          </a>
        </li>
      ))}
    </ul>
  );

  return (
    <>
      {/* Mobile: top navigation */}
      <header className="sticky top-0 z-40 border-b border-[#E5E5E5] bg-[#F8F8F8]/90 backdrop-blur md:hidden">
        <div className="flex items-center justify-between px-4 pt-3">
          <span className="text-base font-medium tracking-tight">{profile.name}</span>
          <div className="flex items-center gap-1">
            <LangSwitch />
            <a href={`mailto:${profile.email}`} aria-label="Email" className={iconLink}>
              <Mail className="size-4" />
            </a>
          </div>
        </div>
        <nav aria-label="Primary" className="overflow-x-auto px-2 pb-2">
          {nav}
        </nav>
      </header>

      {/* Tablet/desktop: sticky sidebar panel */}
      <aside className="hidden border-r border-[#E5E5E5] bg-white md:sticky md:top-0 md:flex md:h-screen md:w-[230px] md:shrink-0 md:flex-col md:overflow-y-auto lg:w-[270px]">
        <div className="flex items-center justify-between border-b border-[#E5E5E5] px-6 py-3 lg:px-8">
          <span className="text-[11px] font-medium uppercase tracking-[0.1em] text-[#888888]">{lang === "ID" ? "Bahasa" : "Language"}</span>
          <LangSwitch />
        </div>
        <div className="p-6 lg:p-8">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-[#EDEDED]">
            <Image
              src={profile.photo}
              alt={`Portrait of ${profile.name}`}
              fill
              sizes="300px"
              className="object-cover"
              priority
            />
          </div>
          <h1 className="mt-5 text-xl font-medium tracking-tight text-[#111111]">{profile.name}</h1>
          <p className="mt-1 text-[13px] leading-5 text-[#666666]">{profile.role[lang]}</p>
        </div>
        <nav aria-label="Primary" className="border-t border-[#E5E5E5] px-6 py-6 lg:px-8">
          {nav}
        </nav>
        <div className="mt-auto border-t border-[#E5E5E5] px-6 py-5 lg:px-8">
          <ul className="-ml-2 flex items-center gap-1">
            <li>
              <a href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className={iconLink}>
                <Github className="size-4" />
              </a>
            </li>
            <li>
              <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className={iconLink}>
                <Linkedin className="size-4" />
              </a>
            </li>
            <li>
              <a href={`mailto:${profile.email}`} aria-label="Email" className={iconLink}>
                <Mail className="size-4" />
              </a>
            </li>
            <li>
              <a href={profile.cv} target="_blank" rel="noopener noreferrer" aria-label="CV" className={iconLink}>
                <FileText className="size-4" />
              </a>
            </li>
          </ul>
          <p className="mt-3 text-xs text-[#888888]">© {new Date().getFullYear()} {profile.name}</p>
        </div>
      </aside>
    </>
  );
}
