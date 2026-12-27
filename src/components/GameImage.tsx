import React from 'react';
import { Gamepad2, Spade, Puzzle } from 'lucide-react';
import type { Game } from '../types/game';
import { getGameTheme } from '../utils/categoryTheme';

interface GameImageProps {
  category: Game['category'];
  size?: 'sm' | 'md' | 'lg';
}

export const GameImage: React.FC<GameImageProps> = ({ category, size = 'md' }) => {
  const theme = getGameTheme(category);

  const boxSize =
    size === 'sm'
      ? 'w-10 h-10 rounded-lg'
      : size === 'lg'
      ? 'w-16 h-16 rounded-2xl'
      : 'w-12 h-12 rounded-xl';

  const iconSize = size === 'sm' ? 'w-5 h-5' : size === 'lg' ? 'w-8 h-8' : 'w-5 h-5';

  const renderIcon = () => {
    switch (category) {
      case 'Card Games':
        return <Spade className={`${iconSize} stroke-[1.9]`} />;
      case 'Board & Puzzle':
        return <Puzzle className={`${iconSize} stroke-[1.9]`} />;
      case 'Arcade':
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
