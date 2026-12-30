export type GameCategory =
  | 'All Games'
  | 'Popular'
  | 'New Releases'
  | 'Diwa'
  | 'Rummy'
  | 'Slots & Arcade';

export type SortOption = 'popular' | 'rating' | 'newest' | 'size' | 'name';

export interface Game {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: 'Diwa' | 'Rummy' | 'Slots & Arcade';
  subCategory?: string;
  icon: string;
  fileSize: string;
  version: string;
  rating: number;
  reviewCount: string;
  players: string;
  developer: string;
  updatedDate: string;
  minAndroid: string;
  packageName: string;
  downloadUrl: string;
  isPopular?: boolean;
  isNew?: boolean;
  isEditorsChoice?: boolean;
  isOffline?: boolean;
  tags: string[];
  features: string[];
  whatsNew?: string;
}

export interface FilterState {
  category: GameCategory;
  sortBy: SortOption;
  editorsChoiceOnly: boolean;
  savedOnly: boolean;
}
