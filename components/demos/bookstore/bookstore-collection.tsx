"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { BookCover } from "@/components/demos/bookstore/book-cover";
import { useBookstore } from "@/components/demos/bookstore/bookstore-context";
import { FadeIn } from "@/components/animations/fade-in";
import { bookstoreData, type BookGenre } from "@/lib/data/bookstore";
import { cn } from "@/lib/utils/cn";

/**
 * Curated sample book collection with genre filters, View All toggle, and Add to Bag.
 */
export function BookstoreCollection() {
  const { addToBag } = useBookstore();
  const [selectedGenre, setSelectedGenre] = useState<BookGenre | "All">("All");
  const [showAll, setShowAll] = useState(false);

  const filteredBooks =
    selectedGenre === "All"
      ? bookstoreData.books
      : bookstoreData.books.filter((b) => b.genre === selectedGenre);

  const visibleBooks =
    selectedGenre === "All" && !showAll
      ? filteredBooks.slice(0, 8)
      : filteredBooks;

  return (
    <section
      id="bookshop-collection"
      aria-labelledby="bookshop-collection-heading"
      className="bg-[#F5F0E6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 border-b border-[#292720]/12 pb-8 lg:flex-row lg:items-end">
          <div>
            <FadeIn inView delay={0.05} yOffset={10}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
                CURATED SHELVES
              </p>
            </FadeIn>
            <FadeIn inView delay={0.12} yOffset={14}>
              <h2
                id="bookshop-collection-heading"
                className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold tracking-tight text-[#292720] sm:text-4xl lg:text-[2.75rem]"
              >
                Sample Collection
              </h2>
            </FadeIn>
            <p className="mt-2 text-sm text-[#292720]/70">
              Fictional sample titles and INR pricing for demonstration.
            </p>
          </div>

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Book genres"
            className="flex flex-wrap gap-2"
          >
            {(["All", ...bookstoreData.genres] as const).map((genre) => {
              const isSelected = selectedGenre === genre;
              return (
                <button
                  key={genre}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => setSelectedGenre(genre)}
                  className={cn(
                    "rounded-full border px-4 py-2 text-xs font-semibold tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A43]",
                    isSelected
                      ? "border-[#263B32] bg-[#263B32] text-[#F5F0E6]"
                      : "border-[#292720]/18 bg-[#FFFCF5] text-[#292720]/80 hover:border-[#263B32]"
                  )}
                >
                  {genre}
                </button>
              );
            })}
          </div>
        </div>

        {/* Book Grid */}
        <div className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {visibleBooks.map((book) => (
            <article
              key={book.id}
              className="flex flex-col justify-between rounded-xl border border-[#292720]/10 bg-[#FFFCF5] p-5 transition-shadow duration-300 hover:shadow-[0_14px_32px_rgba(41,39,32,0.08)]"
            >
              <div>
                <div className="mx-auto max-w-[190px] transition-transform duration-300 hover:-translate-y-1">
                  <BookCover
                    title={book.title}
                    author={book.author}
                    imprint={book.imprint}
                    palette={book.palette}
                    motif={book.motif}
                  />
                </div>

                <div className="mt-5">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#C66A43]">
                    {book.genre}
                  </p>
                  <h3 className="mt-1 font-[family-name:var(--font-playfair)] text-lg font-semibold leading-snug text-[#292720]">
                    {book.title}
                  </h3>
                  <p className="mt-0.5 text-xs font-medium text-[#292720]/65">
                    {book.author}
                  </p>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#292720]/75">
                    {book.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#292720]/10 pt-4">
                <span className="font-[family-name:var(--font-playfair)] text-base font-semibold text-[#292720]">
                  ₹{book.priceInr}
                </span>
                <button
                  type="button"
                  onClick={() => addToBag(book)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[#263B32] px-3.5 py-1.5 text-xs font-medium text-[#F5F0E6] transition-colors hover:bg-[#C66A43] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C66A43]"
                >
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Add to Bag</span>
                </button>
              </div>
            </article>
          ))}
        </div>

        {selectedGenre === "All" && bookstoreData.books.length > 8 ? (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center rounded-full border border-[#263B32] px-6 py-3 text-xs font-semibold uppercase tracking-widest text-[#263B32] transition-colors hover:bg-[#263B32] hover:text-[#F5F0E6]"
            >
              {showAll
                ? "Show Fewer Books"
                : `View All Books (${bookstoreData.books.length})`}
            </button>
          </div>
        ) : null}
      </div>
    </section>
  );
}
