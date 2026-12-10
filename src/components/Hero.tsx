import Image from "next/image";
import ScrollLink from "./ScrollLink";
import { images } from "@/config/site";

export default function Hero() {
  return (
    <section data-hero className="relative px-[3vw] pt-8 pb-16 md:pt-14 md:pb-28">
      <div className="grid items-center gap-10 md:grid-cols-[1fr_1fr] lg:grid-cols-[1.05fr_1fr]">
        <div className="relative z-10">
          <h1 className="font-serif text-[46px] leading-[1.08] md:text-[clamp(52px,5.6vw,84px)]">
            <span className="line-mask">
              <span>Where beauty</span>
            </span>
            <span className="line-mask">
              <span>
                <em>skills</em> become a
              </span>
            </span>
            <span className="line-mask">
              <span>
                beauty <em>career.</em>
              </span>
            </span>
          </h1>
          <p className="mt-7 max-w-md text-[16px] leading-relaxed text-black/75">
            Professional beauty training in Gongabu, Kathmandu: hair, makeup, nails, lashes and colour,
            taught hands-on by experienced trainers.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ScrollLink href="#courses" className="btn btn-slate">
              Find a course
            </ScrollLink>
          </div>
        </div>

        <div className="relative">
          <div className="relative aspect-[4/3] w-full overflow-hidden md:ml-auto md:max-w-[640px]">
            <div className="absolute inset-0">
              <Image
                src={images.certificates}
                alt="New ITC graduates holding their training certificates"
                fill
                preload
                sizes="(min-width: 768px) 48vw, 94vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Hand-drawn style line that weaves from the hero into the form, as in the reference */}
      <svg
        aria-hidden
        className="pointer-events-none absolute left-0 top-[52%] z-20 hidden h-[620px] w-full md:block"
        viewBox="0 0 1440 620"
        preserveAspectRatio="none"
        fill="none"
      >
        <path
          d="M1440 250 C 1330 360, 1150 330, 900 300 C 640 270, 420 220, 250 330 C 120 415, 140 560, 300 560 C 470 560, 440 370, 260 380 C 110 390, 30 520, -20 620"
          stroke="#000"
          strokeWidth="1.4"
          vectorEffect="non-scaling-stroke"
        />
      </svg>
    </section>
  );
}
