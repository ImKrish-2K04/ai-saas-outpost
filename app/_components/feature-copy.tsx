import { RiCheckLine } from "@remixicon/react";
import type { ReactNode } from "react";

type FeatureCopyProps = {
  icon: ReactNode;
  title: string;
  description: string;
  points: readonly string[];
};

/** Text side of a feature row: icon tile, title, blurb, amber-check list. */
export const FeatureCopy = ({
  icon,
  title,
  description,
  points,
}: FeatureCopyProps) => {
  return (
    <div className="flex flex-col items-start">
      <div
        aria-hidden="true"
        className="flex items-center justify-center border size-10 rounded-xl border-primary/40 bg-primary/10 text-primary"
      >
        {icon}
      </div>

      <h3 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
        {title}
      </h3>

      <p className="max-w-md mt-3 text-sm leading-relaxed wrap-break-word text-muted-foreground">
        {description}
      </p>

      <ul className="mt-5 space-y-3">
        {points.map((point) => (
          <li
            key={point}
            className="flex items-start gap-3 text-sm leading-5 text-foreground/80"
          >
            <RiCheckLine
              aria-hidden="true"
              className="mt-px size-4 shrink-0 text-primary"
            />
            {point}
          </li>
        ))}
      </ul>
    </div>
  );
};
