import type { BookCoverMotif, BookCoverPalette } from "@/lib/data/bookstore";
import { cn } from "@/lib/utils/cn";

interface BookCoverProps {
  readonly title: string;
  readonly author: string;
  readonly imprint: string;
  readonly palette: BookCoverPalette;
  readonly motif: BookCoverMotif;
  readonly size?: "sm" | "lg";
}

const PALETTE_STYLES: Record<
  BookCoverPalette,
  { bg: string; text: string; accent: string; border: string }
> = {
  forest: {
    bg: "bg-[#263B32]",
    text: "text-[#F5F0E6]",
    accent: "text-[#C66A43] border-[#C66A43]/60",
    border: "border-[#F5F0E6]/20",
  },
  sage: {
    bg: "bg-[#DDE2D2]",
    text: "text-[#292720]",
    accent: "text-[#263B32] border-[#263B32]/40",
    border: "border-[#292720]/15",
  },
  terracotta: {
    bg: "bg-[#C66A43]",
    text: "text-[#FFFCF5]",
    accent: "text-[#F5F0E6] border-[#F5F0E6]/50",
    border: "border-[#FFFCF5]/25",
  },
  paper: {
    bg: "bg-[#FFFCF5]",
    text: "text-[#292720]",
    accent: "text-[#C66A43] border-[#C66A43]/50",
    border: "border-[#292720]/15",
  },
  ink: {
    bg: "bg-[#292720]",
    text: "text-[#F5F0E6]",
    accent: "text-[#DDE2D2] border-[#DDE2D2]/40",
    border: "border-[#F5F0E6]/20",
  },
};

/**
 * Art-directed literary book jacket component with spine crease and geometric motif.
 */
export function BookCover({
  title,
  author,
  imprint,
  palette,
  motif,
  size = "sm",
}: BookCoverProps) {
  const styles = PALETTE_STYLES[palette];
  const isLarge = size === "lg";

  return (
    <div
      className={cn(
        "relative flex aspect-[2/3] w-full flex-col justify-between overflow-hidden rounded-r-md rounded-l-[2px] border shadow-[4px_8px_20px_rgba(41,39,32,0.12)]",
        styles.bg,
        styles.text,
        styles.border,
        isLarge ? "p-6 sm:p-8" : "p-4 sm:p-5"
      )}
    >
      {/* Subtle spine crease */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 w-3 bg-gradient-to-r from-black/15 to-transparent"
      />

      {/* Top Imprint */}
      <div className="relative z-10 flex items-center justify-between gap-2 pl-1.5">
        <span className="text-[9px] font-semibold uppercase tracking-[0.22em] opacity-75">
          {imprint}
        </span>
        <span className="h-1.5 w-1.5 rounded-full bg-current opacity-50" />
      </div>

      {/* Center Editorial Motif & Title */}
      <div className="relative z-10 my-auto pl-1.5">
        {motif === "arch" ? (
          <div
            aria-hidden="true"
            className={cn(
              "mb-3 h-8 w-8 rounded-t-full border",
              styles.accent,
              isLarge && "mb-5 h-12 w-12"
            )}
          />
        ) : motif === "circle" ? (
          <div
            aria-hidden="true"
            className={cn(
              "mb-3 h-7 w-7 rounded-full border-2",
              styles.accent,
              isLarge && "mb-5 h-11 w-11"
            )}
          />
        ) : motif === "grid" ? (
          <div
            aria-hidden="true"
            className={cn(
              "mb-3 grid h-7 w-7 grid-cols-2 gap-1",
              isLarge && "mb-5 h-10 w-10"
            )}
          >
            <span className="border border-current opacity-60" />
            <span className="bg-current opacity-30" />
            <span className="bg-current opacity-30" />
            <span className="border border-current opacity-60" />
          </div>
        ) : motif === "frame" ? (
          <div
            aria-hidden="true"
            className={cn(
              "mb-3 h-6 w-9 border",
              styles.accent,
              isLarge && "mb-5 h-9 w-14"
            )}
          />
        ) : (
          <div aria-hidden="true" className="mb-3 space-y-1 opacity-60">
            <span className="block h-px w-10 bg-current" />
            <span className="block h-px w-6 bg-current" />
          </div>
        )}

        <p
          className={cn(
            "font-[family-name:var(--font-playfair)] font-semibold leading-[1.15] tracking-tight",
            isLarge ? "text-2xl sm:text-3xl" : "text-base sm:text-lg"
          )}
        >
          {title}
        </p>
      </div>

      {/* Bottom Author */}
      <div className="relative z-10 border-t border-current/15 pt-2.5 pl-1.5">
        <p
          className={cn(
            "font-medium tracking-wide opacity-85",
            isLarge ? "text-xs sm:text-sm" : "text-[11px]"
          )}
        >
          {author}
        </p>
      </div>
    </div>
  );
}
