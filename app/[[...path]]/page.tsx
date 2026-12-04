import {notFound} from 'next/navigation';
import {publicData} from '../../lib/backend';
import {business, siteUrl} from '../../lib/business';
import Atelier from '../../components/Atelier';
import type {Metadata} from 'next';
import type {Data, Model} from '../../components/types';
export const dynamic = 'force-dynamic';
type P = {params: Promise<{path?: string[]}>, searchParams: Promise<{model?: string}>};

const titles: Record<string, string> = {koleksiyon: 'Gelinlik Koleksiyonu', hikayeler: 'Atölye Günlüğü', favoriler: 'Favoriler', randevu: 'Prova Randevusu', gizlilik: 'Gizlilik ve KVKK', yonetim: 'Atölye Yönetimi'};
const descriptions: Record<string, string> = {
  '': 'Isparta’da özel dikim gelinlik, nişanlık ve kaftan. By Erdoğan koleksiyonunu inceleyin, Cumhuriyet Caddesi’ndeki atölyemizde prova randevusu alın.',
  koleksiyon: 'By Erdoğan gelinlik koleksiyonu: prenses ve A kesim modelleri önden, yandan ve arkadan inceleyin, beğendiğiniz model için Isparta’da prova randevusu alın.',
  hikayeler: 'Kumaşlar, silüetler ve prova günü üzerine By Erdoğan atölye notları.',
  randevu: 'Isparta’daki By Erdoğan atölyesinde gelinlik provası için randevu alın. ' + business.hoursLabel + '.',
  gizlilik: 'By Erdoğan Gelinlik gizlilik ve KVKK aydınlatma metni.'
};
const absolute = (path: string) => path.startsWith('http') ? path : siteUrl() + path;
const modelTitle = (m: Model) => m.name + ' ' + m.silhouette + ' Gelinlik';

export async function generateMetadata({params}: P): Promise<Metadata> {
  const [s = '', id] = (await params).path || [];
  const d = await publicData() as Data;
  const m = s === 'koleksiyon' ? d.models.find(x => x.id === id) : undefined;
  const article = s === 'hikayeler' ? d.content.stories.find(x => x.id === id) : undefined;
  const path = '/' + [s, id].filter(Boolean).join('/');
  const title = m ? modelTitle(m) : article?.title || titles[s];
  const description = m?.description || article?.intro || descriptions[s] || descriptions[''];
  const image = absolute(m?.images[0] || (article ? article.image : d.content.hero));
  return {
    metadataBase: new URL(siteUrl()),
    ...(title ? {title} : {}),
    description,
    alternates: {canonical: path === '/' ? '/' : path},
    robots: {index: !['yonetim', 'favoriler'].includes(s), follow: true},
    openGraph: {type: 'website', locale: 'tr_TR', siteName: business.name, url: path, title: title ? title + ' | By Erdoğan' : business.name + ' | Isparta Gelinlik Atölyesi', description, images: [{url: image}]},
    twitter: {card: 'summary_large_image', images: [image]}
  };
}

// Structured data for search engines: the atelier itself, plus the dress on product pages.
function structuredData(d: Data, section: string, id?: string) {
  const store = {
    '@type': 'ClothingStore',
    '@id': siteUrl() + '/#atolye',
    name: business.name,
    description: 'Isparta’da ' + business.services.join(', ') + '.',
    url: siteUrl() + '/',
    telephone: business.phone,
    image: absolute(d.content.hero),
    logo: absolute('/images/logo-charcoal.png'),
    address: {'@type': 'PostalAddress', streetAddress: business.street, addressLocality: business.district, addressRegion: business.city, postalCode: business.postalCode, addressCountry: 'TR'},
    openingHoursSpecification: business.hours.map(h => ({'@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes})),
    sameAs: [business.instagram]
  };
  const graph: object[] = [store];
  const m = section === 'koleksiyon' ? d.models.find(x => x.id === id) : undefined;
  if (m) graph.push({
    '@type': 'ItemPage',
    name: modelTitle(m),
    url: siteUrl() + '/koleksiyon/' + m.id,
    primaryImageOfPage: absolute(m.images[0]),
    description: m.description,
    breadcrumb: {'@type': 'BreadcrumbList', itemListElement: [
      {'@type': 'ListItem', position: 1, name: 'Ana sayfa', item: siteUrl() + '/'},
      {'@type': 'ListItem', position: 2, name: 'Koleksiyon', item: siteUrl() + '/koleksiyon'},
      {'@type': 'ListItem', position: 3, name: m.name}
    ]}
  });
  // "<" is escaped so the JSON can never close the script element.
  return JSON.stringify({'@context': 'https://schema.org', '@graph': graph}).replace(/</g, '\\u003c');
}

export default async function Page({params, searchParams}: P) {
  const path = (await params).path || [], d = await publicData() as Data, [s, id] = path;
  const model = (await searchParams).model;
  if (path.length > 2 || (s && !Object.hasOwn(titles, s)) || (id && !(s === 'koleksiyon' && d.models.some(v => v.id === id)) && !(s === 'hikayeler' && d.content.stories.some(v => v.id === id)))) notFound();
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: structuredData(d, s || '', id)}}/>
    <Atelier data={d} initialPath={'/' + path.join('/') + (s === 'randevu' && model ? '?model=' + encodeURIComponent(model) : '')}/>
  </>;
}
