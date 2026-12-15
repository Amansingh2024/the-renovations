import React from 'react';

interface BallSpec {
  id: string;
  sizeClass: string;
  posClass: string;
  gradient: string;
  animClass: string;
  delay?: string;
  opacityClass: string;
  blurClass: string;
}

const COLOURFUL_BALLS: BallSpec[] = [
  // Large vibrant ambient bokeh spheres across the viewport
  {
    id: 'orb-orange-top',
    sizeClass: 'h-72 w-72 sm:h-96 sm:w-96',
    posClass: '-right-20 top-10',
    gradient: 'radial-gradient(circle at 30% 30%, #FFB347 0%, #F28C28 48%, rgba(242,140,40,0) 74%)',
    animClass: 'animate-orb-slow',
    opacityClass: 'opacity-45',
    blurClass: 'blur-2xl',
  },
  {
    id: 'orb-cyan-hero',
    sizeClass: 'h-72 w-72 sm:h-88 sm:w-88',
    posClass: '-left-20 top-28',
    gradient: 'radial-gradient(circle at 35% 35%, #38BDF8 0%, #0EA5E9 45%, rgba(14,165,233,0) 74%)',
    animClass: 'animate-orb-reverse',
    opacityClass: 'opacity-35',
    blurClass: 'blur-2xl',
  },
  {
    id: 'orb-emerald-mid',
    sizeClass: 'h-80 w-80',
    posClass: 'right-[12%] top-[34%]',
    gradient: 'radial-gradient(circle at 35% 35%, #34D399 0%, #10B981 45%, rgba(16,185,129,0) 74%)',
    animClass: 'animate-orb-slow',
    delay: '-5s',
    opacityClass: 'opacity-35',
    blurClass: 'blur-2xl',
  },
  {
    id: 'orb-purple-mid',
    sizeClass: 'h-72 w-72',
    posClass: 'left-[8%] top-[52%]',
    gradient: 'radial-gradient(circle at 35% 35%, #A78BFA 0%, #6366F1 45%, rgba(99,102,241,0) 74%)',
    animClass: 'animate-orb-reverse',
    delay: '-8s',
    opacityClass: 'opacity-30',
    blurClass: 'blur-2xl',
  },
  {
    id: 'orb-rose-lower',
    sizeClass: 'h-80 w-80',
    posClass: 'right-[20%] bottom-[12%]',
    gradient: 'radial-gradient(circle at 35% 35%, #FB7185 0%, #F43F5E 42%, rgba(244,63,94,0) 74%)',
    animClass: 'animate-orb-slow',
    delay: '-11s',
    opacityClass: 'opacity-30',
    blurClass: 'blur-2xl',
  },
  {
    id: 'orb-amber-bottom',
    sizeClass: 'h-72 w-72',
    posClass: 'left-[18%] -bottom-16',
    gradient: 'radial-gradient(circle at 30% 30%, #FDE047 0%, #F28C28 45%, rgba(242,140,40,0) 74%)',
    animClass: 'animate-orb-reverse',
    delay: '-3s',
    opacityClass: 'opacity-40',
    blurClass: 'blur-2xl',
  },

  // Crisp 3D-shaded floating glossy colour balls across the whole page
  {
    id: 'ball-1',
    sizeClass: 'h-12 w-12',
    posClass: 'left-[6%] top-[18%]',
    gradient: 'radial-gradient(circle at 30% 30%, #FFE0B2 0%, #F28C28 60%, #B45309 100%)',
    animClass: 'animate-orb-slow',
    opacityClass: 'opacity-65',
    blurClass: 'blur-[0.5px] shadow-lg shadow-orange-400/30',
  },
  {
    id: 'ball-2',
    sizeClass: 'h-9 w-9',
    posClass: 'right-[7%] top-[24%]',
    gradient: 'radial-gradient(circle at 30% 30%, #BAE6FD 0%, #0EA5E9 60%, #0369A1 100%)',
    animClass: 'animate-orb-reverse',
    delay: '-4s',
    opacityClass: 'opacity-60',
    blurClass: 'blur-[0.5px] shadow-lg shadow-sky-400/30',
  },
  {
    id: 'ball-3',
    sizeClass: 'h-14 w-14',
    posClass: 'left-[4%] top-[44%]',
    gradient: 'radial-gradient(circle at 30% 30%, #A7F3D0 0%, #10B981 60%, #047857 100%)',
    animClass: 'animate-orb-slow',
    delay: '-7s',
    opacityClass: 'opacity-55',
    blurClass: 'blur-[0.5px] shadow-lg shadow-emerald-400/30',
  },
  {
    id: 'ball-4',
    sizeClass: 'h-10 w-10',
    posClass: 'right-[5%] top-[58%]',
    gradient: 'radial-gradient(circle at 30% 30%, #DDD6FE 0%, #8B5CF6 60%, #5B21B6 100%)',
    animClass: 'animate-orb-reverse',
    delay: '-9s',
    opacityClass: 'opacity-55',
    blurClass: 'blur-[0.5px] shadow-lg shadow-violet-400/30',
  },
  {
    id: 'ball-5',
    sizeClass: 'h-11 w-11',
    posClass: 'left-[9%] top-[76%]',
    gradient: 'radial-gradient(circle at 30% 30%, #FECDD3 0%, #F43F5E 60%, #BE123C 100%)',
    animClass: 'animate-orb-slow',
    delay: '-2s',
    opacityClass: 'opacity-55',
    blurClass: 'blur-[0.5px] shadow-lg shadow-rose-400/30',
  },
  {
    id: 'ball-6',
    sizeClass: 'h-8 w-8',
    posClass: 'right-[10%] top-[84%]',
    gradient: 'radial-gradient(circle at 30% 30%, #FEF08A 0%, #F59E0B 60%, #B45309 100%)',
    animClass: 'animate-orb-reverse',
    delay: '-6s',
    opacityClass: 'opacity-65',
    blurClass: 'blur-[0.5px] shadow-lg shadow-amber-400/30',
  },
];

export const AmbientBackdrop: React.FC = () => {
  return (
    <div
      aria-hidden="true"
      className="no-print pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {COLOURFUL_BALLS.map((ball) => (
        <div
          key={ball.id}
          className={`absolute rounded-full ${ball.sizeClass} ${ball.posClass} ${ball.animClass} ${ball.opacityClass} ${ball.blurClass}`}
          style={{
            background: ball.gradient,
            animationDelay: ball.delay,
          }}
        />
      ))}
    </div>
  );
};
