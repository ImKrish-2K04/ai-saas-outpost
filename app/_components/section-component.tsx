import { SectionProps } from "@/lib/global-types";
import { RiSquareLine } from "@remixicon/react";

export const SectionComponent = ({
  data,
  id,
}: {
  data: SectionProps;
  id?: string;
}) => {
  const { indexNumber, indexTitle, heading, description } = data;

  return (
    <div
      id={id}
      className="flex flex-col items-center w-full max-w-5xl px-4 pt-16 pb-8 mx-auto scroll-mt-20 sm:px-6"
    >
      <div className="w-full max-w-xl space-y-4 text-center">
        {/* index */}
        <div className="flex flex-wrap items-center justify-center font-mono text-xs font-medium tracking-widest gap-x-2 gap-y-1 text-primary">
          <RiSquareLine
            className="size-2.5 shrink-0 rotate-45"
            aria-hidden="true"
          />
          <span>{indexNumber}</span>
          <span aria-hidden="true" className="opacity-60">
            ·
          </span>
          <span className="uppercase">{indexTitle}</span>
        </div>

        {/* heading */}
        <h2 className="text-balance wrap-break-word text-3xl font-semibold leading-[1.1] tracking-tight text-foreground sm:text-4xl">
          {heading}
        </h2>

        {/* description */}
        {description && (
          <p className="text-base leading-relaxed wrap-break-word text-muted-foreground">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};
