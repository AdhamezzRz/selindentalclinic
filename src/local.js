/** Content for the "dentist in New Cairo" page. Facts come from src/config.js. */
const config = require('./config');
const c = config.contact;
const q = (en, ar, aEn, aAr) => ({ q: { en, ar }, a: { en: aEn, ar: aAr } });

module.exports = {
  title: { en: 'Cosmetic Dentist in New Cairo, Mivida', ar: 'طبيب تجميل أسنان في القاهرة الجديدة، ميفيدا' },
  heading: { en: 'Your cosmetic dentist in New Cairo', ar: 'طبيب تجميل أسنانك في القاهرة الجديدة' },
  description: {
    en: 'SÉLIN Dental Aesthetics is a cosmetic dental clinic in Eterna Healthcare City, Mivida, New Cairo. Veneers, smile design, implants and whitening.',
    ar: 'سيلين عيادة تجميل أسنان في إيترنا هيلثكير سيتي، ميفيدا، القاهرة الجديدة. فينير وتصميم ابتسامة وزراعة وتبييض مع د. وليد زكي ود. محمد خالد.',
  },
  answer: {
    en: 'SÉLIN Dental Aesthetics is a cosmetic dental clinic in Eterna Healthcare City, Mivida, New Cairo, led by its founders Dr. Walid Zaki and Dr. Mohammed Khaled. The clinic focuses on porcelain veneers and digital smile design, and also offers implants, whitening, aligners, crowns and general care.',
    ar: 'سيلين لتجميل الأسنان عيادة في إيترنا هيلثكير سيتي بكمبوند ميفيدا في القاهرة الجديدة، يقودها مؤسساها د. وليد زكي ود. محمد خالد. تركز العيادة على فينير البورسلين والتصميم الرقمي للابتسامة، وتقدم أيضًا الزراعة والتبييض والتقويم الشفاف والتيجان والعناية العامة.',
  },
  faq: [
    q('Where is SÉLIN Dental Aesthetics?', 'أين تقع عيادة سيلين لتجميل الأسنان؟',
      `${c.address.en}. The directions link on this page opens it in Google Maps.`,
      `${c.address.ar}. يفتح رابط الاتجاهات في هذه الصفحة الموقع على خرائط جوجل.`),
    q('Is the clinic close to the Fifth Settlement?', 'هل العيادة قريبة من التجمع الخامس؟',
      'Yes. Mivida is in New Cairo, on the extension of South 90th Street, the main road through the Fifth Settlement.',
      'نعم. يقع ميفيدا في القاهرة الجديدة على امتداد شارع التسعين الجنوبي، وهو الشارع الرئيسي في التجمع الخامس.'),
    q('Who are the dentists at SÉLIN?', 'من هم أطباء سيلين؟',
      'Dr. Walid Zaki and Dr. Mohammed Khaled, the clinic’s co-founders. Both work in fixed prosthodontics, the field of veneers, crowns and bridges.',
      'د. وليد زكي ود. محمد خالد، الشريكان المؤسسان. يعمل كلاهما في مجال التركيبات الثابتة، وهو تخصص الفينير والتيجان والجسور.'),
    q('Can I have my visit in English?', 'هل يمكن أن تكون زيارتي بالعربية أو الإنجليزية؟',
      'Yes. We look after guests in English and Arabic.',
      'نعم. نستقبل ضيوفنا بالعربية والإنجليزية.'),
    q('How do I book?', 'كيف أحجز؟',
      `Use the booking form, message us on WhatsApp or call ${c.phone}. Visits are by appointment.`,
      `استخدم نموذج الحجز أو راسلنا على واتساب أو اتصل على ${c.phone}. الزيارات بموعد مسبق.`),
  ],
};
