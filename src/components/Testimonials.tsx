"use client";

import { useEffect, useRef, useState } from "react";
import { gsap, motion } from "@/lib/motion";
import { testimonials } from "@/config/site";

/**
 * Same behaviour as the reference's Glide slider: one slide per view, a sideways slide
 * on the Glide curve, autoplay every 5s, and a rewind to the first slide after the last.
 */
export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const track = useRef<HTMLDivElement>(null);
  const count = testimonials.length;

  useEffect(() => {
    if (!track.current) return;
    gsap.to(track.current, {
      xPercent: -100 * index,
      duration: motion.slideDuration,
      ease: motion.slideEase,
      overwrite: true,
    });
  }, [index]);

  // Restarting the timer on every change keeps a manual click from being cut short.
  useEffect(() => {
    const id = window.setTimeout(() => setIndex((i) => (i + 1) % count), motion.autoplayMs);
    return () => window.clearTimeout(id);
  }, [index, count]);

  const go = (dir: 1 | -1) => setIndex((i) => Math.min(count - 1, Math.max(0, i + dir)));

  return (
    <section id="reviews" className="on-dark bg-deep px-[3vw] py-24 text-white md:py-28">
      <h2 data-fade className="text-center font-serif text-[26px] italic md:text-[30px]">
        Our Students And Alumni Say It All
      </h2>

      <div className="relative mt-14">
        <div className="overflow-hidden" aria-roledescription="carousel">
          <div ref={track} className="flex">
            {testimonials.map((t, i) => (
              <div
                key={t.name}
                className="w-full shrink-0 px-12 md:px-28"
                aria-hidden={i !== index}
                role="group"
                aria-label={`Review ${i + 1} of ${count}`}
              >
                <div className="mx-auto max-w-[880px] text-center">
                  <blockquote className="font-serif text-[26px] leading-[1.3] md:text-[36px]">“{t.quote}”</blockquote>
                  <p className="label mt-8 text-[14px] font-semibold">{t.name}</p>
                  <p className="label mt-3 text-[11px] text-blush">{t.role} – New ITC Training Center</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => go(-1)}
          aria-label="Previous review"
          className="absolute left-0 top-1/2 -translate-y-1/2 text-3xl transition-opacity duration-100 hover:opacity-50"
        >
          ←
        </button>
        <button
          type="button"
          onClick={() => go(1)}
          aria-label="Next review"
          className="absolute right-0 top-1/2 -translate-y-1/2 text-3xl transition-opacity duration-100 hover:opacity-50"
        >
          →
        </button>
      </div>

      <div className="mt-10 flex justify-center gap-3">
        {testimonials.map((_, i) => (
          <button
            key={i}
            type="button"
            aria-label={`Show review ${i + 1}`}
            aria-current={i === index}
            onClick={() => setIndex(i)}
            className={`size-2 rounded-full border border-white transition-colors duration-100 ease-out ${
              i === index ? "bg-white" : "bg-transparent"
            }`}
          />
        ))}
      </div>
    </section>
  );
}
