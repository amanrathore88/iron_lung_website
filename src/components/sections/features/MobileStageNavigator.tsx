import React from 'react';
import { ChevronDown } from 'lucide-react';

export type MobileNavStage = 'hero' | 'screen' | 'uv' | 'comfort' | 'about';

interface MobileStageNavigatorProps {
  scrollProgress: number;
  onSelectStage: (stage: MobileNavStage) => void;
}

const STAGES: { id: 'hero' | 'screen' | 'uv' | 'comfort'; label: string; ariaLabel: string }[] = [
  { id: 'hero', label: '•', ariaLabel: 'Go to Hero section' },
  { id: 'screen', label: '01', ariaLabel: 'Go to Feature 01: Smart Touch Screen' },
  { id: 'uv', label: '02', ariaLabel: 'Go to Feature 02: UV Sanitization' },
  { id: 'comfort', label: '03', ariaLabel: 'Go to Feature 03: Ergonomic Chair' },
];

export const MobileStageNavigator: React.FC<MobileStageNavigatorProps> = ({
  scrollProgress,
  onSelectStage,
}) => {
  if (scrollProgress >= 0.78) return null;

  const activeId: 'hero' | 'screen' | 'uv' | 'comfort' =
    scrollProgress >= 0.60
      ? 'comfort'
      : scrollProgress >= 0.40
      ? 'uv'
      : scrollProgress >= 0.16
      ? 'screen'
      : 'hero';

  const nextStageMap: Record<'hero' | 'screen' | 'uv' | 'comfort', MobileNavStage> = {
    hero: 'screen',
    screen: 'uv',
    uv: 'comfort',
    comfort: 'about',
  };

  return (
    <div
      className="md:hidden absolute right-2.5 top-[52%] -translate-y-1/2 z-[35] pointer-events-auto flex flex-col items-center gap-1.5 rounded-full bg-white/85 backdrop-blur-md border border-slate-200/80 shadow-[0_6px_20px_rgba(15,23,42,0.08)] py-2 px-1.5 select-none"
      aria-label="Mobile section navigation"
    >
      {STAGES.map((stage) => {
        const isActive = activeId === stage.id;
        return (
          <button
            key={stage.id}
            type="button"
            onClick={() => onSelectStage(stage.id)}
            aria-label={stage.ariaLabel}
            aria-current={isActive ? 'step' : undefined}
            className={`w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-200 cursor-pointer active:scale-90 ${
              isActive
                ? 'bg-[#ff6900] text-white shadow-[0_3px_10px_rgba(255,105,0,0.35)] scale-105'
                : 'text-slate-500 hover:text-slate-900 hover:bg-slate-100/80'
            }`}
          >
            {stage.label}
          </button>
        );
      })}

      <div className="w-4 h-[1px] bg-slate-200/90 my-0.5" />

      <button
        type="button"
        onClick={() => onSelectStage(nextStageMap[activeId])}
        aria-label="Next section"
        className="w-7 h-7 rounded-full bg-slate-900 text-white hover:bg-[#ff6900] flex items-center justify-center transition-colors duration-200 cursor-pointer active:scale-90 shadow-sm"
      >
        <ChevronDown size={14} strokeWidth={2.4} />
      </button>
    </div>
  );
};

export default MobileStageNavigator;
