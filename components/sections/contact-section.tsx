"use client";

import { useState, type FormEvent } from "react";
import { ArrowUpRight, CheckCircle2, Info } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { contactData } from "@/lib/data/contact";
import {
  submitProjectInquiry,
  type InquiryResult,
  type ProjectInquiryPayload,
} from "@/lib/utils/inquiry";
import { cn } from "@/lib/utils/cn";

type FormErrors = Partial<Record<keyof ProjectInquiryPayload, string>>;

const INITIAL_VALUES: ProjectInquiryPayload = {
  fullName: "",
  email: "",
  businessName: "",
  category: "",
  description: "",
};

function validateInquiry(values: ProjectInquiryPayload): FormErrors {
  const errors: FormErrors = {};

  if (!values.fullName.trim()) {
    errors.fullName = "Please enter your full name.";
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!values.email.trim()) {
    errors.email = "Please enter your email address.";
  } else if (!emailPattern.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.businessName.trim()) {
    errors.businessName = "Please enter your business or project name.";
  }

  if (!values.category) {
    errors.category = "Please select a website category.";
  }

  if (values.description.trim().length < 15) {
    errors.description =
      "Please share a short summary (at least 15 characters).";
  }

  return errors;
}

/**
 * Charcoal (#292723) Contact / Start a Project section with validated inquiry form.
 */
export function ContactSection() {
  const [values, setValues] = useState<ProjectInquiryPayload>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<InquiryResult | null>(null);

  function updateField(field: keyof ProjectInquiryPayload, value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (result) {
      setResult(null);
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateInquiry(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setIsSubmitting(true);
    const submissionResult = await submitProjectInquiry(values);
    setIsSubmitting(false);
    setResult(submissionResult);

    if (submissionResult.status === "sent") {
      setValues(INITIAL_VALUES);
    }
  }

  const inputBaseClass =
    "mt-2 w-full rounded-xl border border-ivory/15 bg-white/[0.04] px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 transition-colors focus:border-exylet-orange focus:bg-white/[0.06] focus:outline-none";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="bg-charcoal py-20 text-ivory sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Editorial Intro */}
          <div className="lg:col-span-5">
            <FadeIn inView delay={0.05} yOffset={10}>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-exylet-orange">
                {contactData.eyebrow}
              </p>
            </FadeIn>

            <FadeIn inView delay={0.12} yOffset={14}>
              <h2
                id="contact-heading"
                className="mt-4 font-heading text-3xl font-semibold leading-[1.12] tracking-tight text-ivory sm:text-4xl lg:text-[2.85rem]"
              >
                {contactData.heading}
              </h2>
            </FadeIn>

            <FadeIn inView delay={0.18} yOffset={12}>
              <p className="mt-6 text-base leading-relaxed text-ivory/75 sm:text-lg">
                {contactData.supportingText}
              </p>
            </FadeIn>

            <FadeIn inView delay={0.24} yOffset={10}>
              <div className="mt-10 border-t border-ivory/12 pt-6 text-sm text-ivory/60">
                <p className="font-medium text-ivory/85">
                  Direct email integration
                </p>
                <p className="mt-1 leading-relaxed">
                  This inquiry form validates inputs client-side and routes
                  through a configurable submission handler ready for API or
                  email service connection.
                </p>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7">
            <FadeIn inView delay={0.14} yOffset={14}>
              <form
                onSubmit={handleSubmit}
                noValidate
                className="rounded-2xl border border-ivory/12 bg-white/[0.03] p-6 sm:p-8 lg:p-10"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block text-xs font-semibold uppercase tracking-wider text-ivory/80"
                    >
                      Full name
                    </label>
                    <input
                      id="contact-full-name"
                      name="fullName"
                      type="text"
                      autoComplete="name"
                      required
                      value={values.fullName}
                      onChange={(e) => updateField("fullName", e.target.value)}
                      aria-invalid={Boolean(errors.fullName)}
                      placeholder="Your name"
                      className={cn(
                        inputBaseClass,
                        errors.fullName && "border-brick-red"
                      )}
                    />
                    {errors.fullName ? (
                      <p className="mt-1.5 text-xs text-exylet-orange">
                        {errors.fullName}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-semibold uppercase tracking-wider text-ivory/80"
                    >
                      Email address
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={values.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="you@company.com"
                      className={cn(
                        inputBaseClass,
                        errors.email && "border-brick-red"
                      )}
                    />
                    {errors.email ? (
                      <p className="mt-1.5 text-xs text-exylet-orange">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-business"
                      className="block text-xs font-semibold uppercase tracking-wider text-ivory/80"
                    >
                      Business name
                    </label>
                    <input
                      id="contact-business"
                      name="businessName"
                      type="text"
                      autoComplete="organization"
                      required
                      value={values.businessName}
                      onChange={(e) =>
                        updateField("businessName", e.target.value)
                      }
                      aria-invalid={Boolean(errors.businessName)}
                      placeholder="Your business or brand"
                      className={cn(
                        inputBaseClass,
                        errors.businessName && "border-brick-red"
                      )}
                    />
                    {errors.businessName ? (
                      <p className="mt-1.5 text-xs text-exylet-orange">
                        {errors.businessName}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-category"
                      className="block text-xs font-semibold uppercase tracking-wider text-ivory/80"
                    >
                      Website category
                    </label>
                    <select
                      id="contact-category"
                      name="category"
                      required
                      value={values.category}
                      onChange={(e) => updateField("category", e.target.value)}
                      aria-invalid={Boolean(errors.category)}
                      className={cn(
                        inputBaseClass,
                        "bg-charcoal text-ivory",
                        errors.category && "border-brick-red"
                      )}
                    >
                      <option value="" className="bg-charcoal text-ivory/60">
                        Select a category
                      </option>
                      {contactData.categories.map((cat) => (
                        <option
                          key={cat.value}
                          value={cat.value}
                          className="bg-charcoal text-ivory"
                        >
                          {cat.label}
                        </option>
                      ))}
                    </select>
                    {errors.category ? (
                      <p className="mt-1.5 text-xs text-exylet-orange">
                        {errors.category}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="contact-description"
                    className="block text-xs font-semibold uppercase tracking-wider text-ivory/80"
                  >
                    Project description
                  </label>
                  <textarea
                    id="contact-description"
                    name="description"
                    rows={4}
                    required
                    value={values.description}
                    onChange={(e) => updateField("description", e.target.value)}
                    aria-invalid={Boolean(errors.description)}
                    placeholder="Share your goals, timeline, or anything else helpful..."
                    className={cn(
                      inputBaseClass,
                      "resize-y",
                      errors.description && "border-brick-red"
                    )}
                  />
                  {errors.description ? (
                    <p className="mt-1.5 text-xs text-exylet-orange">
                      {errors.description}
                    </p>
                  ) : null}
                </div>

                {result?.status === "preview" ? (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-3 rounded-xl border border-exylet-orange/40 bg-exylet-orange/10 p-4 text-sm text-ivory"
                  >
                    <Info
                      className="mt-0.5 h-4 w-4 shrink-0 text-exylet-orange"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-exylet-orange">
                        {contactData.submissionNotice.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ivory/80">
                        {contactData.submissionNotice.message}
                      </p>
                    </div>
                  </div>
                ) : null}

                {result?.status === "sent" ? (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-3 rounded-xl border border-exylet-orange/40 bg-exylet-orange/15 p-4 text-sm text-ivory"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-exylet-orange"
                      aria-hidden="true"
                    />
                    <p>Thank you. Your inquiry has been received.</p>
                  </div>
                ) : null}

                {result?.status === "error" ? (
                  <div
                    role="alert"
                    className="mt-5 rounded-xl border border-brick-red/60 bg-brick-red/15 p-4 text-sm text-ivory"
                  >
                    {result.message}
                  </div>
                ) : null}

                <div className="mt-6">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-exylet-orange px-7 py-3.5 text-sm font-semibold text-charcoal transition-all duration-200 hover:bg-exylet-orange/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ivory focus-visible:ring-offset-2 focus-visible:ring-offset-charcoal disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    <span>
                      {isSubmitting ? "Sending..." : contactData.submitLabel}
                    </span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </form>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
