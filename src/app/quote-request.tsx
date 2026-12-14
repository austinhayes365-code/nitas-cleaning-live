"use client";

import { useRef, useState, type FormEvent } from "react";
import { cleaningServices, commercialProperties, roomCounts } from "./quote-options";

const fieldClass = "mt-2 block w-full rounded-none border border-zinc-400 bg-white px-3 py-3 text-base focus:border-red-600 focus:outline-2 focus:outline-red-600";
const labelClass = "block text-sm font-bold";

function QuoteSelect({ name, label, options }: { name: string; label: string; options: string[] }) {
  return (
    <label className={labelClass}>
      {label}
      <select name={name} defaultValue="" required className={fieldClass}>
        <option value="" disabled>Select an option</option>
        {options.map((option) => <option key={option}>{option}</option>)}
      </select>
    </label>
  );
}

export default function QuoteRequest() {
  const [property, setProperty] = useState("");
  const [pending, setPending] = useState(false);
  const [feedback, setFeedback] = useState<{ success: boolean; message: string }>();
  const submitting = useRef(false);

  async function submitQuote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (submitting.current) return;

    const form = event.currentTarget;
    const body = JSON.stringify(Object.fromEntries(new FormData(form)));
    submitting.current = true;
    setPending(true);
    setFeedback(undefined);

    try {
      const response = await fetch("/api/cleaning-request", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body,
        signal: AbortSignal.timeout(20_000),
      });
      const result = await response.json();
      if (!response.ok) {
        setFeedback({ success: false, message: result.message });
        return;
      }

      form.reset();
      setProperty("");
      setFeedback({ success: true, message: "Your quote request was received. Nita’s Cleaning Services will contact you to discuss your cleaning needs." });
    } catch {
      setFeedback({ success: false, message: "We couldn’t confirm your request. Please try again or call 843-653-5138." });
    } finally {
      submitting.current = false;
      setPending(false);
    }
  }

  return (
    <section id="request" aria-labelledby="quote-heading" className="bg-zinc-100 text-black">
      <div className="mx-auto max-w-[1500px] px-6 py-20 sm:px-10 lg:px-16 lg:py-24">
        <div className="grid gap-8 border-b border-zinc-300 pb-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-end">
          <h2 id="quote-heading" className="text-5xl font-black uppercase leading-[0.9] tracking-tight sm:text-6xl lg:text-7xl">
            Request a<br />Free Quote<span className="text-red-600">.</span>
          </h2>
          <p className="max-w-2xl text-lg leading-8 text-zinc-600 lg:justify-self-end">
            Tell us about your space and the cleaning you need. Nita’s Cleaning Services will contact you to provide a quote and help you schedule your cleaning.
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-[0.72fr_1.28fr] lg:gap-12">
          <aside className="bg-black p-8 text-white sm:p-10">
            <h3 className="text-3xl font-black uppercase">Prefer to call?</h3>
            <a href="tel:8436535138" className="mt-4 inline-block text-2xl font-black text-red-500 hover:text-white">
              843-653-5138
            </a>
          </aside>

          <form onSubmit={submitQuote} className="min-w-0 border border-zinc-300 bg-white p-5 sm:p-10">
            <fieldset disabled={pending} className="grid min-w-0 gap-5 sm:grid-cols-2">
              <label className={labelClass}>
                Property type
                <select name="property" value={property} required className={fieldClass} onChange={(event) => setProperty(event.target.value)}>
                  <option value="" disabled>Select an option</option>
                  <option value="Residential">Residential</option>
                  <option value="Commercial">Commercial</option>
                </select>
              </label>
              <QuoteSelect name="cleaning" label="Cleaning type" options={cleaningServices} />

              {property === "Residential" && (
                <>
                  <QuoteSelect name="bedrooms" label="Bedrooms" options={roomCounts} />
                  <QuoteSelect name="bathrooms" label="Bathrooms" options={roomCounts} />
                </>
              )}
              {property === "Commercial" && (
                <>
                  <QuoteSelect name="commercialType" label="Commercial property type" options={commercialProperties} />
                  <label className={labelClass}>
                    Approximate square footage
                    <input name="squareFeet" type="number" min="1" max="999999999" step="1" required className={fieldClass} />
                  </label>
                  <QuoteSelect name="restrooms" label="Restrooms" options={roomCounts} />
                </>
              )}
              <label className={labelClass + " sm:col-span-2"}>
                Full name
                <input name="fullName" autoComplete="name" maxLength={100} required className={fieldClass} />
              </label>
              <label className={labelClass}>
                Phone number
                <input name="phone" type="tel" autoComplete="tel" maxLength={35} required className={fieldClass} />
              </label>
              <label className={labelClass}>
                Email address (optional)
                <input name="email" type="email" autoComplete="email" maxLength={254} className={fieldClass} />
              </label>
              <label className={labelClass + " sm:col-span-2"}>
                Service address
                <input name="address" autoComplete="street-address" maxLength={250} required className={fieldClass} />
              </label>
              <label className={labelClass + " sm:col-span-2"}>
                Additional information
                <textarea name="notes" rows={4} maxLength={2000} placeholder="Special requests, property conditions or preferred cleaning dates" className={fieldClass} />
              </label>
              <div hidden>
                <label>Company website <input name="website" tabIndex={-1} autoComplete="off" /></label>
              </div>
            </fieldset>

            <button type="submit" disabled={pending} className="mt-6 w-full bg-red-700 px-6 py-4 font-black tracking-wide text-white hover:bg-red-800 disabled:cursor-wait disabled:opacity-60">
              {pending ? "SENDING…" : "GET A FREE QUOTE"}
            </button>
            <p className="mt-3 text-center text-sm text-zinc-600">No payment required. No obligation.</p>
            <p role="status" className="text-sm font-semibold text-green-800">
              {feedback?.success && <span className="mt-4 block">{feedback.message}</span>}
            </p>
            <p role="alert" className="text-sm font-semibold text-red-800">
              {feedback && !feedback.success && <span className="mt-4 block">{feedback.message}</span>}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
