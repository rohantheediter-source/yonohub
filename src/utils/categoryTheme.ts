import type { Game, GameCategory } from '../types/game';

export interface CategoryTheme {
  surfaceBg: string;
  surfaceBorder: string;
  iconBg: string;
  iconText: string;
  badgeClass: string;
  activeClass: string;
  activeIconClass: string;
  hoverBorder: string;
  subtitle: string;
}

export const CATEGORY_THEMES: Record<GameCategory, CategoryTheme> = {
  'All Games': {
    surfaceBg: 'bg-[#EBF1F8]',
    surfaceBorder: 'border-[#CFDCEB]',
    iconBg: 'bg-[#173B6C]',
    iconText: 'text-white',
    badgeClass: 'bg-[#EBF1F8] text-[#173B6C] border-[#CFDCEB]',
    activeClass: 'bg-[#173B6C] text-white border-[#173B6C] shadow-md shadow-[#173B6C]/20',
    activeIconClass: 'bg-white/15 text-white',
    hoverBorder: 'hover:border-[#173B6C]/45',
    subtitle: 'Full directory',
  },
  Popular: {
    surfaceBg: 'bg-[#FEF6E6]',
    surfaceBorder: 'border-[#F5DFB0]',
    iconBg: 'bg-[#F59E0B]',
    iconText: 'text-white',
    badgeClass: 'bg-[#FEF6E6] text-[#92400E] border-[#F5DFB0]',
    activeClass: 'bg-[#173B6C] text-white border-[#173B6C] shadow-md shadow-[#173B6C]/20',
    activeIconClass: 'bg-[#F59E0B] text-white',
    hoverBorder: 'hover:border-[#F59E0B]/60',
    subtitle: 'Top player picks',
  },
  'New Releases': {
    surfaceBg: 'bg-[#E6F6F4]',
    surfaceBorder: 'border-[#B8E6E0]',
    iconBg: 'bg-[#0D9488]',
    iconText: 'text-white',
    badgeClass: 'bg-[#E6F6F4] text-[#0F766E] border-[#B8E6E0]',
    activeClass: 'bg-[#0D9488] text-white border-[#0D9488] shadow-md shadow-[#0D9488]/20',
    activeIconClass: 'bg-white/20 text-white',
    hoverBorder: 'hover:border-[#0D9488]/55',
    subtitle: 'Recently updated',
  },
  'Card Games': {
    surfaceBg: 'bg-[#EDF2FA]',
    surfaceBorder: 'border-[#D1DDEE]',
    iconBg: 'bg-[#173B6C]',
    iconText: 'text-white',
    badgeClass: 'bg-[#EDF2FA] text-[#173B6C] border-[#D1DDEE]',
    activeClass: 'bg-[#173B6C] text-white border-[#173B6C] shadow-md shadow-[#173B6C]/20',
    activeIconClass: 'bg-white/15 text-white',
    hoverBorder: 'hover:border-[#173B6C]/45',
    subtitle: 'Classic table play',
  },
  Arcade: {
    surfaceBg: 'bg-[#E8F5F3]',
    surfaceBorder: 'border-[#BEE3DD]',
    iconBg: 'bg-[#0D9488]',
    iconText: 'text-white',
    badgeClass: 'bg-[#E8F5F3] text-[#0F766E] border-[#BEE3DD]',
    activeClass: 'bg-[#0D9488] text-white border-[#0D9488] shadow-md shadow-[#0D9488]/20',
    activeIconClass: 'bg-white/20 text-white',
    hoverBorder: 'hover:border-[#0D9488]/55',
    subtitle: 'Quick challenges',
  },
  'Board & Puzzle': {
    surfaceBg: 'bg-[#FDF4E7]',
    surfaceBorder: 'border-[#F2DEC0]',
    iconBg: 'bg-[#D97706]',
    iconText: 'text-white',
    badgeClass: 'bg-[#FDF4E7] text-[#92400E] border-[#F2DEC0]',
    activeClass: 'bg-[#173B6C] text-white border-[#173B6C] shadow-md shadow-[#173B6C]/20',
    activeIconClass: 'bg-[#F59E0B] text-white',
    hoverBorder: 'hover:border-[#D97706]/50',
    subtitle: 'Strategy & logic',
  },
};

export function getGameTheme(category: Game['category']): CategoryTheme {
  return CATEGORY_THEMES[category];
}
