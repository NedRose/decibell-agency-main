import { useEffect, useState } from "react";

/**
 * Premium loading screen shown briefly on first paint of the app shell.
 */
export function LoadingScreen() {
  const [done, setDone] = useState(false);

  useEffect(() => {
    const t = window.setTimeout(() => setDone(true), 900);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div
      aria-hidden={done}
      className="pointer-events-none fixed inset-0 z-[100] grid place-items-center bg-background transition-opacity duration-700"
      style={{ opacity: done ? 0 : 1, visibility: done ? "hidden" : "visible" }}
    >
      <div className="flex flex-col items-center gap-6">
        <span className="grid h-14 w-14 animate-pulse place-items-center rounded-2xl bg-gradient-accent font-display text-xl font-bold text-primary-foreground">
          N
        </span>
        <div className="h-px w-40 overflow-hidden bg-border">
          <div
            className="h-full w-1/3 bg-gradient-accent"
            style={{ animation: "marquee 1.1s ease-in-out infinite" }}
          />
        </div>
      </div>
    </div>
  );
}
