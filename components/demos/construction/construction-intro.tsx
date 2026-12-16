import Image from "next/image";
import { FadeIn } from "@/components/animations/fade-in";
import { constructionData } from "@/lib/data/construction";

/**
 * Split architectural introduction section on #E9E7DF background.
 */
export function ConstructionIntro() {
  const { intro } = constructionData;

  return (
    <section
      id="ff-about"
      aria-labelledby="ff-about-heading"
      className="border-y border-[#252824]/12 bg-[#E9E7DF] py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-6">
          <FadeIn inView delay={0.05} yOffset={10}>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A47C59]">
              {intro.eyebrow}
            </p>
          </FadeIn>

          <FadeIn inView delay={0.12} yOffset={14}>
            <h2
              id="ff-about-heading"
              className="mt-4 font-[family-name:var(--font-arch)] text-3xl font-bold leading-[1.06] tracking-tight text-[#252824] sm:text-4xl lg:text-[2.85rem]"
            >
              {intro.headline}
            </h2>
          </FadeIn>

          <FadeIn inView delay={0.18} yOffset={12}>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-[#252824]/80 sm:text-lg">
              {intro.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </FadeIn>
        </div>

        <div className="lg:col-span-6">
          <FadeIn inView delay={0.14} yOffset={14}>
            <div className="relative aspect-[4/3] overflow-hidden border border-[#252824]/15 bg-white">
              <Image
                src={intro.imageSrc}
                alt={intro.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 560px"
                className="object-cover transition-transform duration-700 hover:scale-[1.03]"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
