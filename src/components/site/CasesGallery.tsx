import { useState } from 'react';
import { projects, caseFilters, portfolioLink } from '@/data/site';
import { PortfolioCard } from './PortfolioCard';

export function CasesGallery() {
  const [activeFilter, setActiveFilter] = useState('Усі');
  const [showAll, setShowAll] = useState(false);

  const filteredProjects = activeFilter === 'Усі' 
    ? projects 
    : projects.filter(p => p.category === activeFilter);
    
  const visibleProjects = showAll ? filteredProjects : filteredProjects.slice(0, 12);

  return (
    <div className="w-full">
      {/* Filters */}
      <div className="flex flex-wrap gap-2 mb-10 justify-center">
        <button
          onClick={() => { setActiveFilter('Усі'); setShowAll(false); }}
          className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
            activeFilter === 'Усі'
              ? 'bg-blue-600 text-white'
              : 'bg-white border border-slate-200 text-slate-700 hover:border-blue-600 hover:text-blue-600'
          }`}
        >
          Усі
        </button>
        {caseFilters.map((filter) => (
          <button
            key={filter}
            onClick={() => { setActiveFilter(filter); setShowAll(false); }}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
              activeFilter === filter
                ? 'bg-blue-600 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-blue-600 hover:text-blue-600'
            }`}
          >
            {filter}
          </button>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 transition-all duration-500">
        {visibleProjects.map((project, idx) => (
          <div 
            key={`${project.slug}-${idx}`} 
            className="animate-fade-in-up" 
            style={{ animationDelay: `${idx * 100}ms`, animationFillMode: 'both' }}
          >
            <PortfolioCard project={project} idx={idx} />
          </div>
        ))}
      </div>

      {/* Actions */}
      <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-4">
        {!showAll && filteredProjects.length > 12 && (
          <button
            onClick={() => setShowAll(true)}
            className="px-8 py-3.5 rounded-full border-2 border-slate-200 text-slate-700 font-medium hover:border-blue-600 hover:text-blue-600 transition-colors"
          >
            Показати більше ({filteredProjects.length - 12})
          </button>
        )}
        <a
          href="/works"
          className="px-8 py-3.5 rounded-full bg-slate-900 text-white font-medium hover:bg-blue-600 transition-colors"
        >
          Відкрити сторінку робіт →
        </a>
      </div>
    </div>
  );
}
