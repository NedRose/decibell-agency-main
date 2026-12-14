import { contactInfo } from "@/data/site";

const nav = [
  { href: "#about", label: "Про нас" },
  { href: "#services", label: "Послуги" },
  { href: "#cases", label: "Кейси" },
  { href: "#portfolio", label: "Портфоліо" },
  { href: "#contact", label: "Контакти" },
];

export function SiteFooter() {
  return (
    <footer className="relative border-t border-border bg-white">
      <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2">
            <span className="font-display text-xl font-bold tracking-tight text-foreground">
              DECIBELL <span className="text-primary font-medium">Agency</span>
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-muted-foreground font-medium">
            Digital. Design. Marketing.
          </p>
          <p className="mt-4 max-w-sm text-sm text-muted-foreground">
            Агенція повного циклу послуг з досвідом роботи з клієнтами з України, Казахстану, США та Європи.
          </p>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold text-foreground">
            Навігація
          </h3>
          <ul className="mt-5 space-y-3">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-base font-semibold text-foreground">
            Соціальні мережі
          </h3>
          <ul className="mt-5 space-y-3">
            <li>
              <a
                href={contactInfo.telegram}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Telegram
              </a>
            </li>
            <li>
              <a
                href={contactInfo.instagram}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Instagram
              </a>
            </li>
            <li>
              <a
                href={contactInfo.email}
                className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
              >
                Email
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border bg-surface/50">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-6 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <p className="text-sm font-medium text-muted-foreground">
            © {new Date().getFullYear()} DECIBELL Agency. Усі права захищені.
          </p>
          <div className="flex gap-4 text-sm font-medium">
            <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">Політика конфіденційності</a>
            <a href="#" className="text-muted-foreground transition-colors hover:text-foreground">Умови використання</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
