import { RiPenNibLine } from "@remixicon/react";
import { FeatureCopy } from "@/app/_components/feature-copy";
import { WindowFrame } from "@/app/_components/window-frame";

const POINTS = [
  "Watch diagrams build up shape by shape",
  "Ask for a change and the agent edits in place",
  "Flowcharts, ERDs, architecture and org charts",
] as const;

// Shared SVG styling so every node reads as one family.
const node = "fill-white/[0.02] stroke-white/20";
const label = "fill-foreground/80 font-mono text-[11px]";
const line = "stroke-muted-foreground/60";

const Flowchart = () => {
  return (
    <svg
      viewBox="0 0 400 250"
      role="img"
      aria-label="Flowchart: a request is checked for authentication, then either loads the workspace or redirects to sign in"
      className="block w-full h-auto"
    >
      <defs>
        <marker
          id="canvas-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="6"
          markerHeight="6"
          orient="auto-start-reverse"
        >
          <path d="M0 0 L10 5 L0 10 z" className="fill-muted-foreground/70" />
        </marker>
      </defs>

      {/* Request → Authed? */}
      <line
        x1="200"
        y1="62"
        x2="200"
        y2="86"
        className={line}
        strokeWidth="1.25"
        markerEnd="url(#canvas-arrow)"
      />

      {/* Authed? → junction */}
      <line
        x1="200"
        y1="125"
        x2="200"
        y2="152"
        className={line}
        strokeWidth="1.25"
      />

      {/* Junction → branches */}
      <line
        x1="200"
        y1="152"
        x2="112"
        y2="186"
        className={line}
        strokeWidth="1.25"
        markerEnd="url(#canvas-arrow)"
      />
      <line
        x1="200"
        y1="152"
        x2="290"
        y2="186"
        className={line}
        strokeWidth="1.25"
        markerEnd="url(#canvas-arrow)"
      />

      {/* Branch labels */}
      <text
        x="152"
        y="154"
        textAnchor="middle"
        className="fill-muted-foreground/70 font-mono text-[10px]"
      >
        yes
      </text>
      <text
        x="248"
        y="154"
        textAnchor="middle"
        className="fill-muted-foreground/70 font-mono text-[10px]"
      >
        no
      </text>

      {/* Request (the one amber node) */}
      <rect
        x="142"
        y="28"
        width="116"
        height="34"
        rx="17"
        className="fill-primary/10 stroke-primary/80"
        strokeWidth="1.5"
      />
      <text
        x="200"
        y="45.5"
        textAnchor="middle"
        dominantBaseline="central"
        className={label}
      >
        Request
      </text>

      {/* Authed? */}
      <polygon
        points="200,86 252,105.5 200,125 148,105.5"
        className={node}
        strokeWidth="1.25"
      />
      <text
        x="200"
        y="106"
        textAnchor="middle"
        dominantBaseline="central"
        className={label}
      >
        Authed?
      </text>

      {/* Load workspace */}
      <rect
        x="40"
        y="188"
        width="144"
        height="36"
        rx="10"
        className={node}
        strokeWidth="1.25"
      />
      <text
        x="112"
        y="206.5"
        textAnchor="middle"
        dominantBaseline="central"
        className={label}
      >
        Load workspace
      </text>

      {/* Redirect to sign in */}
      <rect
        x="206"
        y="188"
        width="168"
        height="36"
        rx="10"
        className={node}
        strokeWidth="1.25"
      />
      <text
        x="290"
        y="206.5"
        textAnchor="middle"
        dominantBaseline="central"
        className={label}
      >
        Redirect to sign in
      </text>
    </svg>
  );
};

export const CanvasFeature = () => {
  return (
    <article className="grid items-center w-full gap-10 py-4 md:grid-cols-2 md:gap-16">
      <FeatureCopy
        icon={<RiPenNibLine className="size-5" />}
        title="Canvas"
        description="An infinite whiteboard where the agent draws flowcharts, ERDs, architecture diagrams and org charts shape by shape, and edits them in place when you ask."
        points={POINTS}
      />

      <div className="survey-frame">
        <WindowFrame>
          <div className="px-4 pt-6 pb-8 sm:px-8">
            <Flowchart />
          </div>
        </WindowFrame>
      </div>
    </article>
  );
};
