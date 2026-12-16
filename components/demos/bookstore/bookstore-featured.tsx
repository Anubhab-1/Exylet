"use client";

import { BookCover } from "@/components/demos/bookstore/book-cover";
import { useBookstore } from "@/components/demos/bookstore/bookstore-context";
import { FadeIn } from "@/components/animations/fade-in";
import { bookstoreData } from "@/lib/data/bookstore";

/**
 * Deep Forest (#263B32) "Book of the Month" spotlight section.
 */
export function BookstoreFeatured() {
  const { addToBag, setIsBagOpen } = useBookstore();
  const featured =
    bookstoreData.books.find((b) => b.id === bookstoreData.bookOfTheMonthId) ??
    bookstoreData.books[0];

  function handleDiscover() {
    addToBag(featured);
    setIsBagOpen(true);
  }

  return (
    <section
      aria-labelledby="bookshop-featured-heading"
      className="bg-[#263B32] py-20 text-[#F5F0E6] sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-5">
          <FadeIn inView delay={0.1} yOffset={14}>
            <div className="mx-auto max-w-[280px] sm:max-w-[320px]">
              <BookCover
                title={featured.title}
                author={featured.author}
                imprint={featured.imprint}
                palette="paper"
                motif={featured.motif}
                size="lg"
              />
            </div>
          </FadeIn>
        </div>

        <div className="lg:col-span-7">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
              BOOK OF THE MONTH
            </p>
          </FadeIn>

          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="bookshop-featured-heading"
              className="mt-3 font-[family-name:var(--font-playfair)] text-4xl font-semibold leading-[1.08] tracking-tight text-[#F5F0E6] sm:text-5xl"
            >
              {featured.title}
            </h2>
            <p className="mt-2 text-sm font-medium tracking-wide text-[#DDE2D2]">
              by {featured.author} · {featured.genre}
            </p>
          </FadeIn>

          <FadeIn inView delay={0.18} yOffset={12}>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-[#F5F0E6]/80 sm:text-lg">
              {featured.description} Selected by our booksellers for quiet
              evening reading, featuring deckle-edge paper and an illustrated
              fold-out map inside the jacket.
            </p>
            <p className="mt-4 font-[family-name:var(--font-playfair)] text-2xl font-semibold text-[#C66A43]">
              ₹{featured.priceInr}{" "}
              <span className="font-sans text-xs font-normal text-[#F5F0E6]/60">
                (Sample demo edition)
              </span>
            </p>
          </FadeIn>

          <FadeIn inView delay={0.24} yOffset={10}>
            <div className="mt-8">
              <button
                type="button"
                onClick={handleDiscover}
                className="inline-flex items-center rounded-full bg-[#C66A43] px-7 py-3.5 text-sm font-medium text-[#FFFCF5] transition-colors hover:bg-[#b25c37] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F5F0E6]"
              >
                Discover This Book
              </button>
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
