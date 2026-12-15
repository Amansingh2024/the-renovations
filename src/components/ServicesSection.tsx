import React from 'react';
import {
  CheckCircle2,
  ArrowUpRight,
  School,
  Building,
  FlaskConical,
  Armchair,
  Trees,
  Compass,
  Clock,
} from 'lucide-react';
import { SERVICES, ServiceId } from '../data/renovationData';

interface ServicesSectionProps {
  onSelectServiceForBudget: (serviceTitle: string) => void;
}

const SERVICE_ICONS: Record<ServiceId, React.ElementType> = {
  classroom_renovation: School,
  building_construction: Building,
  modern_labs: FlaskConical,
  interior_designing: Armchair,
  outdoor_infrastructure: Trees,
  architectural_planning: Compass,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  onSelectServiceForBudget,
}) => {
  return (
    <section id="services" className="bg-[#F5F7FA]/65 py-16 backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full bg-[#142B49] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F28C28]">
              End-to-End School Solutions
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#142B49] sm:text-4xl">
              Our Specialized School Infrastructure Services
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600 sm:text-base">
              No rigid package pricing—every service below is engineered and scaled around your
              school’s vision and sanctioned budget.
            </p>
          </div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#263B35]">
            Custom Budget Projects • Turnkey Delivery
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((srv) => {
            const Icon = SERVICE_ICONS[srv.id];
            return (
              <div
                key={srv.id}
                className="group flex flex-col justify-between overflow-hidden rounded-3xl border border-[#142B49]/10 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F28C28] hover:shadow-2xl"
              >
                <div>
                  {/* Architectural Image Header with Hover Zoom */}
                  <div className="relative h-44 w-full overflow-hidden bg-[#142B49]">
                    <img
                      src={srv.image}
                      alt={srv.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#142B49]/85 via-[#142B49]/20 to-transparent" />
                    <div className="absolute inset-x-4 bottom-3 flex items-center justify-between text-white">
                      <span className="font-display text-2xl font-extrabold text-[#F28C28]">
                        {srv.number}.
                      </span>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-white backdrop-blur-md transition-colors duration-300 group-hover:bg-[#F28C28]">
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                  </div>

                  <div className="p-6 pb-0">
                    <h3 className="text-xl font-bold text-[#142B49] transition-colors group-hover:text-[#F28C28]">
                      {srv.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{srv.subtitle}</p>

                    <ul className="mt-4 space-y-2 border-t border-slate-100 pt-4">
                      {srv.items.map((item) => (
                        <li
                          key={item}
                          className="flex items-center gap-2 text-sm font-medium text-[#142B49]"
                        >
                          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#263B35]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="m-6 mt-5 flex items-center justify-between border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                    <Clock className="h-3.5 w-3.5 text-[#F28C28]" />
                    <span>{srv.typicalDuration} • Custom Budget</span>
                  </div>

                  <button
                    onClick={() => onSelectServiceForBudget(srv.title)}
                    className="inline-flex items-center gap-1 rounded-xl bg-[#142B49] px-3.5 py-2 text-xs font-bold text-white transition-all duration-300 hover:bg-[#F28C28] hover:shadow-md cursor-pointer"
                  >
                    Plan This
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
