export interface Feature {
  title: string;
  description: string;
}

export interface Category {
  title: string;
  count: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface Translation {
  hero: {
    title: string;
    description: string;
    startFree: string;
    viewProjects: string;
  };
  features: {
    title: string;
    description: string;
    items: Feature[];
  };
  categories: {
    title: string;
    description: string;
    viewAll: string;
    items: Category[];
  };
  stats: {
    title: string;
    description: string;
    items: Stat[];
  };
  cta: {
    title: string;
    description: string;
    button: string;
  };
}

export interface Translations {
  ru: Translation;
  kz: Translation;
} 