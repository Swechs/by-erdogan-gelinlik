import type {MetadataRoute} from 'next';
import {publicData} from '../lib/backend';
import {siteUrl} from '../lib/business';
export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const d = await publicData();
  const base = siteUrl();
  return [
    {url: base + '/', changeFrequency: 'weekly', priority: 1},
    {url: base + '/koleksiyon', changeFrequency: 'weekly', priority: 0.9},
    {url: base + '/randevu', changeFrequency: 'monthly', priority: 0.8},
    {url: base + '/hakkimizda', changeFrequency: 'monthly', priority: 0.6},
    {url: base + '/sss', changeFrequency: 'monthly', priority: 0.6},
    ...d.models.map(m => ({url: base + '/koleksiyon/' + m.id, changeFrequency: 'monthly' as const, priority: 0.7, images: m.images.map(i => base + i)})),
    {url: base + '/hikayeler', changeFrequency: 'monthly', priority: 0.5},
    ...d.content.stories.map(s => ({url: base + '/hikayeler/' + s.id, changeFrequency: 'yearly' as const, priority: 0.4})),
    {url: base + '/gizlilik', changeFrequency: 'yearly', priority: 0.2}
  ];
}
