import { Suspense } from "react";
import { RiSquareFill } from "@remixicon/react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { OnlyAuthBtn } from "@/components/only-auth-button";

const cornerLabel =
  "pointer-events-none absolute z-10 hidden items-center gap-2 font-mono text-[10px] tracking-[0.2em] text-muted-foreground/60 uppercase select-none md:flex";

export const HeroSection = () => {
  return (
    <section className="topo-bg relative flex min-h-[calc(100svh-4.5rem)] items-center justify-center overflow-hidden px-6 py-20 md:px-10">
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
        <p className="mb-7 inline-flex items-center gap-2 font-mono text-xs font-medium tracking-[0.18em] text-primary uppercase">
          <RiSquareFill aria-hidden="true" className="size-2.5 rotate-45" />
          Early access
        </p>

        <h1 className="max-w-5xl text-5xl leading-[0.98] font-semibold tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-8xl">
          An <span className="text-primary">outpost</span> for whatever
          you&apos;re building
        </h1>

        <p className="max-w-2xl text-base leading-7 mt-7 text-muted-foreground sm:text-lg sm:leading-8">
          A shared workspace where an AI agent writes and draws alongside you
          and your team, live. Docs and Canvases, in one place.
        </p>

        <div className="flex flex-col items-center gap-3 mt-9 sm:flex-row">
          <Suspense
            fallback={
              <Button size="lg" className="h-10 px-4" disabled>
                Start building free
              </Button>
            }
          >
            <OnlyAuthBtn text="Start building free" />
          </Suspense>
          <Button asChild size="lg" variant="outline" className="h-10 px-4">
            <Link href="#how-it-works">See how it works</Link>
          </Button>
        </div>

        <div className="w-full max-w-5xl mx-auto mt-12 survey-frame scroll-tilt">
          <div className="overflow-hidden border shadow-2xl rounded-2xl border-white/10 bg-card shadow-black/30">
            <video
              aria-hidden="true"
              autoPlay
              muted
              loop
              playsInline
              poster="/videos/architecture%20poster.png"
              preload="metadata"
              className="block object-cover w-full aspect-video"
            >
              <source src="/videos/hero.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
      </div>
    </section>
  );
};
