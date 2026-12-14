import * as React from "react";
import { clients } from "@/data/site";

export function ClientsMarquee() {
  return (
    <div className="w-full overflow-hidden bg-slate-50 py-12 border-y border-slate-200">
      <div className="flex w-[200%] gap-12 group">
        <div className="flex min-w-full shrink-0 animate-marquee items-center justify-around gap-12 group-hover:[animation-play-state:paused]">
          {clients.map((client, i) => (
            <div key={i} className="flex flex-col items-center justify-center min-w-[200px] text-center">
              {client.image ? (
                <div className="h-16 mb-3 flex items-center justify-center">
                  <img src={client.image} alt={client.name} className="h-full object-contain object-center rounded-md max-w-[120px]" />
                </div>
              ) : null}
              <h3 className="text-xl font-bold font-['Space_Grotesk'] text-slate-900">{client.name}</h3>
              <p className="text-sm text-slate-500 mt-1">{client.description}</p>
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="flex min-w-full shrink-0 animate-marquee items-center justify-around gap-12 group-hover:[animation-play-state:paused]">
          {clients.map((client, i) => (
            <div key={i} className="flex flex-col items-center justify-center min-w-[200px] text-center">
              <h3 className="text-2xl font-bold font-['Space_Grotesk'] text-slate-900">{client.name}</h3>
              <p className="text-sm text-slate-500 mt-1">{client.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
