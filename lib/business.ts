// Business facts shown on the site and in search-engine data.
// Source: the atelier's own Google Business Profile (checked 4 December 2026).
export const business = {
  name: 'By Erdoğan Gelinlik',
  phone: '+905325122100',
  phoneLabel: '0532 512 21 00',
  email: 'ispartaerdogangelinlik@gmail.com',
  street: 'Yayla Mahallesi, Cumhuriyet Caddesi No. 25/3',
  district: 'Merkez',
  city: 'Isparta',
  postalCode: '32100',
  instagram: 'https://www.instagram.com/_by_erdogan/',
  facebook: 'https://www.facebook.com/Ispartaerdogangelinlik',
  // Services as the business lists them on its Google profile.
  services: ['özel dikim gelinlik', 'özel dikim nişanlık', 'kaftan', 'kınalık', 'abiye', 'damatlık', 'smokin', 'takım elbise'],
  hours: [
    {days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'], opens: '09:30', closes: '18:00'}
  ],
  hoursLabel: 'Pazartesi–Cumartesi 09.30–18.00, Pazar kapalı'
} as const;

/** Public site address; set SITE_URL once the custom domain is connected. */
export function siteUrl(): string {
  return (process.env.SITE_URL || 'https://by-erdogan-gelinlik.tsadik04.workers.dev').replace(/\/$/, '');
}
