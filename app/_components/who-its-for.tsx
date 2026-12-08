import { RiSquareFill } from "@remixicon/react";

const AUDIENCES = [
  "Product teams",
  "Founders",
  "Solo builders",
  "Design agencies",
  "Consultants",
] as const;

export const WhoItsFor = () => {
  return (
    <section
      aria-label="Who it's for"
      className="w-full border-y border-white/10"
    >
      <div className="flex flex-col items-center max-w-5xl gap-6 px-6 py-8 mx-auto text-center lg:flex-row lg:justify-between lg:gap-5 lg:py-10 lg:text-left">
        <p className="leading-5 uppercase shrink-0 text-muted-foreground text-xs tracking-[0.18em]">
          Built for
        </p>

        <ul className="flex flex-wrap items-center justify-center leading-5 gap-x-5 gap-y-3 text-xs tracking-[0.18em] text-muted-foreground lg:justify-end xl:gap-x-8">
          {AUDIENCES.map((audience) => (
            <li key={audience} className="flex items-center gap-2">
              <RiSquareFill className="rotate-45 size-2 text-primary/70" />
              {audience}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
