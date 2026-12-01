export interface EsEditorialSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface EsComparisonRow {
  expression: string;
  originOrStyle: string;
  ageOrGrade: string;
  volumes: string;
  priceRangeEur: string;
  tastingProfile: string;
}

export interface EsProductTemplate {
  skuName: string;
  h1: string;
  subtitle: string;
  volumeOptions: string;
  indicativePrice: string;
  abv: string;
  origin: string;
  imageAlt: string;
  imageSrc: string;
  description: string;
  tastingNotes: {
    nose: string;
    palate: string;
    finish: string;
  };
  b2cB2bNote: string;
}

export interface EsFaqItem {
  question: string;
  answer: string;
}

export interface EsCategorySilo {
  slug: 'bourbon' | 'whisky-japones' | 'macallan' | 'ballantines' | 'rare-old-whisky' | 'hennessy';
  urlPath: string;
  navLabel: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  eyebrow: string;
  heroIntro: string;
  shopCategoryFilter: string;
  relatedGuideSlug: string;
  relatedGuideTitle: string;
  editorialSections: EsEditorialSection[];
  comparisonHeading: string;
  comparisonSubtitle: string;
  comparisonRows: EsComparisonRow[];
  productTemplates: EsProductTemplate[];
  faqs: EsFaqItem[];
}

export interface EsBuyerGuide {
  slug: string;
  urlPath: string;
  titleTag: string;
  metaDescription: string;
  h1: string;
  categoryLabel: string;
  readTime: string;
  publishedDate: string;
  author: string;
  heroSummary: string;
  heroImage: string;
  heroImageAlt: string;
  relatedCategorySlug: EsCategorySilo['slug'];
  relatedCategoryLabel: string;
  sections: EsEditorialSection[];
  comparisonTitle: string;
  comparisonHeaders: string[];
  comparisonRows: string[][];
  faqs: EsFaqItem[];
}
