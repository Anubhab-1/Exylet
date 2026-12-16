"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, Info } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { constructionData } from "@/lib/data/construction";
import { cn } from "@/lib/utils/cn";

interface ContactValues {
  fullName: string;
  email: string;
  projectType: string;
  budget: string;
  location: string;
  description: string;
}

type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const INITIAL_VALUES: ContactValues = {
  fullName: "",
  email: "",
  projectType: "",
  budget: "",
  location: "",
  description: "",
};

function validateForm(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }
  if (!values.projectType) {
    errors.projectType = "Please select a project type.";
  }
  if (!values.budget) {
    errors.budget = "Please select an approximate budget.";
  }
  if (!values.location.trim()) {
    errors.location = "Please enter the project location.";
  }
  if (values.description.trim().length < 15) {
    errors.description = "Please add a brief project description (15+ chars).";
  }
  return errors;
}

/**
 * Architectural Start a Project inquiry section with client-side validation.
 */
export function ConstructionContact() {
  const { contact } = constructionData;
  const [values, setValues] = useState<ContactValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [submitted, setSubmitted] = useState(false);

  function updateField(field: keyof ContactValues, value: string) {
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
    const validationErrors = validateForm(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setSubmitted(true);
  }

  const inputClass =
    "mt-2 w-full border border-[#F5F4EF]/20 bg-white/[0.04] px-3.5 py-2.5 text-sm text-[#F5F4EF] placeholder:text-[#F5F4EF]/40 focus:border-[#A47C59] focus:outline-none";

  return (
    <section
      id="ff-contact"
      aria-labelledby="ff-contact-heading"
      className="bg-[#252824] py-20 text-[#F5F4EF] sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47C59]">
              {contact.eyebrow}
            </p>
          </FadeIn>
          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="ff-contact-heading"
              className="mt-3 font-[family-name:var(--font-arch)] text-4xl font-bold leading-[1.06] tracking-tight text-[#F5F4EF] sm:text-5xl"
            >
              {contact.headline}
            </h2>
          </FadeIn>
          <FadeIn inView delay={0.18} yOffset={12}>
            <p className="mt-5 text-base leading-relaxed text-[#F5F4EF]/75">
              {contact.description}
            </p>
          </FadeIn>
        </div>

        <div className="lg:col-span-7">
          <FadeIn inView delay={0.14} yOffset={14}>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#F5F4EF]/15 bg-white/[0.02] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="ff-name"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F5F4EF]/80"
                  >
                    Full name
                  </label>
                  <input
                    id="ff-name"
                    type="text"
                    required
                    value={values.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    aria-invalid={Boolean(errors.fullName)}
                    placeholder="Your name"
                    className={cn(
                      inputClass,
                      errors.fullName && "border-[#A47C59]"
                    )}
                  />
                  {errors.fullName ? (
                    <p className="mt-1 text-xs text-[#A47C59]">
                      {errors.fullName}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="ff-email"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F5F4EF]/80"
                  >
                    Email
                  </label>
                  <input
                    id="ff-email"
                    type="email"
                    required
                    value={values.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    placeholder="you@example.com"
                    className={cn(
                      inputClass,
                      errors.email && "border-[#A47C59]"
                    )}
                  />
                  {errors.email ? (
                    <p className="mt-1 text-xs text-[#A47C59]">
                      {errors.email}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="ff-type"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F5F4EF]/80"
                  >
                    Project type
                  </label>
                  <select
                    id="ff-type"
                    required
                    value={values.projectType}
                    onChange={(e) => updateField("projectType", e.target.value)}
                    aria-invalid={Boolean(errors.projectType)}
                    className={cn(
                      inputClass,
                      "bg-[#252824]",
                      errors.projectType && "border-[#A47C59]"
                    )}
                  >
                    <option value="">Select type</option>
                    {contact.projectTypes.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                  {errors.projectType ? (
                    <p className="mt-1 text-xs text-[#A47C59]">
                      {errors.projectType}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="ff-budget"
                    className="block text-xs font-semibold uppercase tracking-wider text-[#F5F4EF]/80"
                  >
                    Approximate budget
                  </label>
                  <select
                    id="ff-budget"
                    required
                    value={values.budget}
                    onChange={(e) => updateField("budget", e.target.value)}
                    aria-invalid={Boolean(errors.budget)}
                    className={cn(
                      inputClass,
                      "bg-[#252824]",
                      errors.budget && "border-[#A47C59]"
                    )}
                  >
                    <option value="">Select budget</option>
                    {contact.budgets.map((budget) => (
                      <option key={budget} value={budget}>
                        {budget}
                      </option>
                    ))}
                  </select>
                  {errors.budget ? (
                    <p className="mt-1 text-xs text-[#A47C59]">
                      {errors.budget}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="ff-location"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#F5F4EF]/80"
                >
                  Project location
                </label>
                <input
                  id="ff-location"
                  type="text"
                  required
                  value={values.location}
                  onChange={(e) => updateField("location", e.target.value)}
                  aria-invalid={Boolean(errors.location)}
                  placeholder="City or neighbourhood"
                  className={cn(
                    inputClass,
                    errors.location && "border-[#A47C59]"
                  )}
                />
                {errors.location ? (
                  <p className="mt-1 text-xs text-[#A47C59]">
                    {errors.location}
                  </p>
                ) : null}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="ff-description"
                  className="block text-xs font-semibold uppercase tracking-wider text-[#F5F4EF]/80"
                >
                  Project description
                </label>
                <textarea
                  id="ff-description"
                  rows={4}
                  required
                  value={values.description}
                  onChange={(e) => updateField("description", e.target.value)}
                  aria-invalid={Boolean(errors.description)}
                  placeholder="Share site context, timeline, or spatial goals..."
                  className={cn(
                    inputClass,
                    "resize-y",
                    errors.description && "border-[#A47C59]"
                  )}
                />
                {errors.description ? (
                  <p className="mt-1 text-xs text-[#A47C59]">
                    {errors.description}
                  </p>
                ) : null}
              </div>

              {submitted ? (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 border border-[#A47C59]/50 bg-[#A47C59]/15 p-4 text-sm text-[#F5F4EF]"
                >
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#A47C59]"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-[#F5F4EF]">
                      {contact.demoTitle}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#F5F4EF]/80">
                      {contact.demoMessage}
                    </p>
                  </div>
                </div>
              ) : null}

              <div className="mt-6">
                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 bg-[#A47C59] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FFFFFF] transition-colors hover:bg-[#8e6a4a] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F4EF] sm:w-auto"
                >
                  <span>Submit Inquiry (Demo)</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </form>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
