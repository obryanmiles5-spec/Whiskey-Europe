import type { Metadata } from 'next';
import { EsCategorySilo } from './es-types';

const BASE_URL = 'https://www.whiskeyeurope.org';

export function buildEsCategoryMetadata(category: EsCategorySilo): Metadata {
  const canonicalUrl = `${BASE_URL}${category.urlPath}`;
  const ogImage =
    category.productTemplates[0]?.imageSrc ||
    'https://lh3.googleusercontent.com/d/12Xn18KSHqyNIDRTEwZmH3-eIaT5LESZ6';
  const ogImageAlt = category.productTemplates[0]?.imageAlt || category.h1;

  return {
    title: {
      absolute: category.titleTag,
    },
    description: category.metaDescription,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'es-ES': canonicalUrl,
        'x-default': canonicalUrl,
      },
    },
    openGraph: {
      title: category.titleTag,
      description: category.metaDescription,
      url: canonicalUrl,
      siteName: 'Whiskey Europe',
      locale: 'es_ES',
      type: 'website',
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: ogImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: category.titleTag,
      description: category.metaDescription,
      images: [ogImage],
    },
  };
}
