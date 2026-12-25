import type { ResearchWork } from "@/data/portfolio";
import { paperSheets } from "@/lib/media";
import { cn } from "@/lib/utils";

/** The paper as a sheet lying on the page: straightens and lifts on hover, opens full size. */
export function PaperSheet({ sheet }: { sheet: ResearchWork["sheet"] }) {
  const { src, width, height, alt, note } = paperSheets[sheet];
  return (
    <a
      href={src}
      target="_blank"
      rel="noreferrer"
      aria-label={`${alt}, open full size`}
      data-cursor="image"
      className={cn(
        "block w-full max-w-[17rem] self-start border border-n-2 bg-card p-1.5 shadow-[0_24px_50px_-16px_rgb(0_0_0/0.7)] transition-transform duration-500 ease-[var(--ease-out-expo)] hover:-translate-y-2 hover:rotate-0 hover:scale-[1.04] motion-reduce:transform-none",
        sheet === "robotica" ? "-rotate-3" : "rotate-2",
      )}
    >
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        loading="lazy"
        className="h-auto w-full"
      />
      <span className="block px-1 pb-0.5 pt-2 text-xs text-muted-foreground">{note}</span>
    </a>
  );
}
