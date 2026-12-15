import React, { useState } from 'react';
import { MoveHorizontal, Calendar, Layers, CheckCircle2, Quote } from 'lucide-react';
import { PROJECT_GALLERY } from '../data/renovationData';

export const BeforeAfterShowcase: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [sliderPos, setSliderPos] = useState(52);

  const project = PROJECT_GALLERY[activeIndex];

  return (
    <section id="projects" className="bg-[#F5F7FA]/65 py-16 backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="inline-block rounded-full bg-[#263B35] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-white">
              Before & After Transformation Gallery
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#142B49] sm:text-4xl">
              Completed School Transformations
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Drag the slider to compare real before-and-after architectural transformations, work
              completed, execution timelines, and school management feedback.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {PROJECT_GALLERY.map((item, idx) => (
              <button
                key={item.id}
                onClick={() => {
                  setActiveIndex(idx);
                  setSliderPos(52);
                }}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? 'bg-[#142B49] text-white shadow-md -translate-y-0.5'
                    : 'border border-slate-200 bg-white text-[#142B49] hover:border-[#F28C28] hover:shadow-sm'
                }`}
              >
                {item.schoolName}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Interactive Photo Slider */}
          <div className="lg:col-span-7">
            <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-[#142B49]/15 bg-[#142B49] shadow-xl transition-shadow duration-300 hover:shadow-2xl select-none">
              <img
                src={project.afterImage}
                alt={`${project.schoolName} after renovation`}
                className="h-full w-full object-cover"
              />
              <span className="absolute right-4 top-4 rounded-full bg-[#263B35]/95 px-3.5 py-1 text-xs font-bold text-white shadow">
                AFTER • Transformed Space
              </span>

              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <img
                  src={project.beforeImage}
                  alt={`${project.schoolName} before renovation`}
                  className="h-full w-full object-cover"
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#142B49]/95 px-3.5 py-1 text-xs font-bold text-white shadow">
                  BEFORE • Existing Campus
                </span>
              </div>

              <div
                className="pointer-events-none absolute inset-y-0 z-10 w-0.5 bg-white shadow-[0_0_12px_rgba(0,0,0,0.45)]"
                style={{ left: `${sliderPos}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#F28C28] text-white shadow-lg transition-transform duration-200 group-hover:scale-110">
                  <MoveHorizontal className="h-5 w-5" />
                </div>
              </div>

              <input
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Compare before and after photographs"
                className="absolute inset-0 z-20 h-full w-full cursor-ew-resize opacity-0"
              />
            </div>
          </div>

          {/* Case Details + School Feedback (No Price Tags) */}
          <div className="rounded-3xl border border-[#142B49]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-xl sm:p-8 lg:col-span-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
              {project.location}
            </p>
            <h3 className="mt-1 text-2xl font-extrabold text-[#142B49]">{project.schoolName}</h3>

            <div className="mt-5 grid grid-cols-2 gap-3">
              <div className="rounded-2xl bg-[#F5F7FA] p-3.5 transition hover:bg-[#142B49]/5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Layers className="h-3.5 w-3.5 text-[#F28C28]" />
                  Transformation Scope
                </div>
                <p className="mt-1 text-sm font-extrabold text-[#142B49]">
                  {project.scopeBadge}
                </p>
              </div>
              <div className="rounded-2xl bg-[#F5F7FA] p-3.5 transition hover:bg-[#142B49]/5">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
                  <Calendar className="h-3.5 w-3.5 text-[#263B35]" />
                  Project Duration
                </div>
                <p className="mt-1 text-sm font-extrabold text-[#142B49]">{project.duration}</p>
              </div>
            </div>

            <div className="mt-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Work Completed
              </p>
              <ul className="mt-2.5 space-y-2">
                {project.workCompleted.map((w) => (
                  <li key={w} className="flex items-start gap-2 text-sm font-medium text-[#142B49]">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#263B35]" />
                    <span>{w}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 rounded-2xl border-l-4 border-[#F28C28] bg-[#F5F7FA] p-4 transition hover:bg-[#F28C28]/5">
              <Quote className="mb-1 h-4 w-4 text-[#F28C28]" />
              <p className="text-xs italic leading-relaxed text-[#142B49]">{project.feedback}</p>
              <p className="mt-2 text-xs font-bold text-slate-600">— {project.principalName}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
