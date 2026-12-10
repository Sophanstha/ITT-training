"use client";

import { useEffect, useRef, useState } from "react";
import Logo from "./Logo";
import ScrollLink from "./ScrollLink";
import { useLenis } from "./SmoothScroll";
import { gsap, motion } from "@/lib/motion";
import { courses, formatPhone, nav, salonServices, site, telHref } from "@/config/site";

const menuColumns = [
  {
    title: "Courses",
    links: [...courses, "Self Makeup Course"].map((c) => ({ label: c, href: "#courses" })),
  },
  {
    title: "Training",
    links: [
      { label: "Free 1-Day Workshop", href: "#request-info" },
      { label: "Why New ITC", href: "#why" },
      { label: "Your Career", href: "#career" },
      { label: "Certificates", href: "#career" },
      { label: "Job Guarantee Support", href: "#why" },
    ],
  },
  {
    title: "Salon Services",
    links: salonServices.map((s) => ({ label: s, href: "#services" })),
  },
  {
    title: "About",
    links: [
      { label: "Student Reviews", href: "#reviews" },
      { label: "Gallery", href: "#gallery" },
      { label: "Contact", href: "#contact" },
    ],
  },
];

function MenuButton({ onClick, open }: { onClick: () => void; open: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={open ? "Close menu" : "Open menu"}
      aria-expanded={open}
      className="relative grid size-10 place-items-center transition-opacity duration-100 hover:opacity-50"
    >
      <span className="flex w-[22px] flex-col gap-[6px]">
        <span className="h-[2px] w-full bg-current" />
        <span className="h-[2px] w-full bg-current" />
        <span className="h-[2px] w-full bg-current" />
      </span>
    </button>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const lenis = useLenis();
  const overlay = useRef<HTMLDivElement>(null);

  // The reference mega menu simply fades in over the page (0.2s ease-out) and locks scrolling.
  useEffect(() => {
    const el = overlay.current;
    if (!el) return;
    if (open) {
      lenis?.stop();
      gsap.set(el, { display: "block" });
      gsap.to(el, { opacity: 1, duration: motion.menuDuration, ease: "power1.out", overwrite: true });
    } else {
      lenis?.start();
      gsap.to(el, {
        opacity: 0,
        duration: motion.menuDuration,
        ease: "power1.out",
        overwrite: true,
        onComplete: () => {
          gsap.set(el, { display: "none" });
        },
      });
    }
  }, [open, lenis]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <div id="top" className="bg-navy px-4 py-2.5 text-center">
        <p className="font-serif text-[15px] tracking-[1px] text-cream md:text-[18px]" style={{ fontWeight: 400 }}>
          <span className="font-semibold">NEW</span> {site.announcement}
        </p>
      </div>

      <div className="hidden justify-end gap-3 px-[3vw] lg:flex">
        <a href={telHref(site.phones.salon)} className="label bg-white px-4 py-3 text-[13px]">
          Book a service: <span className="text-rust">{formatPhone(site.phones.salon)}</span>
        </a>
        <a href={telHref(site.phones.admissions)} className="label bg-white px-4 py-3 text-[13px]">
          Student admissions: <span className="text-rust">{formatPhone(site.phones.admissions)}</span>
        </a>
        <span className="flex items-center gap-1 px-2 text-[12px]">
          <a href={site.social.facebook} target="_blank" rel="noreferrer">
            Facebook
          </a>
          |
          <a href={site.social.instagram} target="_blank" rel="noreferrer">
            Instagram
          </a>
        </span>
      </div>

      <header className="flex items-center justify-between px-[3vw] py-5 lg:py-3">
        <ScrollLink href="#top" className="block" aria-label={site.name}>
          <Logo />
        </ScrollLink>
        <nav className="flex items-center gap-5 md:gap-8">
          <div className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <ScrollLink key={item.href} href={item.href} className="label text-[15px] text-black">
                {item.label}
              </ScrollLink>
            ))}
          </div>
          <ScrollLink href="#request-info" className="btn btn-peach hidden sm:inline-flex">
            Request info
          </ScrollLink>
          <MenuButton open={open} onClick={() => setOpen(true)} />
        </nav>
      </header>

      {/* Mega menu, laid out like the reference */}
      <div
        ref={overlay}
        className="fixed inset-0 z-50 hidden overflow-y-auto bg-sand px-[3vw] pb-16 opacity-0"
        data-lenis-prevent
        role="dialog"
        aria-modal="true"
        aria-label="Site menu"
      >
        <div className="flex items-center justify-between py-5 lg:py-6">
          <ScrollLink href="#top" onNavigate={close} className="block">
            <Logo />
          </ScrollLink>
          <MenuButton open={open} onClick={close} />
        </div>

        <div className="mt-6 grid gap-8 md:grid-cols-[1fr_auto] md:items-start">
          <h2 className="font-serif text-[36px] leading-[1.15] md:text-[44px]">
            Start your <em>beauty career</em>
            <br className="hidden md:block" /> with us.
          </h2>
          <div className="flex flex-wrap gap-3 md:max-w-[460px] md:justify-end">
            <ScrollLink href="#request-info" onNavigate={close} className="btn btn-slate">
              Apply now
            </ScrollLink>
            <ScrollLink href="#request-info" onNavigate={close} className="btn btn-peach">
              Request info
            </ScrollLink>
            <a href={telHref(site.phones.salon)} className="btn bg-[#ecc9ad] text-black hover:bg-black hover:text-white">
              Book a service
            </a>
          </div>
        </div>

        <div className="label mt-8 space-y-2 text-[13px]">
          <p>
            Student admissions:{" "}
            <a href={telHref(site.phones.admissions)} className="text-rust">
              {formatPhone(site.phones.admissions)}
            </a>
          </p>
          <p>
            Book a service:{" "}
            <a href={telHref(site.phones.salon)} className="text-rust">
              {formatPhone(site.phones.salon)}
            </a>
          </p>
        </div>

        <hr className="my-10 border-black/40" />

        <div className="grid grid-cols-2 gap-10 md:grid-cols-4">
          {menuColumns.map((col) => (
            <div key={col.title}>
              <p className="label text-[16px] font-semibold">{col.title}</p>
              <ul className="mt-5 space-y-2">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <ScrollLink href={l.href} onNavigate={close} className="text-[14px] text-black/80">
                      {l.label}
                    </ScrollLink>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
