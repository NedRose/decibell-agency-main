import { useState } from 'react';
import { serviceCategories } from '@/data/site';

export function ServicesGrid() {
  const [activeCategory, setActiveCategory] = useState(serviceCategories[0]?.id || 'design');

  const activeData = serviceCategories.find(c => c.id === activeCategory);

  return (
    <div className="w-full">
      {/* Tabs */}
      <div className="flex flex-wrap gap-2 mb-8">
        {serviceCategories.map((category) => (
          <button
            key={category.id}
            onClick={() => setActiveCategory(category.id)}
            className={`px-5 py-2.5 rounded-full text-sm font-medium transition-colors ${
              activeCategory === category.id
                ? 'bg-blue-600 text-white'
                : 'bg-white border border-slate-200 text-slate-700 hover:border-blue-600 hover:text-blue-600'
            }`}
          >
            {category.title}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start min-h-[300px]">
        {/* Service items */}
        <div className="md:col-span-2 transition-all duration-300 ease-in-out opacity-100 translate-y-0">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {activeData?.items.map((item, idx) => (
              <div key={idx} className="flex items-center space-x-3 text-slate-700 p-4 rounded-xl border border-slate-100 bg-white shadow-sm hover:border-blue-200 transition-colors">
                <span className="w-2 h-2 rounded-full bg-blue-600 flex-shrink-0"></span>
                <span className="font-medium text-sm">{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Highlight Card */}
        <div className="bg-slate-50 border border-slate-200 rounded-2xl p-8 flex flex-col justify-center sticky top-24">
          <h3 className="font-display text-2xl font-bold text-slate-900 mb-4">
            150+ відібраних спеціалістів
          </h3>
          <p className="text-slate-500 leading-relaxed">
            У нашій команді понад 150 фахівців, які пройшли відбір, тестові завдання та навчання.
          </p>
        </div>
      </div>
    </div>
  );
}
