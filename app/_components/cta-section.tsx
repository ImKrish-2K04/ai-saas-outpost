import { Suspense } from "react";
import Image from "next/image";
import { RiArrowRightLongLine, RiSquareFill } from "@remixicon/react";
import { OnlyAuthBtn } from "@/components/only-auth-button";
import { Button } from "@/components/ui/button";

// Hoisted: no reason to rebuild this string on every render.
const cornerLabel =
  "pointer-events-none absolute z-10 hidden items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-muted-foreground/60 uppercase select-none md:flex";

export const CTASection = () => {
  return (
    <section
      aria-labelledby="cta-heading"
      className="flex items-center justify-center px-6 py-16 mt-8 overflow-hidden topo-bg min-h-80 border-y border-white/10 md:px-10"
    >
      {/* Top left: coordinates */}
      <div
        aria-hidden="true"
        className={`${cornerLabel} top-6 left-6 md:left-10`}
      >
        N 47°36&apos; · W 122°19&apos;
      </div>

      {/* Top right: elevation */}
      <div
        aria-hidden="true"
        className={`${cornerLabel} top-6 right-6 md:right-10`}
      >
        <RiSquareFill className="rotate-45 size-2 text-primary/70" />
        El. 2,418 M
      </div>

      {/* Bottom left: you are here */}
      <div
        aria-hidden="true"
        className={`${cornerLabel} bottom-6 left-6 md:left-10`}
      >
        <span className="flex items-center justify-center border rounded-full size-4 border-primary/60">
          <span className="size-1.5 animate-pulse rounded-full bg-primary" />
        </span>
        You are here
      </div>

      {/* Bottom right: scale bar */}
      <div
        aria-hidden="true"
        className={`${cornerLabel} right-6 bottom-6 md:right-10`}
      >
        0
        <span className="relative h-1.5 w-16 border-x border-b border-current">
          <span className="absolute bottom-0 h-1 border-l border-current left-1/2" />
        </span>
        500 M
      </div>

      <div className="flex flex-col items-center w-full max-w-5xl mx-auto text-center">
        <Image
          src="/icons/icon_192x192.png"
          alt="Outpost logo"
          height={96}
          width={96}
          priority
          className="w-12 h-auto"
        />

        <h2
          id="cta-heading"
          className="mt-7 max-w-2xl text-2xl leading-[1.05] font-semibold tracking-[-0.04em] sm:text-3xl md:text-4xl"
        >
          Give your workspace a collaborator.
        </h2>

        <div className="mt-9">
          <Suspense
            fallback={
              <Button size="lg" className="h-10 px-4" disabled>
                <RiArrowRightLongLine
                  aria-hidden="true"
                  className="size-4 shrink-0"
                  data-icon="inline-start"
                />
                Get started free
              </Button>
            }
          >
            <OnlyAuthBtn text="Get started free" icon={RiArrowRightLongLine} />
          </Suspense>
        </div>
      </div>
    </section>
  );
};
