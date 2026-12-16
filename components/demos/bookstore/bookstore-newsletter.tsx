"use client";

import { useState, type FormEvent } from "react";
import { Info } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { bookstoreData } from "@/lib/data/bookstore";

/**
 * Demo newsletter signup with client-side email validation.
 */
export function BookstoreNewsletter() {
  const { newsletter } = bookstoreData;
  const [email, setEmail] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim()) {
      setError("Please enter your email address.");
      setSubmitted(false);
      return;
    }
    if (!pattern.test(email.trim())) {
      setError("Please enter a valid email address.");
      setSubmitted(false);
      return;
    }

    setError(null);
    setSubmitted(true);
  }

  return (
    <section
      id="bookshop-newsletter"
      aria-labelledby="bookshop-newsletter-heading"
      className="border-t border-[#292720]/10 bg-[#DDE2D2] py-16 sm:py-20"
    >
      <div className="mx-auto w-full max-w-4xl px-4 text-center sm:px-6">
        <FadeIn inView delay={0.05} yOffset={10}>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#263B32]">
            {newsletter.eyebrow}
          </p>
          <h2
            id="bookshop-newsletter-heading"
            className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold tracking-tight text-[#292720] sm:text-4xl"
          >
            {newsletter.headline}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#292720]/75 sm:text-base">
            {newsletter.description}
          </p>
        </FadeIn>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="mx-auto mt-8 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <label htmlFor="bookstore-newsletter-email" className="sr-only">
            Email address
          </label>
          <input
            id="bookstore-newsletter-email"
            type="email"
            required
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (error) setError(null);
              if (submitted) setSubmitted(false);
            }}
            aria-invalid={Boolean(error)}
            placeholder="reader@example.com"
            className="flex-1 rounded-full border border-[#292720]/20 bg-[#FFFCF5] px-5 py-3 text-sm text-[#292720] placeholder:text-[#292720]/45 focus:border-[#263B32] focus:outline-none"
          />
          <button
            type="submit"
            className="rounded-full bg-[#263B32] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#F5F0E6] transition-colors hover:bg-[#C66A43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A43]"
          >
            Subscribe
          </button>
        </form>

        {error ? (
          <p className="mt-3 text-xs font-medium text-[#C66A43]">{error}</p>
        ) : null}

        {submitted ? (
          <div
            role="status"
            className="mx-auto mt-5 flex max-w-md items-start gap-2.5 rounded-xl border border-[#263B32]/25 bg-[#FFFCF5] p-4 text-left text-xs text-[#292720]"
          >
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-[#263B32]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-[#263B32]">
                {newsletter.successTitle}
              </p>
              <p className="mt-1 leading-relaxed text-[#292720]/75">
                {newsletter.successMessage}
              </p>
            </div>
          </div>
        ) : null}
      </div>
    </section>
  );
}
