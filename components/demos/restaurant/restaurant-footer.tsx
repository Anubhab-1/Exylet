import { restaurantData } from "@/lib/data/restaurant";

/**
 * Dark Olive Green (#2B3A2C) footer for Osteria Campo.
 */
export function RestaurantFooter() {
  return (
    <footer className="bg-[#2B3A2C] py-16 text-[#F7F3EB] sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 border-b border-[#F7F3EB]/15 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-[family-name:var(--font-cormorant)] text-2xl font-semibold tracking-[0.14em] text-[#F7F3EB]">
              {restaurantData.brand}
            </p>
            <p className="mt-1 font-[family-name:var(--font-cormorant)] text-sm italic text-[#E6B89C]">
              {restaurantData.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F7F3EB]/75">
              {restaurantData.footer.description}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E6B89C]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F3EB]/75">
              {restaurantData.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#F7F3EB]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E6B89C]">
              {restaurantData.location.hoursLabel}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#F7F3EB]/75">
              {restaurantData.location.hours.map((entry) => (
                <li key={entry.days}>
                  <span className="block text-xs text-[#F7F3EB]/55">
                    {entry.days}
                  </span>
                  <span>{entry.time}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#E6B89C]">
              Contact &amp; Social (Demo)
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#F7F3EB]/70">
              {restaurantData.footer.contactPlaceholders.map((item) => (
                <li key={item}>{item}</li>
              ))}
              {restaurantData.footer.socialPlaceholders.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 text-xs text-[#F7F3EB]/55">
          <p>{restaurantData.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
