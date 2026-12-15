import React, { useState } from 'react';
import { RefreshCw, CheckCircle2, ArrowRight, Sparkles } from 'lucide-react';
import { SCHOOL_TRANSFORMATIONS, TransformationCardItem } from '../data/renovationData';

interface SchoolTransformationsCatalogProps {
  onSelectForPlanner: (title: string) => void;
}

const CATEGORIES = [
  'All Upgrades',
  'Learning & Labs',
  'Paint & Interiors',
  'Grounds & Eco',
] as const;

function matchesCategory(item: TransformationCardItem, cat: (typeof CATEGORIES)[number]): boolean {
  if (cat === 'All Upgrades') return true;
  if (cat === 'Learning & Labs') {
    return ['Learning Spaces', 'Innovation Wing', 'Digital Infrastructure', 'Practical Labs'].includes(
      item.category
    );
  }
  if (cat === 'Paint & Interiors') {
    return ['Exterior & Identity', 'Culture & Admin'].includes(item.category);
  }
  return ['Sports & Grounds', 'Health & Sustainability'].includes(item.category);
}

export const SchoolTransformationsCatalog: React.FC<SchoolTransformationsCatalogProps> = ({
  onSelectForPlanner,
}) => {
  const [activeCategory, setActiveCategory] =
    useState<(typeof CATEGORIES)[number]>('All Upgrades');
  const [flippedIds, setFlippedIds] = useState<Record<string, boolean>>({});

  const toggleFlip = (id: string) => {
    setFlippedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const visibleItems = SCHOOL_TRANSFORMATIONS.filter((item) =>
    matchesCategory(item, activeCategory)
  );

  return (
    <section id="transformations-catalog" className="bg-white/55 py-16 backdrop-blur-[2px]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header + Filter Pills */}
        <div className="mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F28C28]/15 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#F28C28]">
              <Sparkles className="h-3.5 w-3.5" />
              What We Can Change In Your School
            </span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#142B49] sm:text-4xl">
              Every Campus Upgrade—Tailored to Your Budget
            </h2>
            <p className="mt-2 text-sm text-slate-600 sm:text-base">
              Hover or tap any card to flip it in 3D and explore everything we transform—from
              smart classrooms and robotics labs to full school painting and sports grounds.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition-all duration-300 cursor-pointer ${
                    active
                      ? 'bg-[#142B49] text-white shadow-md -translate-y-0.5'
                      : 'border border-slate-200 bg-[#F5F7FA] text-[#142B49] hover:border-[#F28C28] hover:bg-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3D Flip-Flop Cards Grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {visibleItems.map((item) => {
            const isFlipped = Boolean(flippedIds[item.id]);
            return (
              <div
                key={item.id}
                onClick={() => toggleFlip(item.id)}
                className={`flip-card flip-perspective group h-[390px] cursor-pointer ${
                  isFlipped ? 'is-flipped' : ''
                }`}
              >
                <div className="flip-inner rounded-3xl shadow-md transition-shadow duration-500 group-hover:shadow-2xl">
                  {/* FRONT FACE: Real Architectural Photo + Hover Zoom */}
                  <div className="flip-face overflow-hidden rounded-3xl border border-[#142B49]/10 bg-[#142B49]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#142B49] via-[#142B49]/45 to-transparent" />

                    {/* Top Badges */}
                    <div className="absolute inset-x-4 top-4 flex items-center justify-between gap-2">
                      <span className="rounded-full bg-white/90 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-[#142B49] backdrop-blur-sm">
                        {item.category}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F28C28] px-2.5 py-1 text-[10px] font-bold text-white shadow">
                        <RefreshCw className="h-3 w-3" />
                        Flip
                      </span>
                    </div>

                    {/* Bottom Title & Before->After Teaser */}
                    <div className="absolute inset-x-5 bottom-5 text-white">
                      <h3 className="text-xl font-extrabold leading-snug">{item.title}</h3>
                      <p className="mt-1.5 text-xs leading-relaxed text-slate-200">
                        <span className="font-semibold text-[#F28C28]">Upgrade:</span>{' '}
                        {item.afterSummary}
                      </p>
                      <div className="mt-3 flex items-center justify-between border-t border-white/15 pt-2.5 text-[11px] font-bold text-[#F28C28]">
                        <span>{item.impactTag}</span>
                        <span className="text-white/90">Hover / Tap for details →</span>
                      </div>
                    </div>
                  </div>

                  {/* BACK FACE: Exact School Changes List (Zero Price Tags) */}
                  <div className="flip-face flip-back flex flex-col justify-between overflow-hidden rounded-3xl border-2 border-[#F28C28] bg-[#142B49] p-6 text-white">
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-[#F28C28]/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#F28C28]">
                          {item.category}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-300">
                          Custom Budget Fit
                        </span>
                      </div>

                      <h3 className="mt-2.5 text-lg font-extrabold text-white">{item.title}</h3>
                      <p className="mt-1 text-[11px] text-slate-300">
                        <span className="font-semibold text-rose-300">From:</span>{' '}
                        {item.beforeSummary}
                      </p>

                      <div className="mt-4 border-t border-white/15 pt-3">
                        <p className="mb-2 text-[10px] font-bold uppercase tracking-wider text-[#F28C28]">
                          What We Change & Upgrade:
                        </p>
                        <ul className="space-y-2">
                          {item.changesList.map((chg) => (
                            <li
                              key={chg}
                              className="flex items-start gap-2 text-xs leading-snug text-slate-100"
                            >
                              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#F28C28]" />
                              <span>{chg}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectForPlanner(item.title);
                      }}
                      className="mt-4 flex w-full items-center justify-center gap-1.5 rounded-xl bg-[#F28C28] py-2.5 text-xs font-bold text-white shadow transition-all duration-300 hover:bg-[#df7b18] hover:shadow-lg cursor-pointer"
                    >
                      Plan This in Your Budget
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
