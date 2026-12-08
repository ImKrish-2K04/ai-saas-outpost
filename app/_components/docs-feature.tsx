import { RiFileTextLine } from "@remixicon/react";
import { FeatureCopy } from "@/app/_components/feature-copy";
import { WindowFrame } from "@/app/_components/window-frame";

const POINTS = [
  "Turn any diagram into a written spec",
  "Rewrite or summarize a section on command",
  "Block-based editing you already know",
] as const;

// Skeleton "text" lines. Widths are fixed fractions so the mock never reflows.
const Line = ({ width }: { width: string }) => (
  <div className="h-2 rounded-full bg-white/6" style={{ width }} />
);

const DocMock = () => {
  return (
    <div
      aria-hidden="true"
      className="relative px-6 pt-6 pb-8 space-y-3 sm:px-8"
    >
      {/* Title */}
      <div className="h-3.5 w-3/5 rounded-md bg-foreground/75" />

      <div className="space-y-2.5 pt-1">
        <Line width="100%" />
        <Line width="94%" />
        <Line width="72%" />
      </div>

      {/* Section heading */}
      <div className="h-3 w-1/4 rounded-md bg-foreground/50 mt-8!" />

      {/* Agent summary callout */}
      <div className="rounded-lg border border-primary/30 bg-primary/10 px-4 py-3.5">
        <p className="flex items-center gap-2 font-mono text-[9px] font-medium tracking-[0.18em] text-primary uppercase">
          <span className="size-1.5 rounded-full bg-primary" />
          Agent summary
        </p>
        <div className="mt-3 space-y-2">
          <div className="h-1.5 w-full rounded-full bg-primary/50" />
          <div className="h-1.5 w-4/5 rounded-full bg-primary/50" />
        </div>
      </div>

      <div className="space-y-2.5 pt-2">
        <Line width="100%" />
        <Line width="78%" />
      </div>

      {/* Cursor */}
      <svg
        viewBox="0 0 16 16"
        className="absolute top-[36%] left-[56%] size-3.5 drop-shadow"
      >
        <path
          d="M2 1.5 L2 12.5 L5 9.8 L7 14 L9 13.1 L7 9 L11 9 Z"
          className="fill-foreground stroke-black/60"
          strokeWidth="0.8"
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};

export const DocsFeature = () => {
  return (
    <article className="grid items-center w-full gap-10 py-4 md:grid-cols-2 md:gap-16">
      <FeatureCopy
        icon={<RiFileTextLine className="size-5" />}
        title="Docs"
        description="A block editor where the agent turns a diagram into a written spec, and rewrites or summarizes sections on command."
        points={POINTS}
      />

      {/* order lives on the wrapper: it's the grid child now, not WindowFrame */}
      <div className="survey-frame md:-order-1">
        <WindowFrame>
          <DocMock />
        </WindowFrame>
      </div>
    </article>
  );
};
