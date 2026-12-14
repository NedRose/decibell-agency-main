import { useState, useMemo } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { projects, caseFilters, portfolioLink, ProjectCategory } from "@/data/site";
import { PortfolioCard } from "@/components/site/PortfolioCard";
import { ContactModal } from "@/components/site/ContactModal";
import { Search, ArrowLeft, ExternalLink, Sparkles, SlidersHorizontal } from "lucide-react";

export const Route = createFileRoute("/works")({
  head: () => ({
    meta: [
      { title: "Наші роботи — DECIBELL Agency" },
      {
        name: "description",
        content:
          "Повне портфоліо та список проєктів DECIBELL Agency: сайти під ключ, брендинг, дизайн, відеомонтаж та маркетинг.",
      },
    ],
  }),
  component: WorksPage,
});

function WorksPage() {
  const [activeFilter, setActiveFilter] = useState<string>("Усі");
  const [searchQuery, setSearchQuery] = useState<string>("");

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts: Record<string, number> = { "Усі": projects.length };
    projects.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });
    return counts;
  }, []);

  // Filtered projects
  const filteredProjects = useMemo(() => {
    return projects.filter((p) => {
      const matchesCategory = activeFilter === "Усі" || p.category === activeFilter;
      const matchesSearch =
        searchQuery.trim() === "" ||
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (p.url && p.url.toLowerCase().includes(searchQuery.toLowerCase())) ||
        p.slug.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-slate-50/50 pb-28">
      {/* Top Header Section */}
      <section className="relative pt-12 pb-14 border-b border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-5 sm:px-8">
          {/* Breadcrumb / Back */}
          <div className="mb-8">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm font-medium text-slate-500 hover:text-blue-600 transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 transform group-hover:-translate-x-1 transition-transform" />
              <span>Повернутися на головну</span>
            </Link>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div className="max-w-3xl">
              <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-blue-50 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-blue-700 mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                Портфоліо DECIBELL
              </span>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-slate-900">
                Наші роботи
              </h1>
              <p className="mt-4 text-lg text-slate-600 leading-relaxed">
                Повна вітрина реалізованих проєктів: веб-сайти, брендинг, презентації, відеомонтаж та таргетовані креативи.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <a
                href={portfolioLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-slate-200 bg-white text-sm font-semibold text-slate-700 hover:border-blue-600 hover:text-blue-600 transition-colors shadow-sm"
              >
                <span>Google Drive архів</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <ContactModal>
                <button className="px-6 py-3 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors shadow-sm">
                  Замовити проєкт
                </button>
              </ContactModal>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Area with Filters & Search */}
      <div className="mx-auto max-w-7xl px-5 sm:px-8 mt-10">
        {/* Controls Bar: Filters & Search */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8 bg-white p-4 sm:p-5 rounded-2xl border border-slate-200/80 shadow-sm">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            <button
              onClick={() => setActiveFilter("Усі")}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all shrink-0 ${
                activeFilter === "Усі"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
              }`}
            >
              Усі <span className="ml-1 opacity-75 text-xs font-mono">({categoryCounts["Усі"] || projects.length})</span>
            </button>
            {caseFilters.map((category) => (
              <button
                key={category}
                onClick={() => setActiveFilter(category)}
                className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all shrink-0 ${
                  activeFilter === category
                    ? "bg-blue-600 text-white shadow-sm"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                }`}
              >
                {category}
                <span className="ml-1 opacity-75 text-xs font-mono">
                  ({categoryCounts[category] || 0})
                </span>
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Пошук роботи чи сайту..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl bg-slate-50 border border-slate-200 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-600 focus:bg-white transition-colors"
            />
          </div>
        </div>

        {/* Info Helper Note for review */}
        <div className="mb-8 p-4 rounded-xl border border-blue-100 bg-blue-50/70 text-blue-900 text-xs sm:text-sm flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5">
            <span className="font-semibold text-blue-600">💡 Порада для редагування:</span>
            <span>Кожен проєкт має номер (напр. #01) та id. Ви можете прямо написати: «Прибери #04» або «Додай новий сайт», і ми відразу змінимо список.</span>
          </div>
          <span className="text-xs font-mono font-medium text-blue-700 shrink-0">
            Знайдено: {filteredProjects.length}
          </span>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((project, idx) => (
              <PortfolioCard
                key={`${project.slug}-${idx}`}
                project={project}
                idx={idx}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white rounded-2xl border border-slate-200/80 p-8">
            <p className="text-lg font-semibold text-slate-800">
              Нічого не знайдено
            </p>
            <p className="text-sm text-slate-500 mt-2">
              За вашим запитом «{searchQuery}» немає робіт у категорії «{activeFilter}».
            </p>
            <button
              onClick={() => {
                setActiveFilter("Усі");
                setSearchQuery("");
              }}
              className="mt-6 px-6 py-2.5 rounded-full bg-blue-600 text-white text-sm font-semibold hover:bg-blue-700 transition-colors"
            >
              Скинути фільтри
            </button>
          </div>
        )}

        {/* Bottom CTA Banner */}
        <div className="mt-16 rounded-3xl bg-slate-900 text-white p-8 sm:p-12 relative overflow-hidden text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-8">
          <div className="relative z-10 max-w-xl">
            <h2 className="font-display text-2xl sm:text-3xl font-bold">
              Потрібно більше прикладів?
            </h2>
            <p className="mt-3 text-slate-300 text-sm sm:text-base leading-relaxed">
              Значна частина наших клієнтських робіт знаходиться під NDA. Ми можемо надіслати вам індивідуальну добірку кейсів під вашу нішу.
            </p>
          </div>

          <div className="relative z-10 flex flex-wrap items-center gap-4 shrink-0">
            <a
              href={portfolioLink}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full bg-white/10 hover:bg-white/20 border border-white/20 text-white text-sm font-semibold transition-colors"
            >
              Google Drive архів ↗
            </a>
            <ContactModal>
              <button className="px-6 py-3.5 rounded-full bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold transition-colors shadow-lg shadow-blue-500/30">
                Обговорити проєкт
              </button>
            </ContactModal>
          </div>
        </div>
      </div>
    </div>
  );
}
