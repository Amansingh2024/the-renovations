import React from 'react';
import { CheckCircle2, ArrowRight, ShieldCheck } from 'lucide-react';
import {
  BRAND,
  INSTITUTION_SOLUTIONS,
  PROCESS_STEPS,
} from '../data/renovationData';

interface ProcessAndSolutionsProps {
  onGoToPlanner: () => void;
}

export const ProcessAndSolutions: React.FC<ProcessAndSolutionsProps> = ({ onGoToPlanner }) => {
  return (
    <>
      {/* Specialized School Solutions */}
      <section id="solutions" className="bg-white/55 py-16 backdrop-blur-[2px]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 max-w-3xl">
            <span className="inline-block rounded-full bg-[#142B49]/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#142B49]">
              School Solutions
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#142B49] sm:text-4xl">
              Tailored Infrastructure for Every Educational Institution
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              {BRAND.visionStatement} Whether you run a primary school, K-12 campus, college, or
              coaching hub, we engineer solutions around your exact needs.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {INSTITUTION_SOLUTIONS.map((sol) => (
              <div
                key={sol.title}
                className="group flex flex-col justify-between rounded-3xl border border-[#142B49]/12 bg-[#F5F7FA] p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F28C28] hover:bg-white hover:shadow-xl"
              >
                <div>
                  <span className="inline-block rounded-lg bg-[#F28C28]/15 px-2.5 py-1 text-[11px] font-bold text-[#F28C28] transition-colors group-hover:bg-[#F28C28] group-hover:text-white">
                    {sol.tag}
                  </span>
                  <h3 className="mt-3 text-lg font-bold text-[#142B49]">{sol.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-600">{sol.desc}</p>
                </div>

                <ul className="mt-5 space-y-1.5 border-t border-slate-200 pt-4">
                  {sol.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-center gap-1.5 text-xs font-semibold text-[#263B35]"
                    >
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our 5-Step Process: From Vision to Reality */}
      <section id="process" className="bg-[#142B49] py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="inline-block rounded-full bg-[#F28C28] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
                Our Process • From Vision to Reality
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
                How Every School Project Moves Smoothly
              </h2>
            </div>

            <button
              onClick={onGoToPlanner}
              className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#F28C28] px-5 py-3 text-xs font-bold text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#df7b18] hover:shadow-lg cursor-pointer"
            >
              Start Step 01 & 02 Now
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-5">
            {PROCESS_STEPS.map((st) => (
              <div
                key={st.step}
                className="group flex flex-col justify-between rounded-2xl border border-white/15 bg-white/5 p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-[#F28C28] hover:bg-white/10"
              >
                <div>
                  <span className="font-display text-3xl font-extrabold text-[#F28C28] transition-transform duration-300 group-hover:scale-110 inline-block">
                    {st.step}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-white">{st.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-slate-300">{st.description}</p>
                </div>
                <p className="mt-4 border-t border-white/10 pt-3 text-[11px] font-semibold text-[#F28C28]">
                  {st.deliverable}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Us Banner */}
      <section id="about" className="border-b border-slate-200 bg-[#F5F7FA] py-14">
        <div className="mx-auto grid max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#263B35]">
              <ShieldCheck className="h-4 w-4 text-[#F28C28]" />
              About {BRAND.name}
            </span>
            <h2 className="mt-2 text-3xl font-extrabold text-[#142B49]">
              {BRAND.secondaryHeadline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
              We are a specialized educational infrastructure development and renovation company—not
              a generic residential contractor. Our architects, structural engineers, and interior
              specialists focus exclusively on safe, stimulating, and budget-honest learning spaces.
            </p>
          </div>
          <div className="rounded-3xl bg-[#142B49] p-6 text-white shadow-lg transition-transform duration-300 hover:-translate-y-1 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
              {BRAND.secondaryTagline}
            </p>
            <p className="mt-2 text-lg font-bold">
              “Transforming educational spaces through thoughtful design, smart planning, and
              budget-friendly infrastructure solutions.”
            </p>
          </div>
        </div>
      </section>
    </>
  );
};
