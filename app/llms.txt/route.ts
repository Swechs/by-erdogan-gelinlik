// Plain-text summary for AI assistants and answer engines (llms.txt convention).
import {publicData} from '../../lib/backend';
import {business, siteUrl} from '../../lib/business';
import {faqs, about} from '../../lib/content';
export const dynamic = 'force-dynamic';

export async function GET() {
  const d = await publicData();
  const base = siteUrl();
  const text = [
    '# ' + business.name,
    '',
    '> ' + about.lead + ' Gelinlik, nişanlık, kaftan, kınalık, abiye ve damatlık için özel dikim.',
    '',
    '## İşletme bilgileri',
    '- Adres: ' + business.street + ', ' + business.postalCode + ' ' + business.district + '/' + business.city,
    '- Telefon / WhatsApp: ' + business.phoneLabel,
    '- Çalışma saatleri: ' + business.hoursLabel,
    '- Instagram: ' + business.instagram,
    '- Prova randevusu: ' + base + '/randevu',
    '',
    '## Sayfalar',
    '- [Koleksiyon](' + base + '/koleksiyon): ' + d.models.length + ' gelinlik modeli; her modelde mağaza fotoğrafı ve yapay zekâ ile hazırlanmış manken görselleri',
    '- [Hakkımızda](' + base + '/hakkimizda)',
    '- [Sıkça sorulan sorular](' + base + '/sss)',
    '- [Prova randevusu](' + base + '/randevu)',
    '',
    '## Koleksiyon',
    ...d.models.map(m => '- [' + m.name + '](' + base + '/koleksiyon/' + m.id + '): ' + m.silhouette + '. ' + m.description),
    '',
    '## Sıkça sorulan sorular',
    ...faqs.flatMap(f => ['### ' + f.q, f.a, ''])
  ].join('\n');
  return new Response(text, {headers: {'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600'}});
}
