import { getCollection, type CollectionEntry } from 'astro:content';

export type Painting = CollectionEntry<'paintings'>;

export async function getPaintings() {
  const all = await getCollection('paintings');
  return all.sort((a, b) => a.data.order - b.data.order || b.data.year - a.data.year);
}

export function sizeCm({ width, height }: Painting['data']) {
  return `${height} × ${width} ס״מ`;
}

export const statusText: Record<Painting['data']['status'], string> = {
  available: 'זמין',
  sold: 'נמכר',
  'not-for-sale': 'אוסף פרטי',
};
