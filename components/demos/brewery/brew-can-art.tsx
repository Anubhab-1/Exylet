import type { BrewCanTone } from "@/lib/data/brewery";
import { cn } from "@/lib/utils/cn";

interface BrewCanArtProps {
  readonly batch: string;
  readonly name: string;
  readonly style: string;
  readonly abv: string;
  readonly tone: BrewCanTone;
}

const CAN_TONES: Record<
  BrewCanTone,
  { wrap: string; band: string; text: string; accent: string }
> = {
  amber: {
    wrap: "bg-[#D99A43]",
    band: "bg-[#171916]",
    text: "text-[#171916]",
    accent: "text-[#F1EBDD]",
  },
  copper: {
    wrap: "bg-[#B66B43]",
    band: "bg-[#171916]",
    text: "text-[#F1EBDD]",
    accent: "text-[#D99A43]",
  },
  obsidian: {
    wrap: "bg-[#252923]",
    band: "bg-[#B66B43]",
    text: "text-[#F1EBDD]",
    accent: "text-[#F1EBDD]",
  },
  olive: {
    wrap: "bg-[#777D5C]",
    band: "bg-[#171916]",
    text: "text-[#F1EBDD]",
    accent: "text-[#D99A43]",
  },
  cream: {
    wrap: "bg-[#F1EBDD]",
    band: "bg-[#B66B43]",
    text: "text-[#171916]",
    accent: "text-[#F1EBDD]",
  },
  rust: {
    wrap: "bg-[#8F4329]",
    band: "bg-[#F1EBDD]",
    text: "text-[#F1EBDD]",
    accent: "text-[#171916]",
  },
};

/**
 * Custom CSS/SVG-inspired craft beer can illustration for Foundry Brewing Co.
 */
export function BrewCanArt({
  batch,
  name,
  style,
  abv,
  tone,
}: BrewCanArtProps) {
  const styles = CAN_TONES[tone];

  return (
    <div className="mx-auto flex w-[132px] flex-col items-center select-none">
      {/* Brushed aluminum top rim */}
      <div
        aria-hidden="true"
        className="h-2.5 w-[108px] rounded-t-md border-x border-t border-white/25 bg-gradient-to-r from-[#6f726b] via-[#b8bbb2] to-[#6f726b]"
      />
      <div
        aria-hidden="true"
        className="h-1.5 w-[124px] rounded-t-sm bg-gradient-to-r from-[#50534d] via-[#9ea199] to-[#50534d]"
      />

      {/* Can Label Body */}
      <div
        className={cn(
          "relative flex h-[200px] w-full flex-col justify-between overflow-hidden border-x border-black/30 p-3 shadow-[0_18px_36px_rgba(0,0,0,0.45)]",
          styles.wrap,
          styles.text
        )}
      >
        {/* Cylindrical highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-2 w-4 bg-gradient-to-r from-white/20 to-transparent"
        />

        <div className="relative z-10 flex items-center justify-between text-[9px] font-bold tracking-[0.18em] uppercase opacity-80">
          <span>FOUNDRY</span>
          <span>{batch}</span>
        </div>

        <div className="relative z-10 my-auto">
          <div className={cn("inline-block px-2 py-0.5 text-[9px] font-bold uppercase tracking-widest", styles.band, styles.accent)}>
            {style}
          </div>
          <p className="mt-2 font-[family-name:var(--font-condensed)] text-2xl font-extrabold leading-[0.95] tracking-tight uppercase">
            {name}
          </p>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-current/20 pt-1.5 text-[9px] font-semibold tracking-wider uppercase opacity-80">
          <span>{abv.replace(" (Demo)", "")}</span>
          <span>330ML</span>
        </div>
      </div>

      {/* Aluminum bottom rim */}
      <div
        aria-hidden="true"
        className="h-2 w-[116px] rounded-b-md bg-gradient-to-r from-[#50534d] via-[#9ea199] to-[#50534d]"
      />
    </div>
  );
}
