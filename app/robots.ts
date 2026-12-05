import type {MetadataRoute} from 'next';
import {siteUrl} from '../lib/business';
export const dynamic = 'force-dynamic';

export default function robots(): MetadataRoute.Robots {
  return {
    // Dress photos live under /api/media/ and must stay crawlable for image search and link previews.
    rules: [{userAgent: '*', allow: ['/', '/api/media/'], disallow: ['/yonetim', '/favoriler', '/api/']}],
    sitemap: siteUrl() + '/sitemap.xml'
  };
}
