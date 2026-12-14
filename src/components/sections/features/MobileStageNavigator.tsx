import React from 'react';
import { ChevronDown } from 'lucide-react';

export type MobileNavStage = 'hero' | 'screen' | 'uv' | 'comfort' | 'about';

interface MobileStageNavigatorProps {
  scrollProgress: number;
  onSelectStage: (stage: MobileNavStage) => void;
}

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
    <button
      type="button"
      onClick={() => onSelectStage(nextStageMap[activeId])}
      aria-label="Go to next section"
      className="md:hidden absolute right-0 top-1/2 -translate-y-1/2 z-[35] pointer-events-auto flex items-center justify-center rounded-l-full bg-white/90 backdrop-blur-md border border-r-0 border-slate-200/90 shadow-[0_6px_20px_rgba(15,23,42,0.12)] pl-2.5 pr-2 py-2.5 text-[#ff6900] hover:bg-[#ff6900] hover:text-white transition-colors duration-200 cursor-pointer active:scale-95 select-none"
    >
      <ChevronDown size={18} strokeWidth={2.5} />
    </button>
  );
};

export default MobileStageNavigator;
