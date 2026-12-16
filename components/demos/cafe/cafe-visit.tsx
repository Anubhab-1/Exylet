import { Clock, MapPin } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { cafeData } from "@/lib/data/cafe";

/**
 * "Visit Us" section with fictional Kolkata neighbourhood details and map-style placeholder.
 */
export function CafeVisit() {
  const { visit } = cafeData;

  return (
    <section
      id="cafe-visit"
      aria-labelledby="cafe-visit-heading"
      className="border-t border-[#302820]/10 bg-white py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#92947B]">
              {visit.eyebrow}
            </p>
          </FadeIn>

          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="cafe-visit-heading"
              className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-medium leading-[1.14] tracking-tight text-[#302820] sm:text-4xl lg:text-[2.75rem]"
            >
              {visit.headline}
            </h2>
          </FadeIn>

          <FadeIn inView delay={0.18} yOffset={12}>
            <p className="mt-5 text-base leading-relaxed text-[#302820]/80 sm:text-lg">
              {visit.description}
            </p>
          </FadeIn>

          <FadeIn inView delay={0.22} yOffset={12}>
            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#302820]/12 pt-7 sm:grid-cols-2">
              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#795C45]">
                  <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{visit.locationLabel}</span>
                </p>
                <p className="mt-2 text-sm font-medium text-[#302820]">
                  {visit.locationValue}
                </p>
              </div>

              <div>
                <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#795C45]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{visit.hoursLabel}</span>
                </p>
                <ul className="mt-2 space-y-1 text-sm text-[#302820]/80">
                  {visit.hours.map((entry) => (
                    <li key={entry.days}>
                      <span className="font-medium text-[#302820]">
                        {entry.days}:
                      </span>{" "}
                      {entry.time}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </FadeIn>

          <FadeIn inView delay={0.28} yOffset={10}>
            <div className="mt-8">
              <a
                href="#cafe-visit-map"
                className="inline-flex items-center rounded-full bg-[#302820] px-6 py-3.5 text-sm font-medium text-[#F5F0E7] transition-colors hover:bg-[#795C45] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#795C45]"
              >
                {visit.ctaLabel}
              </a>
            </div>
          </FadeIn>
        </div>

        {/* Illustrative Map-Style Visual Placeholder */}
        <div id="cafe-visit-map" className="lg:col-span-6">
          <FadeIn inView delay={0.14} yOffset={14}>
            <div
              role="img"
              aria-label={visit.mapPlaceholderNote}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#302820]/15 bg-[#F5F0E7] p-6"
            >
              {/* Stylized Minimal Street Grid Placeholder */}
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(48,40,32,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(48,40,32,0.12) 1px, transparent 1px)",
                  backgroundSize: "44px 44px",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute top-1/3 right-0 left-0 h-3 -rotate-6 bg-[#92947B]/25"
              />
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-2/5 w-3 rotate-12 bg-[#795C45]/15"
              />

              {/* Center Pin Marker */}
              <div className="relative flex h-full flex-col items-center justify-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#302820] text-[#F5F0E7] shadow-lg ring-8 ring-[#302820]/10">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="mt-4 rounded-xl border border-[#302820]/12 bg-white/95 px-4 py-2.5 shadow-sm">
                  <p className="font-[family-name:var(--font-playfair)] text-base font-medium text-[#302820]">
                    {cafeData.brand}
                  </p>
                  <p className="mt-0.5 text-xs text-[#795C45]">
                    {visit.locationValue}
                  </p>
                </div>
                <p className="mt-3 rounded-full bg-white/80 px-3 py-1 text-[11px] text-[#302820]/65">
                  {visit.mapPlaceholderNote}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
