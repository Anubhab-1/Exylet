"use client";

import { Suspense, useEffect, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2, Mail, MessageCircle } from "lucide-react";
import { brandConfig } from "@/lib/config/brand";
import { contactData } from "@/lib/data/contact";
import { cn } from "@/lib/utils/cn";
import {
  submitProjectInquiry,
  type InquiryResult,
  type ProjectInquiryPayload,
} from "@/lib/utils/inquiry";
import {
  validateInquiryPayload,
  type InquiryField,
  type InquiryFieldErrors,
} from "@/lib/validation/inquiry";

type FormErrors = InquiryFieldErrors;

const INITIAL_VALUES: ProjectInquiryPayload = {
  fullName: "",
  email: "",
  businessName: "",
  category: "",
  description: "",
  website: "",
};

const VALID_CATEGORY_VALUES = new Set<string>(
  contactData.categories.map((item) => item.value)
);

function CategoryPrefillSync({
  onSelectCategory,
}: {
  readonly onSelectCategory: (category: string) => void;
}) {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category")?.trim() ?? "";

  useEffect(() => {
    if (categoryParam && VALID_CATEGORY_VALUES.has(categoryParam)) {
      onSelectCategory(categoryParam);
    }
  }, [categoryParam, onSelectCategory]);

  return null;
}

/**
 * Deep Charcoal (#292723) Contact / Start a Project section with live brief completion meter.
 */
export function ContactSection() {
  const [values, setValues] = useState<ProjectInquiryPayload>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [result, setResult] = useState<InquiryResult | null>(null);

  const completedCount = [
    values.fullName.trim().length > 0,
    values.email.trim().length > 0,
    values.businessName.trim().length > 0,
    values.category.length > 0,
    values.description.trim().length >= 15,
  ].filter(Boolean).length;
  const completionPct = Math.round((completedCount / 5) * 100);

  function updateField(field: InquiryField | "website", value: string) {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (field !== "website" && errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (result) {
      setResult(null);
    }
  }

  function handleBlur(field: InquiryField) {
    const fieldErrors = validateInquiryPayload(values);
    setErrors((prev) => ({ ...prev, [field]: fieldErrors[field] }));
  }

  function handleSelectPrefill(category: string) {
    setValues((prev) =>
      prev.category === category ? prev : { ...prev, category }
    );
    setErrors((prev) =>
      prev.category ? { ...prev, category: undefined } : prev
    );
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const validationErrors = validateInquiryPayload(values);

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
      setErrors({});
    } else if (submissionResult.fieldErrors) {
      setErrors(submissionResult.fieldErrors);
    }
  }

  const inputBaseClass =
    "mt-2 w-full rounded-lg border-[1.5px] border-ivory/20 bg-[#292723]/80 px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 transition-colors focus:border-exylet-orange focus:outline-none";

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="surface-dark relative overflow-hidden border-t-[1.5px] border-ivory/15 bg-kinetic-grid-dark py-20 text-ivory sm:py-24 lg:py-28"
    >
      {/* Subtle tactile surface grain */}
      <div aria-hidden="true" className="bg-kinetic-grain absolute inset-0" />

      {/* Subtle radial warm amber studio wash behind form column */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(circle at 75% 45%, rgba(233, 161, 95, 0.09), transparent 60%)",
        }}
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Editorial Intro & Configurable Contact Ledger */}
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center gap-2.5"
            >
              <span
                aria-hidden="true"
                className="exylet-shear inline-block h-3 w-2.5 bg-brick-red"
              />
              <p className="text-xs font-bold uppercase tracking-[0.22em] text-exylet-orange">
                {contactData.eyebrow}
              </p>
            </motion.div>

            <motion.h2
              id="contact-heading"
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              className="mt-4 font-heading text-3xl font-extrabold leading-[1.06] tracking-[-0.03em] text-ivory sm:text-5xl lg:text-[3rem]"
            >
              <span className="block overflow-hidden pb-1">
                <motion.span
                  variants={{
                    hidden: { y: "100%", opacity: 0 },
                    visible: {
                      y: 0,
                      opacity: 1,
                      transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  className="block"
                >
                  {contactData.heading}
                </motion.span>
              </span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-5 text-base leading-relaxed text-ivory/75 sm:text-lg"
            >
              {contactData.supportingText}
            </motion.p>

            {/* Env-Driven Contact Channels Ledger */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.5,
                delay: 0.18,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mt-10 divide-y divide-ivory/10 border-t-[1.5px] border-ivory/15"
            >
              {(
                [
                  brandConfig.contact.email
                    ? {
                        label: "EMAIL",
                        value: brandConfig.contact.email,
                        href: `mailto:${brandConfig.contact.email}`,
                        external: false,
                      }
                    : null,
                  brandConfig.contact.whatsapp &&
                  brandConfig.contact.whatsappHref
                    ? {
                        label: "WHATSAPP",
                        value: brandConfig.contact.whatsapp,
                        href: brandConfig.contact.whatsappHref,
                        external: true,
                      }
                    : null,
                  brandConfig.contact.location
                    ? {
                        label: "LOCATION",
                        value: brandConfig.contact.location,
                        href: null,
                        external: false,
                      }
                    : null,
                  {
                    label: "AVAILABILITY",
                    value: "Open for new projects",
                    href: null,
                    external: false,
                  },
                ] as const
              )
                .filter((item): item is NonNullable<typeof item> => item !== null)
                .map((item, idx) => (
                  <div key={item.label} className="py-4">
                    <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-exylet-orange">
                      0{idx + 1} {"//"} {item.label}
                    </p>
                    {item.href ? (
                      <a
                        href={item.href}
                        target={item.external ? "_blank" : undefined}
                        rel={item.external ? "noopener noreferrer" : undefined}
                        className="mt-1 inline-block text-sm font-medium text-ivory/90 transition-colors hover:text-exylet-orange focus-visible:text-exylet-orange"
                      >
                        {item.value}
                      </a>
                    ) : (
                      <p className="mt-1 text-sm font-medium text-ivory/90">
                        {item.value}
                      </p>
                    )}
                  </div>
                ))}

              <div className="py-4">
                <p className="font-mono text-[11px] font-bold uppercase tracking-[0.18em] text-exylet-orange">
                  HELPFUL TO SHARE
                </p>
                <ul className="mt-2.5 space-y-2 text-sm text-ivory/80">
                  <li className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="exylet-shear inline-block h-2 w-1.5 shrink-0 bg-brick-red"
                    />
                    <span>Goals &amp; target audience</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="exylet-shear inline-block h-2 w-1.5 shrink-0 bg-brick-red"
                    />
                    <span>Rough timeline or launch window</span>
                  </li>
                  <li className="flex items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      className="exylet-shear inline-block h-2 w-1.5 shrink-0 bg-brick-red"
                    />
                    <span>1–2 websites whose style you like</span>
                  </li>
                </ul>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Dark Architectural Brief Frame */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{
              duration: 0.55,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="lg:col-span-7"
          >
            <div className="overflow-hidden rounded-xl border-[1.5px] border-ivory/15 bg-[#1E1D1A] shadow-[0_24px_60px_rgba(0,0,0,0.4)]">
              {/* Coordinate Header Bar with Live Completion Meter */}
              <div className="relative border-b border-ivory/12 px-5 py-3 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory/75 sm:px-8">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="flex items-center gap-2">
                    <span
                      aria-hidden="true"
                      className="exylet-shear inline-block h-2.5 w-2 bg-brick-red"
                    />
                    <span>PROJECT BRIEF {"//"} START A CONVERSATION</span>
                  </span>
                  <span className="rounded-full border border-ivory/15 bg-ivory/5 px-2.5 py-0.5 text-[10px] text-exylet-orange">
                    BRIEF {completionPct}% COMPLETE
                  </span>
                </div>
                <motion.div
                  aria-hidden="true"
                  animate={{ scaleX: completionPct / 100 }}
                  transition={{ type: "spring", stiffness: 280, damping: 30 }}
                  className="absolute right-0 bottom-0 left-0 h-[2px] origin-left bg-exylet-orange"
                />
              </div>

              <Suspense fallback={null}>
                <CategoryPrefillSync onSelectCategory={handleSelectPrefill} />
              </Suspense>

              <form
                onSubmit={handleSubmit}
                noValidate
                className="p-6 sm:p-8 lg:p-9"
              >
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-full-name"
                      className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ivory/80"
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
                      onBlur={() => handleBlur("fullName")}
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
                      className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ivory/80"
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
                      onBlur={() => handleBlur("email")}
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
                      className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ivory/80"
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
                      onBlur={() => handleBlur("businessName")}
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
                      className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ivory/80"
                    >
                      Website category
                    </label>
                    <select
                      id="contact-category"
                      name="category"
                      required
                      value={values.category}
                      onChange={(e) => updateField("category", e.target.value)}
                      onBlur={() => handleBlur("category")}
                      aria-invalid={Boolean(errors.category)}
                      className={cn(
                        inputBaseClass,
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
                    className="block font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-ivory/80"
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
                    onBlur={() => handleBlur("description")}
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

                {/* Hidden honeypot field for basic spam protection */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-website">Website</label>
                  <input
                    id="contact-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={values.website ?? ""}
                    onChange={(e) => updateField("website", e.target.value)}
                  />
                </div>

                {result?.status === "sent" ? (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-3 rounded-lg border-[1.5px] border-exylet-orange/50 bg-exylet-orange/15 p-4 text-sm text-ivory"
                  >
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-exylet-orange"
                      aria-hidden="true"
                    />
                    <div>
                      <p className="font-semibold text-exylet-orange">
                        {contactData.successNotice.title}
                      </p>
                      <p className="mt-1 text-xs leading-relaxed text-ivory/85">
                        {contactData.successNotice.message}
                      </p>
                    </div>
                  </div>
                ) : null}

                {result?.status === "error" ? (
                  <div
                    role="alert"
                    className="mt-5 rounded-lg border-[1.5px] border-brick-red/70 bg-brick-red/15 p-4 text-sm text-ivory"
                  >
                    {result.message}
                  </div>
                ) : null}

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-exylet-orange px-7 py-3.5 text-sm font-bold text-charcoal transition-all duration-200 hover:bg-ivory focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exylet-orange focus-visible:ring-offset-2 focus-visible:ring-offset-[#1E1D1A] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                  >
                    <span>
                      {isSubmitting ? "Sending..." : contactData.submitLabel}
                    </span>
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </button>

                  {brandConfig.contact.whatsappHref ? (
                    <a
                      href={brandConfig.contact.whatsappHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-ivory/25 px-5 py-3 text-sm font-semibold text-ivory/90 transition-colors hover:border-exylet-orange hover:text-exylet-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exylet-orange sm:w-auto"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>WhatsApp</span>
                    </a>
                  ) : null}

                  {brandConfig.contact.email ? (
                    <a
                      href={`mailto:${brandConfig.contact.email}`}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-ivory/25 px-5 py-3 text-sm font-semibold text-ivory/90 transition-colors hover:border-exylet-orange hover:text-exylet-orange focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-exylet-orange sm:w-auto"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Email directly</span>
                    </a>
                  ) : null}
                </div>
              </form>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
