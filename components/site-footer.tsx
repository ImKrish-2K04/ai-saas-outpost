export const SiteFooter = () => {
  return (
    <footer className="w-full">
      <div className="flex flex-col items-center w-full max-w-5xl gap-4 px-4 py-6 mx-auto text-center sm:px-6">
        <p className="text-sm leading-6 text-muted-foreground">
          <span className="font-semibold tracking-tight font-heading text-foreground">
            Outpost
          </span>{" "}
          is made by <span className="font-medium text-foreground">Krsna</span>{" "}
          with love{" "}
          <span
            role="img"
            aria-label="heart"
            className="inline-block motion-safe:animate-pulse"
          >
            ❤️
          </span>
        </p>
      </div>
    </footer>
  );
};
