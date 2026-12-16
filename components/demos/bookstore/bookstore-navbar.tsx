"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Menu, Search, ShoppingBag, Trash2, X } from "lucide-react";
import { useBookstore } from "@/components/demos/bookstore/bookstore-context";
import { bookstoreData } from "@/lib/data/bookstore";

/**
 * Sticky literary navigation bar with Search modal and Demo Shopping Bag drawer.
 */
export function BookstoreNavbar() {
  const {
    bag,
    totalCount,
    totalInr,
    isBagOpen,
    isSearchOpen,
    addToBag,
    removeFromBag,
    clearBag,
    setIsBagOpen,
    setIsSearchOpen,
  } = useBookstore();

  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
        setIsBagOpen(false);
        setIsSearchOpen(false);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [setIsBagOpen, setIsSearchOpen]);

  const normalizedQuery = searchQuery.trim().toLowerCase();
  const searchResults = normalizedQuery
    ? bookstoreData.books.filter(
        (book) =>
          book.title.toLowerCase().includes(normalizedQuery) ||
          book.author.toLowerCase().includes(normalizedQuery) ||
          book.genre.toLowerCase().includes(normalizedQuery)
      )
    : bookstoreData.books.slice(0, 4);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-[#292720]/12 bg-[#F5F0E6]/95 backdrop-blur-md">
        <nav
          aria-label="Alder and Page navigation"
          className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 sm:px-6"
        >
          <a
            href="#bookshop-home"
            className="flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A43]"
          >
            <span className="font-[family-name:var(--font-playfair)] text-lg font-semibold tracking-[0.14em] text-[#292720] sm:text-xl">
              {bookstoreData.brand}
            </span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {bookstoreData.navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#292720]/75 transition-colors hover:text-[#263B32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A43]"
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search books"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#292720]/15 bg-[#FFFCF5] text-[#292720] transition-colors hover:border-[#263B32] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A43]"
            >
              <Search className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsBagOpen(true)}
              aria-label={`Open reading bag (${totalCount} items)`}
              className="relative inline-flex h-10 items-center gap-2 rounded-full border border-[#292720]/15 bg-[#263B32] px-3.5 text-xs font-semibold text-[#F5F0E6] transition-colors hover:bg-[#1e3028] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A43]"
            >
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              <span data-testid="bag-count">{totalCount}</span>
            </button>

            <button
              type="button"
              onClick={() => setIsMobileOpen((prev) => !prev)}
              aria-expanded={isMobileOpen}
              aria-controls="bookstore-mobile-menu"
              aria-label={isMobileOpen ? "Close bookshop menu" : "Open bookshop menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#292720]/15 bg-[#FFFCF5] text-[#292720] lg:hidden"
            >
              {isMobileOpen ? (
                <X className="h-5 w-5" aria-hidden="true" />
              ) : (
                <Menu className="h-5 w-5" aria-hidden="true" />
              )}
            </button>
          </div>
        </nav>

        <AnimatePresence>
          {isMobileOpen ? (
            <motion.div
              id="bookstore-mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden border-t border-[#292720]/12 bg-[#F5F0E6] lg:hidden"
            >
              <div className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-4 sm:px-6">
                {bookstoreData.navLinks.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMobileOpen(false)}
                    className="rounded-lg px-3 py-3 text-base font-medium text-[#292720]/85 hover:bg-[#DDE2D2]/60"
                  >
                    {link.label}
                  </a>
                ))}
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      {/* Search Modal */}
      <AnimatePresence>
        {isSearchOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 z-50 flex items-start justify-center bg-[#292720]/60 p-4 pt-20 backdrop-blur-xs"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="bookstore-search-title"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-xl rounded-xl border border-[#292720]/15 bg-[#FFFCF5] p-6 shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#292720]/12 pb-3">
                <h2
                  id="bookstore-search-title"
                  className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#292720]"
                >
                  Search Sample Collection
                </h2>
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Close search"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[#292720]/15 text-[#292720]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-4">
                <label htmlFor="book-search-input" className="sr-only">
                  Search by title, author, or genre
                </label>
                <input
                  id="book-search-input"
                  type="search"
                  autoFocus
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search by title, author, or genre..."
                  className="w-full rounded-lg border border-[#292720]/20 bg-[#F5F0E6]/60 px-4 py-2.5 text-sm text-[#292720] placeholder:text-[#292720]/45 focus:border-[#263B32] focus:outline-none"
                />
              </div>

              <div className="mt-5 max-h-72 space-y-3 overflow-y-auto">
                {searchResults.length === 0 ? (
                  <p className="py-6 text-center text-sm text-[#292720]/65">
                    No sample books matched &ldquo;{searchQuery}&rdquo;.
                  </p>
                ) : (
                  searchResults.map((book) => (
                    <div
                      key={book.id}
                      className="flex items-center justify-between gap-4 rounded-lg border border-[#292720]/10 bg-[#F5F0E6]/50 p-3"
                    >
                      <div>
                        <p className="font-[family-name:var(--font-playfair)] text-base font-semibold text-[#292720]">
                          {book.title}
                        </p>
                        <p className="text-xs text-[#292720]/70">
                          {book.author} · {book.genre} · ₹{book.priceInr}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => addToBag(book)}
                        className="shrink-0 rounded-full bg-[#263B32] px-3.5 py-1.5 text-xs font-medium text-[#F5F0E6] transition-colors hover:bg-[#C66A43]"
                      >
                        Add to Bag
                      </button>
                    </div>
                  ))
                )}
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Demo Shopping Bag Drawer */}
      <AnimatePresence>
        {isBagOpen ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsBagOpen(false)}
            className="fixed inset-0 z-50 flex justify-end bg-[#292720]/55 backdrop-blur-xs"
          >
            <motion.aside
              role="dialog"
              aria-modal="true"
              aria-labelledby="bookstore-bag-title"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-full max-w-md flex-col justify-between bg-[#FFFCF5] p-6 shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between border-b border-[#292720]/12 pb-4">
                  <div>
                    <h2
                      id="bookstore-bag-title"
                      className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[#292720]"
                    >
                      Reading Bag ({totalCount})
                    </h2>
                    <p className="mt-0.5 text-xs text-[#292720]/60">
                      Interactive demo bag — no checkout connected.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsBagOpen(false)}
                    aria-label="Close reading bag"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#292720]/15 text-[#292720]"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>

                {bag.length === 0 ? (
                  <p className="mt-10 text-sm text-[#292720]/65">
                    Your demo reading bag is empty. Add any sample book from
                    the collection to preview bag interactions.
                  </p>
                ) : (
                  <ul className="mt-6 space-y-4 overflow-y-auto max-h-[55vh]">
                    {bag.map(({ book, quantity }) => (
                      <li
                        key={book.id}
                        className="flex items-start justify-between gap-4 border-b border-[#292720]/10 pb-4"
                      >
                        <div>
                          <p className="font-[family-name:var(--font-playfair)] text-base font-semibold text-[#292720]">
                            {book.title}
                          </p>
                          <p className="mt-0.5 text-xs text-[#292720]/70">
                            {book.author} · Qty {quantity}
                          </p>
                          <p className="mt-1 text-xs font-semibold text-[#C66A43]">
                            ₹{book.priceInr * quantity}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => removeFromBag(book.id)}
                          aria-label={`Remove ${book.title} from bag`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[#292720]/50 transition-colors hover:bg-[#292720]/5 hover:text-[#C66A43]"
                        >
                          <Trash2 className="h-4 w-4" aria-hidden="true" />
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {bag.length > 0 ? (
                <div className="border-t border-[#292720]/15 pt-5">
                  <div className="flex items-baseline justify-between">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#292720]/70">
                      Sample Subtotal
                    </span>
                    <span className="font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[#292720]">
                      ₹{totalInr}
                    </span>
                  </div>
                  <p className="mt-2 text-xs text-[#292720]/60">
                    Demo showcase only — online ordering and payments are not
                    active.
                  </p>
                  <button
                    type="button"
                    onClick={clearBag}
                    className="mt-4 w-full rounded-full border border-[#292720]/25 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#292720] transition-colors hover:bg-[#292720]/5"
                  >
                    Clear Demo Bag
                  </button>
                </div>
              ) : null}
            </motion.aside>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
