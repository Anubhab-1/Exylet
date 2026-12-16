import { Clock, MapPin } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { breweryData } from "@/lib/data/brewery";

/**
 * Fictional Kolkata venue location, sample hours, and map placeholder.
 */
export function BreweryVisit() {
  const { visit } = breweryData;

  return (
    <section
      id="foundry-visit"
      aria-labelledby="foundry-visit-heading"
      className="border-t border-[#F1EBDD]/12 bg-[#252923] py-20 sm:py-24"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D99A43]">
              {visit.eyebrow}
            </p>
          </FadeIn>
          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="foundry-visit-heading"
              className="mt-3 font-[family-name:var(--font-condensed)] text-4xl font-extrabold tracking-tight uppercase text-[#F1EBDD] sm:text-5xl lg:text-6xl"
            >
              {visit.headline}
            </h2>
          </FadeIn>
          <FadeIn inView delay={0.18} yOffset={12}>
            <p className="mt-5 text-base leading-relaxed text-[#F1EBDD]/80">
              {visit.description}
            </p>
          </FadeIn>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#F1EBDD]/15 pt-7 sm:grid-cols-2">
            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B66B43]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{visit.locationLabel}</span>
              </p>
              <p className="mt-2 text-sm font-medium text-[#F1EBDD]">
                {visit.locationValue}
              </p>
              <p className="mt-2 text-xs text-[#F1EBDD]/60">
                {visit.contactPlaceholder}
              </p>
            </div>

            <div>
              <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.16em] text-[#B66B43]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{visit.hoursLabel}</span>
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#F1EBDD]/80">
                {visit.hours.map((entry) => (
                  <li key={entry.days}>
                    <span className="font-semibold text-[#F1EBDD]">
                      {entry.days}:
                    </span>{" "}
                    {entry.time}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <FadeIn inView delay={0.14} yOffset={14}>
            <div
              role="img"
              aria-label={visit.mapNote}
              className="relative aspect-[4/3] overflow-hidden border border-[#F1EBDD]/18 bg-[#171916] p-6"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-30"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(241,235,221,0.14) 1px, transparent 1px), linear-gradient(to bottom, rgba(241,235,221,0.14) 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute top-1/2 right-0 left-0 h-2.5 -rotate-3 bg-[#777D5C]/30"
              />
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-2/5 w-2.5 rotate-6 bg-[#B66B43]/30"
              />

              <div className="relative flex h-full flex-col items-center justify-center text-center">
                <div className="flex h-12 w-12 items-center justify-center border border-[#D99A43] bg-[#252923] text-[#D99A43] shadow-lg">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="mt-4 border border-[#F1EBDD]/18 bg-[#252923] px-4 py-2.5">
                  <p className="font-[family-name:var(--font-condensed)] text-xl font-bold uppercase text-[#F1EBDD]">
                    {breweryData.brand}
                  </p>
                  <p className="text-xs text-[#D99A43]">
                    Fictional Sample Venue, Kolkata
                  </p>
                </div>
                <p className="mt-3 bg-[#171916]/85 px-3 py-1 text-[11px] text-[#F1EBDD]/65">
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
