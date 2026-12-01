import React from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import CartDrawer from '@/components/CartDrawer';
import QuickViewModal from '@/components/QuickViewModal';
import SearchOverlay from '@/components/SearchOverlay';
import CheckoutModal from '@/components/CheckoutModal';
import AgeVerificationModal from '@/components/AgeVerificationModal';
import { CartProvider } from '@/lib/cart-context';
import EsSiloNav from '@/components/es/EsSiloNav';
import EsGuideView from '@/components/es/EsGuideView';
import { ES_BUYER_GUIDES, getEsGuideBySlug } from '@/lib/es-guides';

const BASE_URL = 'https://www.whiskeyeurope.org';

interface EsBlogArticlePageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return ES_BUYER_GUIDES.map((guide) => ({
    slug: guide.slug,
  }));
}

export async function generateMetadata({ params }: EsBlogArticlePageProps): Promise<Metadata> {
  const { slug } = await params;
  const guide = getEsGuideBySlug(slug);

  if (!guide) {
    return {
      title: {
        absolute: 'Guía no encontrada | Whiskey Europe',
      },
    };
  }

  const canonicalUrl = `${BASE_URL}/es/blog/${guide.slug}`;

  return {
    title: {
      absolute: guide.titleTag,
    },
    description: guide.metaDescription,
    alternates: {
      canonical: canonicalUrl,
      languages: {
        'es-ES': canonicalUrl,
        'x-default': canonicalUrl,
      },
    },
    openGraph: {
      title: guide.titleTag,
      description: guide.metaDescription,
      url: canonicalUrl,
      siteName: 'Whiskey Europe',
      locale: 'es_ES',
      type: 'article',
      publishedTime: guide.publishedDate,
      authors: [guide.author],
      images: [
        {
          url: guide.heroImage,
          width: 1200,
          height: 630,
          alt: guide.heroImageAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: guide.titleTag,
      description: guide.metaDescription,
      images: [guide.heroImage],
    },
  };
}

export default async function EsBlogArticlePage({ params }: EsBlogArticlePageProps) {
  const { slug } = await params;
  const guide = getEsGuideBySlug(slug);

  if (!guide) {
    notFound();
  }

  const pageUrl = `${BASE_URL}/es/blog/${guide.slug}`;

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: guide.h1,
    description: guide.metaDescription,
    image: guide.heroImage,
    datePublished: guide.publishedDate,
    dateModified: guide.publishedDate,
    inLanguage: 'es-ES',
    author: {
      '@type': 'Organization',
      name: guide.author,
      url: BASE_URL,
    },
    publisher: {
      '@type': 'Organization',
      name: 'Whiskey Europe',
      url: BASE_URL,
      logo: {
        '@type': 'ImageObject',
        url: `${BASE_URL}/icon.png`,
      },
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': pageUrl,
    },
  };

  const breadcrumbSchema = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      {
        '@type': 'ListItem',
        position: 1,
        name: 'Inicio',
        item: BASE_URL,
      },
      {
        '@type': 'ListItem',
        position: 2,
        name: 'España',
        item: `${BASE_URL}/es`,
      },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Guías de Compra',
        item: `${BASE_URL}/es/blog`,
      },
      {
        '@type': 'ListItem',
        position: 4,
        name: guide.h1,
        item: pageUrl,
      },
    ],
  };

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: guide.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <CartProvider>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div lang="es-ES" className="min-h-screen bg-white text-black flex flex-col justify-between">
        <div>
          <Header />
          <EsSiloNav activeSlug="blog" />
          <EsGuideView guide={guide} />
        </div>

        <Footer />
        <CartDrawer />
        <QuickViewModal />
        <SearchOverlay />
        <CheckoutModal />
        <AgeVerificationModal />
      </div>
    </CartProvider>
  );
}
