import React, { useState } from 'react';
import { Gamepad2, Spade, Crown } from 'lucide-react';
import type { Game } from '../types/game';
import { getGameTheme } from '../utils/categoryTheme';

interface GameImageProps {
  src?: string;
  alt?: string;
  category: Game['category'];
  size?: 'sm' | 'md' | 'lg';
}

export const GameImage: React.FC<GameImageProps> = ({ src, alt, category, size = 'md' }) => {
  const [failed, setFailed] = useState(false);
  const theme = getGameTheme(category);

  const boxSize =
    size === 'sm'
      ? 'w-10 h-10 rounded-lg'
      : size === 'lg'
      ? 'w-16 h-16 rounded-2xl'
      : 'w-12 h-12 rounded-xl';

  const iconSize = size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-8 h-8' : 'w-5 h-5';

  if (src && !failed) {
    return (
      <div
        className={`${boxSize} overflow-hidden flex-shrink-0 border border-[#BFE3C8] bg-[#F2F7F3] shadow-xs`}
      >
        <img
          src={src}
          alt={alt ?? `${category} game logo`}
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover"
        />
      </div>
    );
  }

  const renderIcon = () => {
    switch (category) {
      case 'Diwa':
        return <Crown className={`${iconSize} stroke-[1.9]`} />;
      case 'Rummy':
        return <Spade className={`${iconSize} stroke-[1.9]`} />;
      case 'Slots & Arcade':
      default:
        return <Gamepad2 className={`${iconSize} stroke-[1.9]`} />;
    }
  };

  return (
    <div
      className={`${boxSize} ${theme.iconBg} ${theme.iconText} flex items-center justify-center flex-shrink-0 shadow-xs`}
      aria-hidden="true"
    >
      {renderIcon()}
    </div>
  );
};
