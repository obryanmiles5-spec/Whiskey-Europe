import type { MetadataRoute } from 'next';
import { WHISKEY_COLLECTION, BLOG_ARTICLES } from '@/lib/whiskeys';
import { ES_CATEGORIES } from '@/lib/es-categories';
import { ES_BUYER_GUIDES } from '@/lib/es-guides';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.whiskeyeurope.org';
  const lastModified = new Date();

  // Core Static Pages
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: baseUrl,
      lastModified,
      changeFrequency: 'daily',
      priority: 1.0,
    },
    {
      url: `${baseUrl}/es`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.98,
    },
    {
      url: `${baseUrl}/es/blog`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.9,
    },
    {
      url: `${baseUrl}/shop`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/rare-whiskey-index`,
      lastModified,
      changeFrequency: 'daily',
      priority: 0.95,
    },
    {
      url: `${baseUrl}/how-to-crypto`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified,
      changeFrequency: 'weekly',
      priority: 0.85,
    },
    {
      url: `${baseUrl}/about`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.7,
    },
    {
      url: `${baseUrl}/contact`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/shipping`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.6,
    },
    {
      url: `${baseUrl}/returns`,
      lastModified,
      changeFrequency: 'monthly',
      priority: 0.5,
    },
    {
      url: `${baseUrl}/terms`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/privacy`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.4,
    },
    {
      url: `${baseUrl}/cookies`,
      lastModified,
      changeFrequency: 'yearly',
      priority: 0.3,
    },
  ];

  // Spain (google.es) SEO Category Silos
  const esCategoryRoutes: MetadataRoute.Sitemap = ES_CATEGORIES.map((cat) => ({
    url: `${baseUrl}${cat.urlPath}`,
    lastModified,
    changeFrequency: 'daily',
    priority: 0.95,
  }));

  // Spain (google.es) Commercial Buyer Guides
  const esGuideRoutes: MetadataRoute.Sitemap = ES_BUYER_GUIDES.map((guide) => ({
    url: `${baseUrl}/es/blog/${guide.slug}`,
    lastModified: new Date(guide.publishedDate),
    changeFrequency: 'weekly',
    priority: 0.9,
  }));

  // Curated Cellar Category Landing URLs
  const categorySlugs = [
    'Japanese',
    'Balvenie',
    'Macallan',
    'Hennessy',
    'Old and Rare',
    'Port Ellen',
    'Bourbon',
    "Ballantine's",
  ];

  const categoryRoutes: MetadataRoute.Sitemap = categorySlugs.map((cat) => ({
    url: `${baseUrl}/shop?category=${encodeURIComponent(cat)}`,
    lastModified,
    changeFrequency: 'daily',
    priority: 0.9,
  }));

  // Editorial Journal Articles
  const blogRoutes: MetadataRoute.Sitemap = BLOG_ARTICLES.map((article) => {
    const articleDate = new Date(article.date);
    const validDate = !isNaN(articleDate.getTime()) ? articleDate : lastModified;
    return {
      url: `${baseUrl}/blog/${article.slug}`,
      lastModified: validDate,
      changeFrequency: 'weekly',
      priority: 0.8,
    };
  });

  // Every Individual Bottle Product URL (Using canonical primary slug)
  const productRoutes: MetadataRoute.Sitemap = WHISKEY_COLLECTION.map((whiskey) => {
    const primarySlug = whiskey.slug || whiskey.id;
    return {
      url: `${baseUrl}/shop/${primarySlug}`,
      lastModified,
      changeFrequency: 'daily',
      priority: whiskey.isRare || whiskey.isFeatured ? 0.95 : 0.85,
    };
  });

  return [
    ...staticRoutes,
    ...esCategoryRoutes,
    ...esGuideRoutes,
    ...categoryRoutes,
    ...blogRoutes,
    ...productRoutes,
  ];
}
