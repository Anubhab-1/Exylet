import { cafeData } from "@/lib/data/cafe";

/**
 * Editorial footer for Solstice Roasters.
 */
export function CafeFooter() {
  return (
    <footer className="bg-[#302820] py-16 text-[#F5F0E7] sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 border-b border-[#F5F0E7]/15 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-[family-name:var(--font-playfair)] text-xl font-semibold tracking-[0.14em] text-[#F5F0E7]">
              {cafeData.brand}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F5F0E7]/75">
              {cafeData.footer.description}
            </p>
            <p className="mt-4 text-xs text-[#F5F0E7]/55">
              Instagram: {cafeData.footer.instagramPlaceholder}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#92947B]">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F0E7]/75">
              {cafeData.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#F5F0E7]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#92947B]">
              Menu
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F0E7]/75">
              <li>
                <a
                  href="#cafe-menu"
                  className="transition-colors hover:text-[#F5F0E7]"
                >
                  Coffee Bar
                </a>
              </li>
              <li>
                <a
                  href="#cafe-menu"
                  className="transition-colors hover:text-[#F5F0E7]"
                >
                  Bakery Counter
                </a>
              </li>
              <li>
                <a
                  href="#cafe-experience"
                  className="transition-colors hover:text-[#F5F0E7]"
                >
                  Our Craft
                </a>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#92947B]">
              {cafeData.visit.hoursLabel}
            </h3>
            <ul className="mt-4 space-y-2 text-sm text-[#F5F0E7]/75">
              {cafeData.visit.hours.map((entry) => (
                <li key={entry.days}>
                  <span className="block text-xs text-[#F5F0E7]/55">
                    {entry.days}
                  </span>
                  <span>{entry.time}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 text-xs text-[#F5F0E7]/55">
          <p>{cafeData.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
