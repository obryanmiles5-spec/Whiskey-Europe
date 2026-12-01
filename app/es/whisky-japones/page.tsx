import React from 'react';
import { notFound } from 'next/navigation';
import { getEsCategoryBySlug } from '@/lib/es-categories';
import { buildEsCategoryMetadata } from '@/lib/es-metadata';
import EsCategoryPageShell from '@/components/es/EsCategoryPageShell';

const category = getEsCategoryBySlug('whisky-japones')!;

export const metadata = buildEsCategoryMetadata(category);

export default function EsWhiskyJaponesPage() {
  if (!category) notFound();
  return <EsCategoryPageShell category={category} />;
}
