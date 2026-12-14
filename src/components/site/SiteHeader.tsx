import { useState, useEffect } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ContactModal } from "./ContactModal";

const nav = [
  { href: "/", label: "Головна", isRouter: true },
  { href: "/works", label: "Роботи", isRouter: true, highlight: true },
  { href: "/#services", label: "Послуги", isRouter: false },
  { href: "/#about", label: "Про нас", isRouter: false },
  { href: "/#contact", label: "Контакти", isRouter: false },
];

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled ? "border-b border-border bg-white/90 backdrop-blur-xl shadow-sm" : "bg-white/80 md:bg-transparent backdrop-blur-md md:backdrop-blur-none"
      }`}
    >
      <div className="mx-auto grid max-w-7xl grid-cols-[auto_1fr_auto] items-center gap-4 px-5 py-4 sm:px-8">
        <Link to="/" className="flex items-center gap-2" onClick={() => window.scrollTo(0, 0)}>
          <span className="font-display text-xl font-bold tracking-tight text-foreground">
            DECIBELL <span className="text-primary font-medium">Agency</span>
          </span>
        </Link>

        <div className="flex justify-center">
          <nav className="hidden items-center gap-1 md:flex">
            {nav.map((item) => {
              const isActive = item.isRouter && pathname === item.href;
              const linkClasses = `rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                isActive
                  ? "bg-blue-50 text-blue-600 font-semibold"
                  : item.highlight
                  ? "text-blue-600 hover:text-blue-700 hover:bg-blue-50/50"
                  : "text-muted-foreground hover:text-foreground hover:bg-surface"
              }`;

              if (item.isRouter) {
                return (
                  <Link key={item.label} to={item.href} className={linkClasses}>
                    {item.label}
                  </Link>
                );
              }

              return (
                <a key={item.label} href={item.href} className={linkClasses}>
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
        
        <div className="hidden md:flex justify-end">
          <ContactModal>
            <button className="rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/25 hover:-translate-y-0.5">
              Написати мені
            </button>
          </ContactModal>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          aria-expanded={open}
          className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-border text-foreground hover:bg-surface md:hidden ml-auto"
        >
          <span className="text-lg leading-none">{open ? "×" : "≡"}</span>
        </button>
      </div>

      {open ? (
        <div className="border-t border-border bg-white/95 px-5 py-4 backdrop-blur-xl md:hidden shadow-lg absolute w-full left-0">
          <nav className="flex flex-col gap-1">
            {nav.map((item) => {
              const isActive = item.isRouter && pathname === item.href;
              const linkClasses = `rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                isActive ? "bg-blue-50 text-blue-600 font-semibold" : "text-foreground hover:bg-surface"
              }`;

              if (item.isRouter) {
                return (
                  <Link
                    key={item.label}
                    to={item.href}
                    onClick={() => setOpen(false)}
                    className={linkClasses}
                  >
                    {item.label}
                  </Link>
                );
              }

              return (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={linkClasses}
                >
                  {item.label}
                </a>
              );
            })}
            <div className="mt-4 pt-4 border-t border-border">
              <ContactModal>
                <button 
                  onClick={() => setOpen(false)}
                  className="w-full rounded-xl bg-primary px-5 py-3 text-sm font-medium text-white transition-all"
                >
                  Написати мені
                </button>
              </ContactModal>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
