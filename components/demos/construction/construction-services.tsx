import {
  Building2,
  ClipboardCheck,
  Compass,
  Hammer,
  Home,
  Layers,
} from "lucide-react";
import { FadeIn } from "@/components/animations/fade-in";
import { constructionData } from "@/lib/data/construction";

const ICON_MAP = {
  compass: Compass,
  home: Home,
  building: Building2,
  layers: Layers,
  hammer: Hammer,
  clipboard: ClipboardCheck,
} as const;

/**
 * Architectural services grid with thin dividers (no generic rounded cards).
 */
export function ConstructionServices() {
  const { services } = constructionData;

  return (
    <section
      id="ff-services"
      aria-labelledby="ff-services-heading"
      className="bg-[#F5F4EF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47C59]">
              {services.eyebrow}
            </p>
          </FadeIn>
          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="ff-services-heading"
              className="mt-3 font-[family-name:var(--font-arch)] text-3xl font-bold tracking-tight text-[#252824] sm:text-4xl lg:text-5xl"
            >
              {services.headline}
            </h2>
          </FadeIn>
        </div>

        <div className="mt-14 grid grid-cols-1 border-t border-l border-[#252824]/15 md:grid-cols-2 lg:grid-cols-3">
          {services.items.map((service, index) => {
            const Icon = ICON_MAP[service.iconName];
            return (
              <FadeIn
                key={service.number}
                inView
                delay={0.04 + index * 0.05}
                yOffset={10}
                className="border-r border-b border-[#252824]/15 bg-white/60 p-7 transition-colors hover:bg-white sm:p-8"
              >
                <div className="flex items-center justify-between">
                  <span className="font-[family-name:var(--font-arch)] text-xs font-bold tracking-[0.2em] text-[#A47C59]">
                    {service.number}
                  </span>
                  <Icon
                    className="h-4 w-4 text-[#8A8A80]"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-6 font-[family-name:var(--font-arch)] text-xl font-bold text-[#252824]">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#252824]/75">
                  {service.description}
                </p>
              </FadeIn>
            );
          })}
        </div>
      </div>
    </section>
  );
}
