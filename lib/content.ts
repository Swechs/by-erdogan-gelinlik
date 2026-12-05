// Shared text for the About and FAQ pages; the FAQ also feeds the FAQPage structured data.
// Every answer rests on facts the business has published (Google profile, Instagram, this site).
import {business} from './business';

export const faqs: {q: string, a: string}[] = [
  {q: 'By Erdoğan Gelinlik nerede?', a: `Atölyemiz ${business.street}, ${business.district}/${business.city} adresindedir. Sitedeki “Yol tarifi al” bağlantısıyla Google Haritalar üzerinden yol tarifi alabilirsiniz.`},
  {q: 'Çalışma saatleriniz nedir?', a: `${business.hoursLabel}.`},
  {q: 'Prova için randevu almam gerekiyor mu?', a: 'Evet. Size ayıracağımız zamanı planlayabilmek için provaları randevuyla yapıyoruz. Randevu sayfasındaki formu doldurduğunuzda talebiniz WhatsApp’ta hazır bir mesaj olarak açılır; dilerseniz bizi telefonla da arayabilirsiniz.'},
  {q: 'Hangi ürünleri hazırlıyorsunuz?', a: 'Gelinlik ve nişanlık başta olmak üzere kaftan, kınalık, abiye, damatlık, smokin ve takım elbise hazırlıyoruz.'},
  {q: 'Özel dikim gelinlik yapıyor musunuz?', a: 'Evet, özel dikim gelinlik hazırlıyoruz. Model, kumaş ve ölçü ayrıntılarını provada birlikte konuşuyoruz.'},
  {q: 'Gelinlik fiyatları ne kadar?', a: 'Fiyat; model, kumaş ve özel dikim ayrıntılarına göre değişir. Beğendiğiniz modelin kodunu WhatsApp’tan yazarsanız size güncel bilgiyi iletelim.'},
  {q: 'Sitedeki gelinlik fotoğrafları gerçek mi?', a: 'Her modelin galerisinin son karesi gelinliğin mağazamızdaki gerçek fotoğrafıdır. Manken üzerindeki görseller ise bu gerçek fotoğraftan yapay zekâ ile hazırlanmıştır; gelinliği en doğru şekilde provada görürsünüz.'},
  {q: 'Beğendiğim modeli nasıl belirtebilirim?', a: 'Her modelin bir kodu var (ör. BTL-2751). Randevu formunda modeli seçebilir ya da kodu WhatsApp mesajınıza yazabilirsiniz.'}
];

export const about = {
  title: 'Hakkımızda',
  lead: `By Erdoğan Gelinlik, Isparta’da ${business.street.split(',')[1]?.trim() || 'Cumhuriyet Caddesi'} üzerinde gelin adaylarını ağırlayan bir gelinlik atölyesidir.`,
  paragraphs: [
    'Gelinlik ve nişanlık başta olmak üzere kaftan, kınalık, abiye, damatlık, smokin ve takım elbise hazırlıyoruz. Koleksiyondaki her modeli atölyede, aynanın karşısında birlikte deniyor; kumaşı, kalıbı ve ayrıntıları size göre konuşuyoruz.',
    'Provalarımızı randevuyla yapıyoruz. Böylece size ayırdığımız zaman yalnızca sizin oluyor; aklınızdaki silüeti, düğün mekânını ve tarzınızı rahatça paylaşabiliyorsunuz.',
    'Sitemizdeki koleksiyonda her modelin mağazadaki gerçek fotoğrafını ve manken üzerindeki görünümünü bulabilirsiniz. Beğendiğiniz modelin kodunu not alın, provaya gelirken birlikte bakalım.'
  ]
};

// Five-star reviews copied word for word from the atelier's public Google Maps listing (checked 5 December 2026).
// Only first name and surname initial are shown. Update the rating and count when the profile changes.
export const googleReviews = {
  rating: '4,4',
  count: 81,
  url: 'https://maps.google.com/?cid=6516299825085946883',
  items: [
    {name: 'Ayşenur K.', when: '3 ay önce', text: 'O kadar çok çeşit var ki. Her zevke hitap edeceğini düşünüyorum. Ben denediğim ilk gelinliği kiraladım. Çalışanlar güler yüzlü ve eğlencelilerdi. Sırf para kazanmak için size yakışmayan şeyi yakışmış gibi göstermiyorlar. Düğünden önce teslim alma, düğünden sonra teslim etme sürecinde de çok kolaylık sağladılar.'},
    {name: 'İrem C.', when: 'bir ay önce', text: 'Gelinliğim o kadar güzeldi ki… özellikle Gözde hanıma çok teşekkür ederim benimle inanılmaz güzel ilgilendi ve gelinliğimin üzerine harika eklemeler yaptı.. iyi ki burayı tercih etmişim'},
    {name: 'Buse E.', when: '2 ay önce', text: 'Gelinliğimi burdan aldık mağazada herkesin zevkine hitap edebilecek bir sürü güzel model var ama benim gelinliğim de gerçekten efsaneydi… Ayşegül ablanın tüm süreç boyunca ilgi alakası çok güzeldi… çok memnun kaldım, elinize emeğinize sağlık gerçekten çok teşekkür ederim'},
    {name: 'Melek Ü.', when: '5 ay önce', text: 'Nişanımda çok güzel ilgilendiler güler yüzleriyle olsun sorunsuz geçti her şey mükemmel biryer'}
  ]
};
