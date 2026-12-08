const STEPS = [
  {
    title: "Describe what you need",
    description:
      "Just say “Map out our onboarding flow.” Plain language, no diagramming syntax to learn. Or just talk: voice input works too.",
  },
  {
    title: "Watch the agent draw",
    description:
      "Shapes appear one by one as the agent works, the same way a teammate would draw over a call.",
  },
  {
    title: "Keep iterating together",
    description:
      "Ask for changes, pull it into a doc, or bring in your team. Same agent, same context.",
  },
] as const;

export const HowItWorksSection = () => {
  return (
    <section
      aria-label="How it works"
      className="w-full max-w-5xl px-4 py-10 pb-20 mx-auto sm:px-6"
    >
      {/* A real sequence, so an ordered list and numbered markers are earned here. */}
      <ol className="grid gap-8 md:grid-cols-3 md:gap-10">
        {STEPS.map((step, index) => (
          <li key={step.title}>
            <div className="flex items-center gap-3">
              <span
                aria-hidden="true"
                className="flex size-6 shrink-0 items-center justify-center rounded-full border border-primary/60 font-mono text-[10px] font-medium text-primary"
              >
                {String(index + 1).padStart(2, "0")}
              </span>
              <span
                aria-hidden="true"
                className="flex-1 border-t border-dashed border-primary/30"
              />
            </div>

            <h3 className="mt-6 text-lg font-semibold tracking-tight text-foreground">
              {step.title}
            </h3>

            <p className="mt-3 max-w-xs text-[15px] leading-relaxed wrap-break-word text-muted-foreground">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </section>
  );
};
