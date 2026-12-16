import { breweryData } from "@/lib/data/brewery";

/**
 * Industrial dark footer with oversized FOUNDRY typography.
 */
export function BreweryFooter() {
  return (
    <footer className="overflow-hidden border-t border-[#F1EBDD]/12 bg-[#171916] pt-16 text-[#F1EBDD] sm:pt-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 border-b border-[#F1EBDD]/12 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-[family-name:var(--font-condensed)] text-2xl font-extrabold tracking-[0.08em] uppercase text-[#F1EBDD]">
              {breweryData.brand}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F1EBDD]/70">
              {breweryData.footer.statement}
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D99A43]">
              Navigate
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F1EBDD]/75">
              {breweryData.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#D99A43]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D99A43]">
              Brew Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F1EBDD]/75">
              {breweryData.brews.categories
                .filter((c) => c !== "All")
                .map((cat) => (
                  <li key={cat}>
                    <a
                      href="#foundry-brews"
                      className="transition-colors hover:text-[#D99A43]"
                    >
                      {cat}
                    </a>
                  </li>
                ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-[#D99A43]">
              Location &amp; Social (Demo)
            </h3>
            <p className="mt-4 text-sm text-[#F1EBDD]/75">
              {breweryData.visit.locationValue}
            </p>
            <p className="mt-2 text-xs text-[#F1EBDD]/60">
              {breweryData.visit.contactPlaceholder}
            </p>
            <ul className="mt-3 space-y-1 text-xs text-[#F1EBDD]/60">
              {breweryData.footer.socialPlaceholders.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-6 pb-8 text-xs text-[#F1EBDD]/50">
          <p>{breweryData.footer.copyright}</p>
        </div>
      </div>

      {/* Oversized Industrial Wordmark */}
      <div
        aria-hidden="true"
        className="mx-auto w-full max-w-6xl select-none px-4 sm:px-6"
      >
        <p className="font-[family-name:var(--font-condensed)] text-[24vw] font-extrabold leading-[0.8] tracking-tight uppercase text-[#F1EBDD]/[0.05] sm:text-[18vw] lg:text-[14rem]">
          {breweryData.shortMark}
        </p>
      </div>
    </footer>
  );
}
