export type GameCategory =
  | 'All Games'
  | 'Popular'
  | 'New Releases'
  | 'Card Games'
  | 'Arcade'
  | 'Board & Puzzle';

export type SortOption = 'popular' | 'rating' | 'newest' | 'size' | 'name';

export interface Game {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: Exclude<GameCategory, 'All Games' | 'Popular' | 'New Releases'>;
  subCategory?: string;
  fileSize: string;
  version: string;
  rating: number;
  reviewCount: string;
  players: string;
  developer: string;
  updatedDate: string;
  minAndroid: string;
  packageName: string;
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
  offlineOnly: boolean;
  editorsChoiceOnly: boolean;
  savedOnly: boolean;
}
