"use client";

import { useState } from "react";
import { enquiryCourses, site } from "@/config/site";

const batches = ["Morning", "Day", "Evening", "Not sure yet"];

function Field({ label, required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="text-[14px] uppercase">
        {label}
        {required && <span className="text-orchid">*</span>}
      </span>
      {children}
    </label>
  );
}

/**
 * Enquiries go straight to WhatsApp, which the brief names as the centre's main contact channel.
 * There is no backend to store submissions.
 */
export default function RequestInfo() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const lines = [
      `Hello ${site.name}, I would like more information.`,
      `Name: ${data.get("firstName")} ${data.get("lastName")}`,
      `Phone: ${data.get("phone")}`,
      data.get("email") ? `Email: ${data.get("email")}` : "",
      `Course: ${data.get("course")}`,
      `Preferred batch: ${data.get("batch")}`,
      data.get("message") ? `Message: ${data.get("message")}` : "",
    ].filter(Boolean);
    const url = `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(lines.join("\n"))}`;
    window.open(url, "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <section id="request-info" className="relative px-[3vw] pb-24 md:pb-32">
      <div className="mx-auto max-w-[920px] md:pl-[12%]">
        <h2 data-fade className="font-serif text-[34px] lowercase italic">
          request more info
        </h2>
        <form onSubmit={onSubmit} className="mt-8 grid gap-x-10 gap-y-8 md:grid-cols-3" data-fade>
          <Field label="First name" required>
            <input name="firstName" required className="field" placeholder="First Name" autoComplete="given-name" />
          </Field>
          <Field label="Last name" required>
            <input name="lastName" required className="field" placeholder="Last Name" autoComplete="family-name" />
          </Field>
          <Field label="Phone number" required>
            <input
              name="phone"
              required
              type="tel"
              className="field"
              placeholder="98XXXXXXXX"
              autoComplete="tel"
              pattern="[0-9+\s-]{7,15}"
            />
          </Field>
          <Field label="Email address">
            <input name="email" type="email" className="field" placeholder="Email Address" autoComplete="email" />
          </Field>
          <Field label="Course" required>
            <select name="course" required defaultValue="" className="field cursor-pointer">
              <option value="" disabled>
                Select Course
              </option>
              {enquiryCourses.map((c) => (
                <option key={c}>{c}</option>
              ))}
            </select>
          </Field>
          <Field label="Preferred batch">
            <select name="batch" defaultValue="Not sure yet" className="field cursor-pointer">
              {batches.map((b) => (
                <option key={b}>{b}</option>
              ))}
            </select>
          </Field>
          <div className="md:col-span-3">
            <Field label="Message">
              <input name="message" className="field" placeholder="Anything you'd like to ask?" />
            </Field>
          </div>
          <p className="text-[12px] leading-relaxed text-muted md:col-span-3">
            Sending opens WhatsApp with your details filled in, ready to send to our admissions team. You
            can also call us on{" "}
            <a className="underline" href={`tel:+977${site.phones.admissions}`}>
              {site.phones.admissions}
            </a>
            .
          </p>
          <div className="flex flex-col items-center gap-3 md:col-span-3">
            <button type="submit" className="btn btn-outline">
              Request more info
            </button>
            {sent && (
              <p role="status" className="text-sm text-orchid">
                WhatsApp opened in a new tab. Press send there to reach us.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
