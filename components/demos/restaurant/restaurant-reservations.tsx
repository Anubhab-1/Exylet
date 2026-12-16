"use client";

import { useState, type FormEvent } from "react";
import { Info } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { restaurantData } from "@/lib/data/restaurant";
import { cn } from "@/lib/utils/cn";

interface ReservationValues {
  name: string;
  email: string;
  date: string;
  time: string;
  guests: string;
  requests: string;
}

type ReservationErrors = Partial<Record<keyof ReservationValues, string>>;

const INITIAL_VALUES: ReservationValues = {
  name: "",
  email: "",
  date: "",
  time: "",
  guests: "",
  requests: "",
};

function validateReservation(values: ReservationValues): ReservationErrors {
  const errors: ReservationErrors = {};

  if (!values.name.trim()) {
    errors.name = "Please enter your name.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.date) {
    errors.date = "Please choose a date.";
  }

  if (!values.time) {
    errors.time = "Please select a preferred time.";
  }

  if (!values.guests) {
    errors.guests = "Please select number of guests.";
  }

  return errors;
}

/**
 * Validated demonstration reservation form (no live booking backend).
 */
export function RestaurantReservations() {
  const { reservations } = restaurantData;
  const [values, setValues] = useState<ReservationValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ReservationErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function updateField(field: keyof ReservationValues, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (submitted) {
      setSubmitted(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateReservation(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  }

  const inputClass =
    "mt-2 w-full rounded-sm border border-[#2A211B]/20 bg-white px-3.5 py-2.5 text-sm text-[#2A211B] placeholder:text-[#2A211B]/40 focus:border-[#C15B3E] focus:outline-none";

  return (
    <section
      id="osteria-reservations"
      aria-labelledby="osteria-reservations-heading"
      className="bg-[#F7F3EB] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#7A3238]">
              {reservations.eyebrow}
            </p>
          </FadeIn>

          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="osteria-reservations-heading"
              className="mt-3 font-[family-name:var(--font-cormorant)] text-4xl font-semibold leading-[1.08] tracking-tight text-[#2A211B] sm:text-5xl"
            >
              {reservations.headline}
            </h2>
          </FadeIn>

          <FadeIn inView delay={0.18} yOffset={12}>
            <p className="mt-5 text-base leading-relaxed text-[#2A211B]/75">
              {reservations.subtitle}
            </p>
          </FadeIn>
        </div>

        <div className="lg:col-span-7">
          <FadeIn inView delay={0.14} yOffset={14}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#2A211B]/15 bg-[#EFE8DA]/60 p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="res-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#2A211B]/80"
                  >
                    Name
                  </label>
                  <input
                    id="res-name"
                    name="name"
                    type="text"
                    required
                    value={values.name}
                    onChange={(e) => updateField("name", e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    placeholder="Your name"
                    className={cn(
                      inputClass,
                      errors.name && "border-[#7A3238]"
                    )}
                  />
                  {errors.name ? (
                    <p className="mt-1 text-xs text-[#7A3238]">{errors.name}</p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="res-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#2A211B]/80"
                  >
                    Email
                  </label>
                  <input
                    id="res-email"
                    name="email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@example.com"
                    className={cn(
                      inputClass,
                      errors.email && "border-[#7A3238]"
                    )}
                  />
                  {errors.email ? (
                    <p className="mt-1 text-xs text-[#7A3238]">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="res-date"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#2A211B]/80"
                  >
                    Date
                  </label>
                  <input
                    id="res-date"
                    name="date"
                    type="date"
                    required
                    value={values.date}
                    onChange={(e) => updateField("date", e.target.value)}
                    aria-invalid={Boolean(errors.date)}
                    className={cn(
                      inputClass,
                      errors.date && "border-[#7A3238]"
                    )}
                  />
                  {errors.date ? (
                    <p className="mt-1 text-xs text-[#7A3238]">{errors.date}</p>
                  ) : null}
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label
                      htmlFor="res-time"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#2A211B]/80"
                    >
                      Time
                    </label>
                    <select
                      id="res-time"
                      name="time"
                      required
                      value={values.time}
                      onChange={(e) => updateField("time", e.target.value)}
                      aria-invalid={Boolean(errors.time)}
                      className={cn(
                        inputClass,
                        errors.time && "border-[#7A3238]"
                      )}
                    >
                      <option value="">Select</option>
                      {reservations.timeSlots.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.time ? (
                      <p className="mt-1 text-xs text-[#7A3238]">
                        {errors.time}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="res-guests"
                      className="block text-xs font-semibold uppercase tracking-wider text-[#2A211B]/80"
                    >
                      Guests
                    </label>
                    <select
                      id="res-guests"
                      name="guests"
                      required
                      value={values.guests}
                      onChange={(e) => updateField("guests", e.target.value)}
                      aria-invalid={Boolean(errors.guests)}
                      className={cn(
                        inputClass,
                        errors.guests && "border-[#7A3238]"
                      )}
                    >
                      <option value="">Select</option>
                      {reservations.guestCounts.map((count) => (
                        <option key={count} value={count}>
                          {count}
                        </option>
                      ))}
                    </select>
                    {errors.guests ? (
                      <p className="mt-1 text-xs text-[#7A3238]">
                        {errors.guests}
                      </p>
                    ) : null}
                  </div>
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="res-requests"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#2A211B]/80"
                >
                  Special requests (optional)
                </label>
                <textarea
                  id="res-requests"
                  name="requests"
                  rows={3}
                  value={values.requests}
                  onChange={(e) => updateField("requests", e.target.value)}
                  placeholder="Dietary preferences, seating notes, or celebration details..."
                  className={cn(inputClass, "resize-y")}
                />
              </div>

              {submitted ? (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 border border-[#2B3A2C]/30 bg-[#2B3A2C]/10 p-4 text-sm text-[#2A211B]"
                >
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#2B3A2C]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#2B3A2C]">
                      {reservations.demoConfirmationTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#2A211B]/80">
                      {reservations.demoConfirmationBody}
                    </p>
                  </div>
                </div>
              ) : null}

              <div className="mt-6">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center rounded-sm bg-[#C15B3E] px-7 py-3.5 text-xs font-semibold uppercase tracking-widest text-[#F7F3EB] transition-colors hover:bg-[#a94d32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2B3A2C] sm:w-auto"
                >
                  Request Table (Demo)
                </button>
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
