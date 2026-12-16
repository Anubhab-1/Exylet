import { bookstoreData } from "@/lib/data/bookstore";

/**
 * Rich literary footer for Alder & Page.
 */
export function BookstoreFooter() {
  return (
    <footer className="bg-[#292720] py-16 text-[#F5F0E6] sm:py-20">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-10 border-b border-[#F5F0E6]/15 pb-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <p className="font-[family-name:var(--font-playfair)] text-xl font-semibold tracking-[0.14em] text-[#F5F0E6]">
              {bookstoreData.brand}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F5F0E6]/75">
              {bookstoreData.footer.statement}
            </p>
            <p className="mt-4 text-xs text-[#DDE2D2]/75">
              Sunday Letter:{" "}
              <a
                href="#bookshop-newsletter"
                className="underline hover:text-[#C66A43]"
              >
                Join the reading list (demo)
              </a>
            </p>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C66A43]">
              Bookshop
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F0E6]/75">
              {bookstoreData.navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#F5F0E6]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C66A43]">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F5F0E6]/75">
              {bookstoreData.genres.map((genre) => (
                <li key={genre}>
                  <a
                    href="#bookshop-collection"
                    className="transition-colors hover:text-[#F5F0E6]"
                  >
                    {genre}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.18em] text-[#C66A43]">
              Visit &amp; Social (Demo)
            </h3>
            <p className="mt-4 text-sm text-[#F5F0E6]/75">
              {bookstoreData.visit.locationValue}
            </p>
            <ul className="mt-3 space-y-1 text-xs text-[#F5F0E6]/60">
              {bookstoreData.visit.hours.map((entry) => (
                <li key={entry.days}>
                  {entry.days}: {entry.time}
                </li>
              ))}
            </ul>
            <ul className="mt-4 space-y-1 text-xs text-[#F5F0E6]/60">
              {bookstoreData.footer.socialPlaceholders.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 text-xs text-[#F5F0E6]/55">
          <p>{bookstoreData.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
