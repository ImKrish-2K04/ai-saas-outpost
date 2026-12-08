import type { ReactNode } from "react";

type WindowFrameProps = {
  children: ReactNode;
  className?: string;
};

/**
 * Fake app window: three-dot title bar + dark body.
 * Purely decorative, so it's hidden from assistive tech by default.
 * Pass role="img" + aria-label on the child content if it carries meaning.
 */
export const WindowFrame = ({ children, className = "" }: WindowFrameProps) => {
  return (
    <div
      className={`w-full overflow-hidden border border-white/10 bg-card shadow-2xl shadow-black/30 ${className}`}
    >
      <div
        aria-hidden="true"
        className="flex items-center gap-1.5 border-b border-white/10 px-4 py-3"
      >
        <span className="rounded-full size-2 bg-white/15" />
        <span className="rounded-full size-2 bg-white/15" />
        <span className="rounded-full size-2 bg-white/15" />
      </div>
      {children}
    </div>
  );
};
