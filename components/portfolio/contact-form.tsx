"use client";

import { useState } from "react";
import { useLanguage } from "@/components/language-provider";
import { copy, profile } from "@/lib/portfolio-data";

const field =
  "w-full rounded-md border border-[#E5E5E5] bg-white px-3 py-2 text-sm text-[#111111] placeholder:text-[#999] transition-colors focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20";

/** No backend: opens the visitor's mail client with the message pre-filled. */
export function ContactForm() {
  const { language: lang } = useLanguage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`${copy.formSubject[lang]} ${name}`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  return (
    <form onSubmit={onSubmit} className="mt-8 w-full space-y-4 border-t border-dashed border-[#DADADA] pt-8">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block text-sm font-medium text-[#111111]">
          {copy.formName[lang]}
          <input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className={`${field} mt-1.5`} />
        </label>
        <label className="block text-sm font-medium text-[#111111]">
          {copy.formEmail[lang]}
          <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" className={`${field} mt-1.5`} />
        </label>
      </div>
      <label className="block text-sm font-medium text-[#111111]">
        {copy.formMessage[lang]}
        <textarea required rows={5} value={message} onChange={(e) => setMessage(e.target.value)} className={`${field} mt-1.5 resize-y`} />
      </label>
      <button
        type="submit"
        className="rounded-md bg-[#111111] px-3.5 py-1.5 text-sm font-medium text-white transition-colors hover:bg-[#2563EB] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
      >
        {copy.formSend[lang]}
      </button>
    </form>
  );
}
