import { RiLayoutColumnLine } from "@remixicon/react";
import { FeatureCopy } from "@/app/_components/feature-copy";
import { WindowFrame } from "@/app/_components/window-frame";

const POINTS = [
  "Every workspace in your org, in one view",
  "Live cursors show who is working where",
  "Jump into a teammate's workspace together",
] as const;

type Status = "planning" | "in-progress" | "in-review" | "done";

type Card = {
  title: string;
  /** Teammate currently hovering this card. */
  cursor?: string;
};

type Column = {
  id: Status;
  label: string;
  cards: readonly Card[];
};

// The same four states as the real kanban board in the app.
const COLUMNS: readonly Column[] = [
  {
    id: "planning",
    label: "Planning",
    cards: [
      { title: "Onboarding flow" },
      { title: "Billing ERD", cursor: "Maya" },
    ],
  },
  {
    id: "in-progress",
    label: "In progress",
    cards: [
      { title: "API architecture" },
      { title: "Org chart", cursor: "Dev" },
    ],
  },
  {
    id: "in-review",
    label: "In review",
    cards: [{ title: "Launch spec" }],
  },
  {
    id: "done",
    label: "Done",
    cards: [
      { title: "Brand brief" },
      { title: "Auth flow" },
      { title: "Pricing page" },
    ],
  },
];

const LiveCursor = ({ name }: { name: string }) => (
  <span className="absolute z-10 flex items-start pointer-events-none -right-1 -bottom-3">
    <svg viewBox="0 0 16 16" className="size-3 -mr-0.5 drop-shadow">
      <path
        d="M2 1.5 L2 12.5 L5 9.8 L7 14 L9 13.1 L7 9 L11 9 Z"
        className="fill-primary stroke-black/50"
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
    </svg>
    <span className="mt-2 rounded-lg bg-primary px-1.5 py-0.5 font-mono text-[9px] leading-none font-medium text-primary-foreground">
      {name}
    </span>
  </span>
);

const Board = () => {
  return (
    <div
      role="img"
      aria-label="Kanban board with four columns: planning, in progress, in review and done, with teammates' live cursors on two cards"
      className="grid grid-cols-4 gap-2 p-3 sm:gap-2.5 sm:p-4"
    >
      {COLUMNS.map((column) => (
        <div
          key={column.id}
          className="min-h-56 rounded-lg border border-white/5 bg-white/2 p-1.5 sm:min-h-64"
        >
          <p className="truncate px-1 pt-0.5 pb-2 font-mono text-[8px] tracking-[0.12em] text-muted-foreground uppercase sm:text-[9px]">
            {column.label}
          </p>

          <div className="space-y-1.5">
            {column.cards.map((card) => (
              <div
                key={card.title}
                className="relative rounded-md border border-white/10 bg-white/4 px-2 py-2"
              >
                <div className="flex items-center justify-between gap-1">
                  <p className="text-[9px] leading-tight font-medium text-foreground/90 sm:text-[10px]">
                    {card.title}
                  </p>
                </div>
                <div className="mt-2 h-1 w-3/4 rounded-full bg-white/8" />
                {card.cursor ? <LiveCursor name={card.cursor} /> : null}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export const TeamBoardFeature = () => {
  return (
    <article className="grid items-center w-full gap-10 py-4 md:grid-cols-2 md:gap-16">
      <FeatureCopy
        icon={<RiLayoutColumnLine className="size-5" />}
        title="Team board"
        description="A kanban board of every workspace in your org, with live cursors so teammates can jump in together."
        points={POINTS}
      />

      {/* survey-frame draws the amber corner ticks, matching the hero video */}
      <div className="survey-frame">
        <WindowFrame>
          <Board />
        </WindowFrame>
      </div>
    </article>
  );
};
