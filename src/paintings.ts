import { getCollection, type CollectionEntry } from 'astro:content';

export type Painting = CollectionEntry<'paintings'>;

export async function getPaintings() {
  const all = await getCollection('paintings');
  return all.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

const inches = (cm: number) => Math.round((cm / 2.54) * 2) / 2;

export function sizeCm({ width, height }: Painting['data']) {
  return `${height} × ${width} cm`;
}

export function sizeIn({ width, height }: Painting['data']) {
  return `${inches(height)} × ${inches(width)} in`;
}

export const statusText: Record<Painting['data']['status'], string> = {
  available: 'Available',
  sold: 'Sold',
  'not-for-sale': 'Private collection',
};
