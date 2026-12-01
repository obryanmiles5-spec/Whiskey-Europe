import React from 'react';
import { notFound } from 'next/navigation';
import { getEsCategoryBySlug } from '@/lib/es-categories';
import { buildEsCategoryMetadata } from '@/lib/es-metadata';
import EsCategoryPageShell from '@/components/es/EsCategoryPageShell';

const category = getEsCategoryBySlug('rare-old-whisky')!;

export const metadata = buildEsCategoryMetadata(category);

export default function EsRareOldWhiskyPage() {
  if (!category) notFound();
  return <EsCategoryPageShell category={category} />;
}
