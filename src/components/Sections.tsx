import Image from "next/image";
import ScrollLink from "./ScrollLink";
import {
  careers,
  courses,
  features,
  images,
  learningPath,
  reasons,
  salonServices,
  site,
  telHref,
  formatPhone,
} from "@/config/site";

/* ---------- More than a beauty school ---------- */
function FeatureIcon({ name }: { name: string }) {
  const common = "size-5 fill-plum";
  switch (name) {
    case "badge":
      return (
        <svg viewBox="0 0 20 20" className={common}>
          <circle cx="10" cy="10" r="9" />
          <path d="M6 10.5 8.8 13 14 7.5" stroke="#f7f0e8" strokeWidth="1.6" fill="none" />
        </svg>
      );
    case "hands":
      return (
        <svg viewBox="0 0 20 20" className={common}>
          {Array.from({ length: 12 }).map((_, i) => (
            <rect key={i} x="9.3" y="1" width="1.4" height="5" rx="0.7" transform={`rotate(${i * 30} 10 10)`} />
          ))}
        </svg>
      );
    case "spark":
      return (
        <svg viewBox="0 0 20 20" className={common}>
          {Array.from({ length: 16 }).map((_, i) => (
            <circle key={i} cx="10" cy="2.2" r="1.3" transform={`rotate(${i * 22.5} 10 10)`} />
          ))}
          <circle cx="10" cy="10" r="5.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 20 20" className={common}>
          {Array.from({ length: 8 }).map((_, i) => (
            <ellipse key={i} cx="10" cy="5" rx="2" ry="4.5" transform={`rotate(${i * 45} 10 10)`} />
          ))}
        </svg>
      );
  }
}

export function WhyUs() {
  return (
    <section id="why" className="relative overflow-hidden px-[3vw] py-24 md:py-36">
      <div className="grid gap-16 md:grid-cols-[1fr_1.6fr] md:gap-10">
        <div className="relative">
          <div
            aria-hidden
            className="absolute -left-16 -top-24 size-[420px] rounded-full"
            style={{
              background: "radial-gradient(circle, rgba(244,230,120,0.75) 0%, rgba(247,240,232,0) 68%)",
            }}
          />
          <h2 data-fade className="relative font-serif text-[46px] leading-[1.1] md:text-[62px]">
            <span className="line-mask">
              <span>More than a</span>
            </span>
            <span className="line-mask">
              <span>
                <em>beauty school</em>
              </span>
            </span>
          </h2>
        </div>
        <div data-fade className="grid gap-x-14 gap-y-14 sm:grid-cols-2">
          {features.map((f) => (
            <div key={f.title}>
              <FeatureIcon name={f.icon} />
              <h3 className="label mt-5 text-[15px]">{f.title}</h3>
              <p className="mt-5 text-[15px] leading-[1.6] text-muted">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Our courses ---------- */
export function Courses() {
  return (
    <section id="courses" className="bg-sand px-[3vw] py-20 md:py-28">
      <div className="grid gap-14 lg:grid-cols-[1fr_1fr] lg:gap-20">
        <div>
          <h2 data-fade className="font-serif text-[44px] leading-[1.1] md:text-[52px]">
            <span className="line-mask">
              <span>Our courses</span>
            </span>
          </h2>
          <div className="mt-10 grid grid-cols-3 gap-3 md:gap-4">
            {[
              { src: images.courseNails, alt: "Navy marble nail art with gold foil", pos: "object-center" },
              { src: images.courseHair, alt: "Trainer curling hair with a styling wand", pos: "object-[center_40%]" },
              { src: images.courseManicure, alt: "Nail technician giving a manicure", pos: "object-[center_45%]" },
            ].map((img, i) => (
              <div key={img.src} className={`relative aspect-[3/4] overflow-hidden ${i === 1 ? "mt-6" : ""}`}>
                <div className="absolute inset-0">
                  <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 15vw, 30vw" className={`object-cover ${img.pos}`} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <ul data-fade className="self-center">
          {courses.map((c) => (
            <li key={c} className="relative">
              <span className="absolute inset-x-0 top-0 h-px origin-left bg-ink/30" />
              <ScrollLink
                href="#request-info"
                className="label group flex items-center justify-between py-[14px] text-[14px]"
              >
                <span>{c}</span>
                <span aria-hidden className="text-xl transition-transform duration-200 ease-in-out group-hover:translate-x-1">
                  →
                </span>
              </ScrollLink>
            </li>
          ))}
          <li className="relative">
            <span className="absolute inset-x-0 top-0 h-px origin-left bg-ink/30" />
            <span className="absolute inset-x-0 bottom-0 h-px origin-left bg-ink/30" />
            <ScrollLink
              href="#request-info"
              className="label group flex items-center justify-between py-[14px] text-[14px]"
            >
              <span>Self makeup course</span>
              <span aria-hidden className="text-xl">→</span>
            </ScrollLink>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ---------- Invest in your career (infographics) ---------- */
export function Career() {
  return (
    <section id="career" className="px-[3vw] py-24 md:py-32">
      <h2 data-fade className="text-center font-serif text-[42px] leading-[1.1] md:text-[56px]">
        <span className="line-mask">
          <span>Invest in your career</span>
        </span>
      </h2>

      <div className="mt-20 grid gap-16 md:grid-cols-3 md:gap-10">
        {/* Learning path */}
        <div data-fade>
          <h3 className="label text-center text-[16px] font-semibold">From class to career</h3>
          <ol className="relative mx-auto mt-10 max-w-[260px]">
            <span className="absolute left-[11px] top-2 bottom-2 w-px origin-top bg-ink" />
            {learningPath.map((step, i) => (
              <li key={step} className="relative flex items-center gap-5 py-3">
                <span
                  className={`relative z-10 grid size-[23px] shrink-0 place-items-center rounded-full border border-ink text-[11px] ${
                    i === learningPath.length - 1 ? "border-plum bg-plum text-white" : "bg-paper"
                  }`}
                >
                  {i + 1}
                </span>
                <span className="text-[15px]">{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Career paths */}
        <div data-fade>
          <h3 className="label text-center text-[16px] font-semibold">Where it can take you</h3>
          <ul className="mx-auto mt-10 max-w-[300px] space-y-3">
            {careers.map((c, i) => (
              <li key={c} className="relative">
                <span className={`label relative z-10 flex items-center justify-between px-3 py-2 text-[12px] ${i === careers.length - 1 ? "text-white" : ""}`}>
                  {c}
                </span>
                <span
                  className={`absolute inset-y-0 left-0 origin-left border ${i === careers.length - 1 ? "border-plum bg-plum" : "border-ink bg-transparent"}`}
                  style={{ width: `${100 - i * 7}%` }}
                />
              </li>
            ))}
          </ul>
          <p className="mx-auto mt-6 max-w-[300px] text-[12px] text-muted">
            Every course ends with a New ITC certificate and job guarantee support.
          </p>
        </div>

        {/* Why choose: circle diagram */}
        <div data-fade>
          <h3 className="label text-center text-[16px] font-semibold">Why choose New ITC</h3>
          <div className="relative mx-auto mt-8 aspect-square w-full max-w-[300px]">
            <div className="absolute inset-[18%] rounded-full border border-ink">
              {reasons.map((_, i) => {
                const a = (i / reasons.length) * Math.PI * 2 - Math.PI / 2;
                return (
                  <span
                    key={i}
                    className="absolute size-3 -translate-x-1/2 -translate-y-1/2 rounded-full bg-plum"
                    style={{ left: `${50 + 50 * Math.cos(a)}%`, top: `${50 + 50 * Math.sin(a)}%` }}
                  />
                );
              })}
            </div>
            <div className="absolute inset-[36%] grid place-items-center overflow-hidden rounded-full bg-white">
              <Image src={images.logo} alt="" fill sizes="110px" className="object-contain" />
            </div>
            {reasons.map((r, i) => {
              const a = (i / reasons.length) * Math.PI * 2 - Math.PI / 2;
              return (
                <span
                  key={r}
                  className="absolute w-24 -translate-x-1/2 -translate-y-1/2 text-center text-[13px] leading-tight"
                  style={{ left: `${50 + 47 * Math.cos(a)}%`, top: `${50 + 47 * Math.sin(a)}%` }}
                >
                  {r}
                </span>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Salon services ---------- */
export function Services() {
  return (
    <section id="services" className="px-[3vw] py-24 md:py-32">
      <div className="grid items-center gap-14 md:grid-cols-[1fr_1fr]">
        <div className="relative aspect-[2/3] overflow-hidden md:max-w-[480px]">
          <div className="absolute inset-0">
            <Image
              src={images.salonServices}
              alt="Salon services: facials, hair styling, manicures and nail care"
              fill
              sizes="(min-width: 768px) 40vw, 94vw"
              className="object-cover"
            />
          </div>
        </div>
        <div>
          <p data-fade className="label text-[13px] text-orchid">
            Salon + training centre
          </p>
          <h2 data-fade className="mt-4 font-serif text-[42px] leading-[1.1] md:text-[56px]">
            <span className="line-mask">
              <span>Book a service</span>
            </span>
            <span className="line-mask">
              <span>
                in our <em>working salon</em>
              </span>
            </span>
          </h2>
          <p data-fade className="mt-6 max-w-md text-[15px] leading-relaxed text-muted">
            New ITC is a training centre and a working salon. Students learn in a real salon setting, and you
            can book these services with our team:
          </p>
          <ul data-fade className="mt-8 max-w-md">
            {salonServices.map((s) => (
              <li key={s} className="relative py-3 font-serif text-[22px] italic">
                <span className="absolute inset-x-0 bottom-0 h-px origin-left bg-ink/30" />
                {s}
              </li>
            ))}
          </ul>
          <a data-fade href={telHref(site.phones.salon)} className="btn btn-plum mt-10">
            Call {formatPhone(site.phones.salon)}
          </a>
        </div>
      </div>
    </section>
  );
}

/* ---------- Closing call to action ---------- */
export function Closing() {
  return (
    <section className="bg-sand px-[3vw] py-24 text-center md:py-28">
      <h2 data-fade className="font-serif text-[42px] leading-[1.1] md:text-[60px]">
        <span className="line-mask">
          <span>
            Your <em>beauty career</em> starts here.
          </span>
        </span>
      </h2>
      <p data-fade className="mx-auto mt-5 max-w-lg text-[15px]">
        Admission open. A free 1-day workshop is included with every admission. Seats are limited.
      </p>
      <ScrollLink href="#request-info" className="btn btn-plum mt-9">
        Request info
      </ScrollLink>
    </section>
  );
}
