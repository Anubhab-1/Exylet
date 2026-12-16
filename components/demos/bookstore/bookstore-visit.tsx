import { Clock, MapPin } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { bookstoreData } from "@/lib/data/bookstore";

/**
 * Fictional sample Kolkata location, opening hours, and map placeholder.
 */
export function BookstoreVisit() {
  const { visit } = bookstoreData;

  return (
    <section
      id="bookshop-visit"
      aria-labelledby="bookshop-visit-heading"
      className="border-t border-[#292720]/10 bg-[#FFFCF5] py-20 sm:py-24"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div id="bookshop-visit-map" className="lg:col-span-6">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
              {visit.eyebrow}
            </p>
          </FadeIn>
          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="bookshop-visit-heading"
              className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold tracking-tight text-[#292720] sm:text-4xl lg:text-[2.75rem]"
            >
              {visit.headline}
            </h2>
          </FadeIn>
          <FadeIn inView delay={0.18} yOffset={12}>
            <p className="mt-5 text-base leading-relaxed text-[#292720]/80">
              {visit.description}
            </p>
          </FadeIn>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#292720]/12 pt-7 sm:grid-cols-2">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#263B32]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{visit.locationLabel}</span>
              </p>
              <p className="mt-2 text-sm font-medium text-[#292720]">
                {visit.locationValue}
              </p>
              <p className="mt-2 text-xs text-[#292720]/65">
                {visit.contactPlaceholder}
              </p>
            </div>

            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#263B32]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{visit.hoursLabel}</span>
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#292720]/80">
                {visit.hours.map((entry) => (
                  <li key={entry.days}>
                    <span className="font-medium text-[#292720]">
                      {entry.days}:
                    </span>{" "}
                    {entry.time}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8">
            <a
              href="#bookshop-visit-map"
              className="inline-flex items-center rounded-full bg-[#263B32] px-6 py-3.5 text-sm font-medium text-[#F5F0E6] transition-colors hover:bg-[#C66A43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A43]"
            >
              {visit.ctaLabel}
            </a>
          </div>
        </div>

        <div id="bookshop-visit-map" className="lg:col-span-6">
          <FadeIn inView delay={0.14} yOffset={14}>
            <div
              role="img"
              aria-label={visit.mapNote}
              className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-[#292720]/15 bg-[#F5F0E6] p-6"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(41,39,32,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(41,39,32,0.12) 1px, transparent 1px)",
                  backgroundSize: "44px 44px",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute top-2/5 right-0 left-0 h-3 -rotate-3 bg-[#DDE2D2]"
              />
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-1/2 w-3 rotate-6 bg-[#C66A43]/20"
              />

              <div className="relative flex h-full flex-col items-center justify-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#263B32] text-[#F5F0E6] shadow-lg ring-8 ring-[#263B32]/15">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="mt-4 rounded-xl border border-[#292720]/12 bg-[#FFFCF5] px-4 py-2.5 shadow-sm">
                  <p className="font-[family-name:var(--font-playfair)] text-base font-semibold text-[#292720]">
                    {bookstoreData.brand}
                  </p>
                  <p className="text-xs text-[#C66A43]">
                    Fictional Sample Location, Kolkata
                  </p>
                </div>
                <p className="mt-3 rounded-full bg-[#FFFCF5]/90 px-3 py-1 text-[11px] text-[#292720]/65">
                  {visit.mapNote}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
