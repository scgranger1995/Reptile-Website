
export enum Difficulty {
  BEGINNER = 'Beginner',
  INTERMEDIATE = 'Intermediate',
  EXPERT = 'Expert'
}

export enum AnimalCategory {
  LIZARDS = 'lizards',
  SNAKES = 'snakes',
  AMPHIBIANS = 'amphibians',
  INVERTEBRATES = 'invertebrates'
}

export enum DIYCategory {
  WOOD = 'wood-enclosures',
  PVC = 'pvc-builds',
  BACKGROUNDS = 'backgrounds',
  ELECTRONICS = 'electronics'
}

export interface ArticleSection {
  heading: string;
  content: string;
}

export interface SpeciesGuide {
  id: string;
  slug: string;
  name: string;
  scientificName: string;
  difficulty: Difficulty;
  image: string;
  tags: string[];
  lifespan: string;
  adultSize: string;
  nativeRange: string;
  diet: string;
  summary: string;
  sections: ArticleSection[];
}

export interface CareGuideArticle {
  id: string;
  slug: string;
  title: string;
  category: AnimalCategory;
  author: string;
  date: string;
  readTime: string;
  difficulty: Difficulty;
  image: string;
  excerpt: string;
  sections: ArticleSection[];
  relatedSpecies?: string[];
}

export interface DIYProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  diyCategory: DIYCategory;
  time: string;
  cost: string;
  difficulty: Difficulty;
  description: string;
  image: string;
  builds: number;
  materials: string[];
  tools: string[];
  steps: ArticleSection[];
  suitableSpecies: string[];
}

export interface Message {
  role: 'user' | 'model';
  text: string;
}
