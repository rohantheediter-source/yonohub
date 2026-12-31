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
    surfaceBg: 'bg-[#F2F7F3]',
    surfaceBorder: 'border-[#BFE3C8]',
    iconBg: 'bg-[#0B6B2A]',
    iconText: 'text-white',
    badgeClass: 'bg-[#E6F7EB] text-[#053B14] border-[#BFE3C8]',
    activeClass: 'bg-gradient-to-br from-[#053B14] to-[#0B6B2A] text-white border-[#1FE04A] shadow-[0_8px_20px_-6px_rgba(11,107,42,0.45),0_0_14px_rgba(31,224,74,0.3)]',
    activeIconClass: 'bg-[#1FE04A] text-[#053B14]',
    hoverBorder: 'hover:border-[#1FE04A]',
    subtitle: 'Full directory',
  },
  Popular: {
    surfaceBg: 'bg-[#ECF8EF]',
    surfaceBorder: 'border-[#B2E0BE]',
    iconBg: 'bg-[#1FE04A]',
    iconText: 'text-[#053B14]',
    badgeClass: 'bg-[#1FE04A] text-[#053B14] border-[#16B83C]',
    activeClass: 'bg-gradient-to-br from-[#053B14] to-[#0B6B2A] text-white border-[#1FE04A] shadow-[0_8px_20px_-6px_rgba(11,107,42,0.45),0_0_14px_rgba(31,224,74,0.3)]',
    activeIconClass: 'bg-[#1FE04A] text-[#053B14]',
    hoverBorder: 'hover:border-[#1FE04A]',
    subtitle: 'Trending picks',
  },
  'New Releases': {
    surfaceBg: 'bg-[#EEF5F0]',
    surfaceBorder: 'border-[#B8DEC2]',
    iconBg: 'bg-[#0A5A22]',
    iconText: 'text-white',
    badgeClass: 'bg-[#1FE04A] text-[#053B14] border-[#16B83C]',
    activeClass: 'bg-gradient-to-br from-[#053B14] to-[#14A83A] text-white border-[#1FE04A] shadow-[0_8px_20px_-6px_rgba(11,107,42,0.45),0_0_14px_rgba(31,224,74,0.3)]',
    activeIconClass: 'bg-[#1FE04A] text-[#053B14]',
    hoverBorder: 'hover:border-[#1FE04A]',
    subtitle: 'Latest additions',
  },
  Diwa: {
    surfaceBg: 'bg-[#EFF6F0]',
    surfaceBorder: 'border-[#B9E0C3]',
    iconBg: 'bg-[#053B14]',
    iconText: 'text-[#2BFF5A]',
    badgeClass: 'bg-[#E3F5E8] text-[#053B14] border-[#9AD3A8]',
    activeClass: 'bg-gradient-to-br from-[#053B14] to-[#0B6B2A] text-white border-[#1FE04A] shadow-[0_8px_20px_-6px_rgba(11,107,42,0.45),0_0_14px_rgba(31,224,74,0.3)]',
    activeIconClass: 'bg-[#1FE04A] text-[#053B14]',
    hoverBorder: 'hover:border-[#1FE04A]',
    subtitle: 'Diwa series',
  },
  Rummy: {
    surfaceBg: 'bg-[#F2F7F3]',
    surfaceBorder: 'border-[#BFE3C8]',
    iconBg: 'bg-[#0B6B2A]',
    iconText: 'text-white',
    badgeClass: 'bg-[#E6F7EB] text-[#053B14] border-[#BFE3C8]',
    activeClass: 'bg-gradient-to-br from-[#053B14] to-[#0B6B2A] text-white border-[#1FE04A] shadow-[0_8px_20px_-6px_rgba(11,107,42,0.45),0_0_14px_rgba(31,224,74,0.3)]',
    activeIconClass: 'bg-[#1FE04A] text-[#053B14]',
    hoverBorder: 'hover:border-[#1FE04A]',
    subtitle: 'Card tables',
  },
  'Slots & Arcade': {
    surfaceBg: 'bg-[#EDF7EF]',
    surfaceBorder: 'border-[#B5DFC0]',
    iconBg: 'bg-[#0E7F33]',
    iconText: 'text-white',
    badgeClass: 'bg-[#E4F7E9] text-[#053B14] border-[#A7DAB4]',
    activeClass: 'bg-gradient-to-br from-[#053B14] to-[#14A83A] text-white border-[#1FE04A] shadow-[0_8px_20px_-6px_rgba(11,107,42,0.45),0_0_14px_rgba(31,224,74,0.3)]',
    activeIconClass: 'bg-[#1FE04A] text-[#053B14]',
    hoverBorder: 'hover:border-[#1FE04A]',
    subtitle: 'Jaiho, Yono & Spin',
  },
};

export function getGameTheme(category: Game['category']): CategoryTheme {
  return CATEGORY_THEMES[category];
}
