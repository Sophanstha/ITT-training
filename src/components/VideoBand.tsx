"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { gsap } from "@/lib/motion";
import { images, site } from "@/config/site";

const frames = [
  { src: images.classroom, alt: "Students and trainers in the New ITC training salon" },
  { src: images.certificates, alt: "Graduates holding their certificates" },
  { src: images.ringLight, alt: "Makeup looks by New ITC students" },
  { src: images.holiFour, alt: "The New ITC team in the salon" },
];

/**
 * Stand-in for the reference's full-width background video: a slow, looping
 * crossfade of New ITC photos with the same centred pause/play control.
 * Swap in a real reel (a <video> tag) once the client sends the files.
 */
export default function VideoBand() {
  const root = useRef<HTMLDivElement>(null);
  const tl = useRef<gsap.core.Timeline | null>(null);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const layers = gsap.utils.toArray<HTMLElement>("[data-frame]", el);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    gsap.set(layers, { opacity: 0, scale: 1.08 });
    gsap.set(layers[0], { opacity: 1 });
    if (reduce) return;

    const hold = 4;
    const fade = 1.2;
    const t = gsap.timeline({ repeat: -1 });
    layers.forEach((layer, i) => {
      const next = layers[(i + 1) % layers.length];
      const start = i * hold;
      // Slow push-in while a frame is on screen, like moving footage.
      t.fromTo(layer, { scale: 1.08 }, { scale: 1, duration: hold + fade, ease: "none" }, start);
      t.to(next, { opacity: 1, duration: fade, ease: "power1.inOut" }, start + hold);
      t.set(layer, { opacity: 0 }, start + hold + fade);
    });
    tl.current = t;
    return () => {
      t.kill();
    };
  }, []);

  const toggle = () => {
    const t = tl.current;
    if (!t) return;
    if (playing) t.pause();
    else t.play();
    setPlaying(!playing);
  };

  return (
    <section ref={root} className="relative h-[60vh] min-h-[400px] overflow-hidden bg-black md:h-[750px]">
      {frames.map((f, i) => (
        <div key={f.src} data-frame className="absolute inset-0" style={{ opacity: i === 0 ? 1 : 0 }}>
          <Image src={f.src} alt={f.alt} fill sizes="100vw" className="object-cover" />
        </div>
      ))}

      <button
        type="button"
        onClick={toggle}
        aria-label={playing ? "Pause slideshow" : "Play slideshow"}
        className="absolute left-1/2 top-1/2 grid size-16 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/80 text-black transition-opacity duration-100 hover:opacity-50"
      >
        {playing ? (
          <svg viewBox="0 0 24 24" className="size-6 fill-current" aria-hidden>
            <rect x="6" y="5" width="4" height="14" />
            <rect x="14" y="5" width="4" height="14" />
          </svg>
        ) : (
          <svg viewBox="0 0 24 24" className="ml-1 size-6 fill-current" aria-hidden>
            <path d="M7 5v14l12-7z" />
          </svg>
        )}
      </button>

      <a
        href={site.social.facebookReels}
        target="_blank"
        rel="noreferrer"
        className="label absolute bottom-6 left-6 bg-cream/90 px-4 py-3 text-[12px] transition-opacity duration-100 hover:opacity-50"
      >
        Watch our reels
      </a>
    </section>
  );
}
