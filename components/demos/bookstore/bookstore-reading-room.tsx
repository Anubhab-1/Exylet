import Image from "next/image";
import { FadeIn } from "@/components/animations/fade-in";
import { bookstoreData } from "@/lib/data/bookstore";

/**
 * Asymmetric "Reading Room / Experiences" section on Warm Paper (#F5F0E6).
 */
export function BookstoreReadingRoom() {
  const { readingRoom } = bookstoreData;

  return (
    <section
      aria-labelledby="bookshop-reading-room-heading"
      className="bg-[#F5F0E6] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-6">
            <FadeIn inView delay={0.05} yOffset={10}>
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#C66A43]">
                {readingRoom.eyebrow}
              </p>
            </FadeIn>
            <FadeIn inView delay={0.12} yOffset={14}>
              <h2
                id="bookshop-reading-room-heading"
                className="mt-3 font-[family-name:var(--font-playfair)] text-3xl font-semibold leading-[1.12] tracking-tight text-[#292720] sm:text-4xl lg:text-[2.75rem]"
              >
                {readingRoom.headline}
              </h2>
            </FadeIn>

            <div className="mt-10 space-y-6 border-t border-[#292720]/12 pt-8">
              {readingRoom.experiences.map((exp, index) => (
                <FadeIn
                  key={exp.number}
                  inView
                  delay={0.08 + index * 0.06}
                  yOffset={10}
                >
                  <div className="flex items-baseline gap-4 border-b border-[#292720]/10 pb-5">
                    <span className="font-[family-name:var(--font-playfair)] text-sm font-semibold text-[#C66A43]">
                      {exp.number}
                    </span>
                    <div>
                      <h3 className="font-[family-name:var(--font-playfair)] text-xl font-semibold text-[#292720]">
                        {exp.title}
                      </h3>
                      <p className="mt-1 text-sm leading-relaxed text-[#292720]/75">
                        {exp.description}
                      </p>
                    </div>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>

          <div className="lg:col-span-6">
            <FadeIn inView delay={0.14} yOffset={14}>
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-12">
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-[#292720]/12 bg-[#FFFCF5] p-2 sm:col-span-12">
                  <div className="relative h-full w-full overflow-hidden rounded-lg">
                    <Image
                      src={readingRoom.primaryImage.src}
                      alt={readingRoom.primaryImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 560px"
                      className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
                <div className="relative aspect-[16/10] overflow-hidden rounded-xl border border-[#292720]/12 bg-[#FFFCF5] p-2 sm:col-span-8 sm:col-start-5">
                  <div className="relative h-full w-full overflow-hidden rounded-lg">
                    <Image
                      src={readingRoom.secondaryImage.src}
                      alt={readingRoom.secondaryImage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 380px"
                      className="object-cover transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
