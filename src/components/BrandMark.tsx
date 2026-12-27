import React from 'react';
import { Gamepad2 } from 'lucide-react';

interface BrandMarkProps {
  size?: 'sm' | 'md' | 'lg';
}

export const BrandMark: React.FC<BrandMarkProps> = ({ size = 'md' }) => {
  const containerSize =
    size === 'sm'
      ? 'w-8 h-8 rounded-lg'
      : size === 'lg'
      ? 'w-11 h-11 rounded-xl'
      : 'w-9 h-9 rounded-xl';
  const iconSize = size === 'sm' ? 'w-4 h-4' : size === 'lg' ? 'w-5 h-5' : 'w-5 h-5';

  return (
    <div
      className={`${containerSize} relative bg-[#173B6C] text-white flex items-center justify-center shadow-sm flex-shrink-0`}
      aria-hidden="true"
    >
      <Gamepad2 className={`${iconSize} stroke-[2]`} />
      <span className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-[#0D9488] ring-2 ring-white" />
    </div>
  );
};
