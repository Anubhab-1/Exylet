import { Clock, MapPin } from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { restaurantData } from "@/lib/data/restaurant";

/**
 * Sample Kolkata location, opening hours, and illustrative map placeholder.
 */
export function RestaurantLocation() {
  const { location } = restaurantData;

  return (
    <section
      aria-labelledby="osteria-location-heading"
      className="border-t border-[#2A211B]/10 bg-[#EFE8DA] py-20 sm:py-24"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C15B3E]">
              {location.eyebrow}
            </p>
          </FadeIn>
          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="osteria-location-heading"
              className="mt-3 font-[family-name:var(--font-cormorant)] text-4xl font-semibold tracking-tight text-[#2A211B] sm:text-5xl"
            >
              {location.headline}
            </h2>
          </FadeIn>
          <FadeIn inView delay={0.18} yOffset={12}>
            <p className="mt-5 text-base leading-relaxed text-[#2A211B]/80">
              {location.description}
            </p>
          </FadeIn>

          <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[#2A211B]/12 pt-7 sm:grid-cols-2">
            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#7A3238]">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{location.addressLabel}</span>
              </p>
              <p className="mt-2 text-sm font-medium text-[#2A211B]">
                {location.addressValue}
              </p>
            </div>

            <div>
              <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#7A3238]">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                <span>{location.hoursLabel}</span>
              </p>
              <ul className="mt-2 space-y-1.5 text-sm text-[#2A211B]/80">
                {location.hours.map((entry) => (
                  <li key={entry.days}>
                    <span className="font-medium text-[#2A211B]">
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
              aria-label={location.mapNote}
              className="relative aspect-[4/3] overflow-hidden border border-[#2A211B]/15 bg-[#F7F3EB] p-6"
            >
              <div
                aria-hidden="true"
                className="absolute inset-0 opacity-40"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(42,33,27,0.12) 1px, transparent 1px), linear-gradient(to bottom, rgba(42,33,27,0.12) 1px, transparent 1px)",
                  backgroundSize: "48px 48px",
                }}
              />
              <div
                aria-hidden="true"
                className="absolute top-1/2 right-0 left-0 h-2.5 rotate-3 bg-[#2B3A2C]/20"
              />
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-1/3 w-2.5 -rotate-6 bg-[#C15B3E]/20"
              />

              <div className="relative flex h-full flex-col items-center justify-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2B3A2C] text-[#F7F3EB] shadow-md ring-8 ring-[#2B3A2C]/15">
                  <MapPin className="h-5 w-5" aria-hidden="true" />
                </div>
                <div className="mt-4 border border-[#2A211B]/15 bg-white/95 px-4 py-2.5 shadow-sm">
                  <p className="font-[family-name:var(--font-cormorant)] text-lg font-semibold text-[#2A211B]">
                    {restaurantData.brand}
                  </p>
                  <p className="text-xs text-[#7A3238]">
                    Fictional Neighbourhood, Kolkata
                  </p>
                </div>
                <p className="mt-3 bg-white/85 px-3 py-1 text-[11px] text-[#2A211B]/65">
                  {location.mapNote}
                </p>
              </div>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
