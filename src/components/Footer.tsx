"use client";

import Logo from "./Logo";
import ScrollLink from "./ScrollLink";
import { scrollToTarget, useLenis } from "./SmoothScroll";
import { formatPhone, site, telHref } from "@/config/site";

const quickLinks = [
  { label: "Apply now", href: "#request-info" },
  { label: "Courses", href: "#courses" },
  { label: "Salon services", href: "#services" },
  { label: "Reviews", href: "#reviews" },
  { label: "Gallery", href: "#gallery" },
];

function Social() {
  const cls = "size-5 fill-current transition-colors hover:fill-blush";
  return (
    <div className="flex items-center justify-center gap-5">
      <a href={site.social.facebook} target="_blank" rel="noreferrer" aria-label="Facebook">
        <svg viewBox="0 0 24 24" className={cls}>
          <path d="M14 8V6c0-.9.6-1 1-1h2V1h-3c-3.3 0-4 2.4-4 4v3H8v4h2v11h4V12h3l.5-4H14z" />
        </svg>
      </a>
      <a href={site.social.instagram} target="_blank" rel="noreferrer" aria-label="Instagram">
        <svg viewBox="0 0 24 24" className={cls}>
          <path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2c-2.7 0-3 0-4.1.1C4.2 2.3 2.3 4.2 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.2 3.7 2.1 5.6 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.7-.2 5.6-2.1 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.2-3.7-2.1-5.6-5.8-5.8C15 2 14.7 2 12 2zm0 1.8c2.7 0 3 0 4 .1 2.7.1 4 1.4 4.1 4.1.1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.7-1.4 4-4.1 4.1-1 .1-1.3.1-4 .1s-3 0-4-.1C5.3 20 4 18.7 3.9 16c-.1-1-.1-1.3-.1-4s0-3 .1-4C4 5.3 5.3 4 8 3.9c1 0 1.3-.1 4-.1z" />
        </svg>
      </a>
      <a href={site.social.messenger} target="_blank" rel="noreferrer" aria-label="Messenger">
        <svg viewBox="0 0 24 24" className={cls}>
          <path d="M12 2C6.4 2 2 6.1 2 11.6c0 2.9 1.2 5.4 3.1 7.1V22l3-1.7c1.2.3 2.5.5 3.9.5 5.6 0 10-4.1 10-9.6S17.6 2 12 2zm1 12.9-2.5-2.7-5 2.7 5.5-5.8 2.6 2.7 4.9-2.7-5.5 5.8z" />
        </svg>
      </a>
    </div>
  );
}

export default function Footer() {
  const lenis = useLenis();
  return (
    <footer id="contact" className="on-dark bg-ink text-white">
      <div className="grid border-b border-white/30 md:grid-cols-3">
        <div className="border-b border-white/30 px-8 py-14 text-center md:border-b-0 md:border-r">
          <p className="label text-[12px] font-semibold">Quick links</p>
          <ul className="mt-6 space-y-2">
            {quickLinks.map((l) => (
              <li key={l.href}>
                <ScrollLink href={l.href} className="label text-[13px] hover:text-blush">
                  {l.label}
                </ScrollLink>
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col items-center justify-center gap-8 border-b border-white/30 px-8 py-14 md:border-b-0 md:border-r">
          <Logo variant="light" />
          <Social />
        </div>

        <div className="px-8 py-14 text-center">
          <p className="label text-[12px] font-semibold">Get in touch</p>
          <p className="label mt-6 text-[12px]">Student admissions:</p>
          <a href={telHref(site.phones.admissions)} className="mt-2 block text-[14px] text-blush underline">
            {formatPhone(site.phones.admissions)}
          </a>
          <p className="label mt-6 text-[12px]">Book a service:</p>
          <a href={telHref(site.phones.salon)} className="mt-2 block text-[14px] text-blush underline">
            {formatPhone(site.phones.salon)}
          </a>
          <a href={`mailto:${site.email}`} className="mt-6 block text-[14px] underline">
            {site.email}
          </a>
          <a href={site.mapUrl} target="_blank" rel="noreferrer" className="mt-6 block text-[13px] leading-relaxed text-white/80 hover:text-white">
            {site.address.line1}, {site.address.line2}
            <br />
            {site.address.city} · {site.address.landmark}
          </a>
        </div>
      </div>

      <div className="flex flex-col items-center justify-between gap-6 px-8 py-8 md:flex-row md:pr-28">
        <p className="label text-[11px] text-white/70">#umanewitc · Beauty · Hair · Makeup · Nails · Lashes</p>
        <button
          type="button"
          onClick={() => scrollToTarget(lenis, 0)}
          className="label group flex items-center gap-4 text-[12px]"
        >
          Back to top
          <span className="grid size-11 place-items-center rounded-full border border-white transition-colors group-hover:bg-white group-hover:text-black">
            ↑
          </span>
        </button>
      </div>

      <div className="border-t border-white/30 px-8 py-6 text-center">
        <p className="label text-[10px] leading-relaxed text-white/70">
          © 2026 {site.legalName}, Kathmandu, Nepal. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
