"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { gsap, motion } from "@/lib/motion";
import { gallery, site } from "@/config/site";

const GAP = 8;

/** Behaves like the reference's Swiper photo strip: arrows step one tile at a time, swipe on touch. */
export default function Gallery() {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(gallery.length - 1);
  const drag = useRef<{ x: number; active: boolean }>({ x: 0, active: false });

  const step = useCallback(() => {
    const first = track.current?.firstElementChild as HTMLElement | null;
    return first ? first.offsetWidth + GAP : 0;
  }, []);

  // Work out how many tiles fit, so the strip stops at its last full view.
  useEffect(() => {
    const measure = () => {
      const el = track.current;
      const s = step();
      if (!el || !s) return;
      const perView = Math.round((el.parentElement!.clientWidth + GAP) / s);
      const max = Math.max(0, gallery.length - perView);
      setMaxIndex(max);
      setIndex((i) => Math.min(i, max));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, [step]);

  useEffect(() => {
    if (!track.current) return;
    gsap.to(track.current, { x: -index * step(), duration: motion.carouselDuration, ease: "power1.out", overwrite: true });
  }, [index, step, maxIndex]);

  const go = (dir: 1 | -1) => setIndex((i) => Math.min(maxIndex, Math.max(0, i + dir)));

  return (
    <section id="gallery" className="bg-white pb-10">
      <div
        className="relative overflow-hidden"
        onPointerDown={(e) => (drag.current = { x: e.clientX, active: true })}
        onPointerUp={(e) => {
          if (!drag.current.active) return;
          drag.current.active = false;
          const dx = e.clientX - drag.current.x;
          if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1);
        }}
        onPointerLeave={() => (drag.current.active = false)}
      >
        <div ref={track} className="flex touch-pan-y" style={{ gap: GAP }}>
          {gallery.map((g, i) => (
            <a
              key={g.src}
              href={site.social.facebook}
              target="_blank"
              rel="noreferrer"
              draggable={false}
              className="no-fade group relative block aspect-square w-[70vw] shrink-0 overflow-hidden transition-transform duration-[400ms] ease-[ease] hover:-translate-y-[2px] sm:w-[40vw] md:w-[calc((100%-32px)/5)]"
            >
              <Image
                src={g.src}
                alt={g.alt}
                fill
                draggable={false}
                sizes="(min-width: 768px) 20vw, 70vw"
                className="object-cover transition-transform duration-300 ease-[ease] group-hover:scale-[1.03]"
              />
              {i === 1 && (
                <span className="absolute inset-x-4 bottom-5 font-serif text-[28px] uppercase leading-none text-white drop-shadow">
                  Admission
                  <br />
                  open now →
                </span>
              )}
              {/* Hover mask, as on the reference strip */}
              <span className="absolute inset-0 grid place-items-center bg-black/40 opacity-0 transition-opacity duration-500 ease-out group-hover:opacity-100">
                <svg viewBox="0 0 24 24" className="size-7 fill-white" aria-hidden>
                  <path d="M14 8V6c0-.9.6-1 1-1h2V1h-3c-3.3 0-4 2.4-4 4v3H8v4h2v11h4V12h3l.5-4H14z" />
                </svg>
              </span>
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label="Previous photos"
          onClick={() => go(-1)}
          disabled={index === 0}
          className="absolute left-0 top-1/2 z-10 grid h-12 w-9 -translate-y-1/2 place-items-center text-3xl text-white opacity-70 transition-colors duration-300 hover:bg-black/60 hover:opacity-100 disabled:hidden"
        >
          ‹
        </button>
        <button
          type="button"
          aria-label="Next photos"
          onClick={() => go(1)}
          disabled={index >= maxIndex}
          className="absolute right-0 top-1/2 z-10 grid h-12 w-9 -translate-y-1/2 place-items-center text-3xl text-white opacity-70 transition-colors duration-300 hover:bg-black/60 hover:opacity-100 disabled:hidden"
        >
          ›
        </button>
      </div>

      <div className="mt-4 flex justify-center">
        <a
          href={site.social.facebook}
          target="_blank"
          rel="noreferrer"
          className="flex items-center gap-2 rounded bg-black px-3 py-1.5 text-[12px] text-white transition-shadow duration-300 hover:shadow-[inset_0_0_20px_20px_rgba(255,255,255,0.2)]"
        >
          <svg viewBox="0 0 24 24" className="size-3.5 fill-current" aria-hidden>
            <path d="M14 8V6c0-.9.6-1 1-1h2V1h-3c-3.3 0-4 2.4-4 4v3H8v4h2v11h4V12h3l.5-4H14z" />
          </svg>
          View on Facebook
        </a>
      </div>
    </section>
  );
}
