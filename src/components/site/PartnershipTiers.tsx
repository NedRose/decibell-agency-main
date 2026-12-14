import { partnershipTiers } from '@/data/site';

export function PartnershipTiers() {
  return (
    <div className="w-full">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {partnershipTiers.map((tier, idx) => {
          const isLast = idx === partnershipTiers.length - 1;
          
          return (
            <div
              key={idx}
              className={`p-8 rounded-2xl border transition-all duration-300 group ${
                isLast
                  ? 'bg-blue-600 border-blue-600 text-white shadow-lg shadow-blue-600/20 hover:-translate-y-2'
                  : 'bg-white border-slate-200 text-slate-900 shadow-sm hover:border-blue-600 hover:shadow-md hover:-translate-y-2'
              }`}
            >
              <div className="flex flex-col h-full justify-center text-center md:text-left md:justify-between">
                <div className={`text-5xl font-display font-bold mb-4 ${isLast ? 'text-white' : 'text-blue-600'}`}>
                  {tier.percent}
                </div>
                <div className={`text-lg font-medium ${isLast ? 'text-blue-50' : 'text-slate-600'}`}>
                  {tier.range}
                </div>
              </div>
            </div>
          );
        })}
      </div>
      
      <div className="text-center">
        <p className="inline-block text-xl md:text-2xl font-bold text-slate-900 bg-white px-8 py-4 rounded-full border border-slate-200 shadow-sm">
          Ми платимо % <span className="text-blue-600">пожиттєво.</span>
        </p>
      </div>
    </div>
  );
}
