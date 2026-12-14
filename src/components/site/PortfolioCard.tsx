import { Project, portfolioLink } from "@/data/site";
import { ArrowUpRight, Globe, Figma, Video, Sparkles, FolderArchive, Layers } from "lucide-react";

interface PortfolioCardProps {
  project: Project;
  idx?: number;
}

export function PortfolioCard({ project, idx }: PortfolioCardProps) {
  const isHttp = project.url && project.url.startsWith("http");
  const isFigma = project.url && project.url.includes("figma.com");
  const url = isHttp ? project.url : project.url ? `https://${project.url}` : portfolioLink;

  // Extract domain for display
  let domainDisplay = "";
  if (isFigma) {
    domainDisplay = "Figma проєкт";
  } else if (project.url) {
    try {
      const parsed = new URL(url!);
      domainDisplay = parsed.hostname.replace(/^www\./, "");
    } catch {
      domainDisplay = project.url;
    }
  } else {
    domainDisplay = "Google Drive";
  }

  const getCategoryBadge = (category: string) => {
    switch (category) {
      case "Web-разработка":
      case "Сайти":
        return {
          icon: <Globe className="w-3 h-3" />,
          color: "bg-blue-50 text-blue-700 border-blue-200",
        };
      case "Дизайн и Графика":
      case "Branding":
        return {
          icon: <Layers className="w-3 h-3" />,
          color: "bg-indigo-50 text-indigo-700 border-indigo-200",
        };
      case "Видео продакшн":
      case "Motion":
      case "YouTube":
        return {
          icon: <Video className="w-3 h-3" />,
          color: "bg-purple-50 text-purple-700 border-purple-200",
        };
      default:
        return {
          icon: <Sparkles className="w-3 h-3" />,
          color: "bg-emerald-50 text-emerald-700 border-emerald-200",
        };
    }
  };

  const badge = getCategoryBadge(project.category);

  return (
    <div className="group flex flex-col h-full bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-500/40 transition-all duration-300 hover:-translate-y-1">
      {/* Visual Top Preview Area */}
      <div 
        className="relative aspect-[16/10] w-full overflow-hidden flex items-center justify-center p-6"
        style={{ background: project.gradient }}
      >
        {/* Subtle grid pattern overlay */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(255,255,255,0.15)_1px,_transparent_1px)] bg-[size:16px_16px] opacity-60" />
        
        {/* Index counter pill */}
        {idx !== undefined && (
          <div className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full bg-black/40 backdrop-blur-md text-[11px] font-mono text-white/90 border border-white/10">
            #{String(idx + 1).padStart(2, "0")}
          </div>
        )}

        {/* Source Badge (top-right) */}
        <div className="absolute top-3 right-3 z-10">
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-white/90 backdrop-blur-md text-slate-800 shadow-sm border border-white/50">
            {isFigma ? (
              <Figma className="w-3 h-3 text-purple-600" />
            ) : project.url ? (
              <Globe className="w-3 h-3 text-blue-600" />
            ) : (
              <FolderArchive className="w-3 h-3 text-slate-600" />
            )}
            <span className="truncate max-w-[120px]">{domainDisplay}</span>
          </span>
        </div>

        {/* Center Graphic / Typography representation */}
        <div className="relative z-10 text-center transform transition-transform duration-500 group-hover:scale-105">
          <p className="text-white font-display text-2xl sm:text-3xl font-bold tracking-tight drop-shadow-md">
            {project.name}
          </p>
          <p className="mt-1 text-white/80 text-xs tracking-wider uppercase font-medium">
            {project.category}
          </p>
        </div>

        {/* Glass hover reveal effect */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-white">
            Відкрити кейс <ArrowUpRight className="w-3.5 h-3.5" />
          </span>
        </div>
      </div>

      {/* Info Bottom Area */}
      <div className="flex flex-col flex-1 justify-between p-5 bg-white">
        <div>
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border ${badge.color}`}>
              {badge.icon}
              {project.category}
            </span>
            {project.slug && (
              <span className="text-[11px] text-slate-400 font-mono">
                id: {project.slug}
              </span>
            )}
          </div>
          
          <h3 className="font-display text-lg font-bold text-slate-900 group-hover:text-blue-600 transition-colors line-clamp-1">
            {project.name}
          </h3>
        </div>

        <div className="mt-4 pt-4 border-t border-slate-100 flex items-center justify-between text-sm">
          <span className="text-xs text-slate-500 truncate max-w-[180px]">
            {domainDisplay}
          </span>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-blue-600 hover:text-blue-700 transition-colors group/link"
            onClick={(e) => e.stopPropagation()}
          >
            <span>Переглянути</span>
            <ArrowUpRight className="w-3.5 h-3.5 transform group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" />
          </a>
        </div>
      </div>
    </div>
  );
}
