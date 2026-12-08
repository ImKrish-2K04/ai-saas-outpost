import { CanvasFeature } from "@/app/_components/canvas-feature";
import { DocsFeature } from "@/app/_components/docs-feature";
import { TeamBoardFeature } from "@/app/_components/team-board-feature";

export const ProductSection = () => {
  return (
    <div className="mx-auto w-full max-w-5xl space-y-16 px-4 pb-16 sm:px-6">
      <CanvasFeature />
      <DocsFeature />
      <TeamBoardFeature />
    </div>
  );
};
