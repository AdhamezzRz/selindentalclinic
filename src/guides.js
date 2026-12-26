/**
 * Guides written by the SÉLIN team (no `author`: they are not signed by a doctor).
 * Once a doctor has reviewed one, add `author: 'walid-zaki'` or 'mohammed-khaled'.
 */
const b = (en, ar) => ({ en, ar });
const DATE = '2026-12-26';

module.exports = [
  {
    slug: 'veneers-cost-in-egypt', date: DATE, treatment: 'porcelain-veneers', image: '/media/cases/case-05-after.jpg', readMins: 4,
    category: b('Planning', 'التخطيط'),
    title: b('How Much Do Veneers Cost in Egypt? What Shapes the Price', 'كم تكلفة الفينير في مصر؟ العوامل التي تحدد السعر'),
    excerpt: b('Why two quotes for “veneers” can be so different, and what to ask so you can compare them fairly.', 'لماذا يختلف سعر الفينير من عيادة لأخرى، وماذا تسأل لتقارن بين العروض بعدل.'),
    answer: b(
      'Veneers in Egypt are usually priced per tooth. The total depends on the material (composite costs less than porcelain), the number of teeth, the laboratory work, the dentist’s experience, and any treatment needed first. Ask for a written quote that names the material and lists what is included. At SÉLIN you receive a written plan and cost before anything begins.',
      'يُحسب سعر الفينير في مصر عادةً لكل سن. ويعتمد الإجمالي على الخامة (الكومبوزيت أقل تكلفة من البورسلين) وعدد الأسنان وعمل المعمل وخبرة الطبيب وأي علاج مطلوب أولًا. اطلب عرضًا مكتوبًا يذكر الخامة وما يشمله السعر. في سيلين تحصل على خطة وتكلفة مكتوبة قبل البدء بأي شيء.'),
    sections: [
      { h: b('What changes the price', 'ما الذي يغير السعر'), list: [
        b('Material: composite, or a porcelain such as lithium disilicate or zirconia.', 'الخامة: كومبوزيت، أو بورسلين مثل الإيماكس (ليثيوم ديسيليكات) أو الزركونيا.'),
        b('Number of teeth: a single tooth, or the full smile line.', 'عدد الأسنان: سن واحد أو خط الابتسامة بالكامل.'),
        b('Design and laboratory work: planning, mock-up and hand finishing take time.', 'التصميم وعمل المعمل: التخطيط والنموذج التجريبي واللمسات اليدوية تحتاج وقتًا.'),
        b('Treatment needed first: fillings, gum care, root canal treatment or alignment.', 'العلاج المطلوب أولًا: حشوات أو علاج لثة أو علاج عصب أو تقويم.'),
      ] },
      { h: b('Questions to ask before you compare quotes', 'أسئلة تطرحها قبل مقارنة العروض'), list: [
        b('Which material exactly, and who makes the veneers?', 'ما الخامة بالتحديد، ومن يصنع الفينير؟'),
        b('Are the consultation, scans, mock-up and temporaries included?', 'هل يشمل السعر الاستشارة والمسح والنموذج التجريبي والتركيب المؤقت؟'),
        b('How much of my natural tooth will be shaped?', 'ما مقدار ما سيُبرد من السن الطبيعي؟'),
        b('What happens if one chips or comes loose?', 'ماذا يحدث إذا انكسرت قشرة أو انفكت؟'),
      ] },
      { h: b('When the lowest price costs more', 'متى يكون السعر الأقل أكثر تكلفة'), p: [
        b('Porcelain veneers are usually permanent, because the enamel under them has been shaped. Replacing poor work means treating the same teeth again. It is worth seeing a clinic’s real cases, and trying your design, before you agree.', 'فينير البورسلين قرار دائم في الغالب، لأن المينا تحته تم تشكيلها. واستبدال عمل غير جيد يعني علاج الأسنان نفسها مرة أخرى. لذلك يستحق الأمر أن ترى حالات العيادة الحقيقية وتجرب تصميمك قبل الموافقة.'),
      ] },
    ],
    takeaways: [
      b('Compare the material and what is included, not just the number.', 'قارن الخامة وما يشمله السعر، لا الرقم فقط.'),
      b('Ask for the plan and cost in writing.', 'اطلب الخطة والتكلفة مكتوبة.'),
      b('Try a mock-up before you commit.', 'جرب نموذجًا قبل أن تلتزم.'),
    ],
    faq: [
      { q: b('Are veneers priced per tooth or per smile?', 'هل يُحسب سعر الفينير بالسن أم للابتسامة كاملة؟'), a: b('Most clinics in Egypt quote per tooth. Some also offer a total for a full smile, so check how many teeth it covers.', 'تحسب معظم العيادات في مصر السعر لكل سن، وبعضها يقدم سعرًا إجماليًا للابتسامة، فتأكد من عدد الأسنان التي يشملها.') },
      { q: b('Why is porcelain more expensive than composite?', 'لماذا البورسلين أغلى من الكومبوزيت؟'), a: b('Porcelain is made in a laboratory and resists stains better. Composite is shaped directly on the tooth, often in one visit, but it usually needs polishing or repair sooner.', 'يُصنع البورسلين في المعمل ويقاوم التصبغ بشكل أفضل. أما الكومبوزيت فيُشكل مباشرة على السن، غالبًا في زيارة واحدة، لكنه يحتاج عادةً إلى تلميع أو إصلاح في وقت أقرب.') },
    ],
  },
  {
    slug: 'hollywood-smile-guide', date: DATE, treatment: 'digital-smile-design', image: '/media/cases/case-02-after.jpg', readMins: 4,
    category: b('Smile design', 'تصميم الابتسامة'),
    title: b('What Is a Hollywood Smile, and Can It Look Natural?', 'ما هي هوليود سمايل؟ وهل يمكن أن تبدو طبيعية؟'),
    excerpt: b('What the phrase really means, the treatments behind it, and how to keep the result yours.', 'المعنى الحقيقي للمصطلح، والعلاجات وراءه، وكيف تظل النتيجة شبهك أنت.'),
    answer: b(
      'A Hollywood smile is not one treatment. It is a popular name for a bright, even smile, usually created with porcelain veneers and sometimes with whitening, crowns, aligners or gum shaping. It can look natural when the shade, shape and texture are designed for your face instead of copied from a photo.',
      'هوليود سمايل ليست علاجًا واحدًا، بل اسم شائع لابتسامة مشرقة ومتناسقة تُصنع غالبًا بفينير البورسلين، وأحيانًا مع التبييض أو التيجان أو التقويم الشفاف أو تشكيل اللثة. ويمكن أن تبدو طبيعية عندما يُصمم اللون والشكل والملمس لوجهك أنت بدلًا من نسخها من صورة.'),
    sections: [
      { h: b('Which treatments are involved?', 'ما العلاجات المستخدمة؟'), list: [
        b('Whitening, when shape and alignment are already good.', 'التبييض، عندما يكون الشكل والاصطفاف جيدين بالفعل.'),
        b('Veneers, to change colour, shape and length together.', 'الفينير، لتغيير اللون والشكل والطول معًا.'),
        b('Crowns, for teeth that also need protection.', 'التيجان، للأسنان التي تحتاج حماية أيضًا.'),
        b('Aligners first, when crowding is the main concern.', 'التقويم الشفاف أولًا، عندما يكون التزاحم هو المشكلة الأساسية.'),
      ] },
      { h: b('What makes it look natural', 'ما الذي يجعلها طبيعية'), p: [
        b('Natural teeth are not one flat white. They have soft translucency at the edges, small differences between neighbours and a gentle surface texture. A design that follows your lips, face and skin tone will feel like you on a very good day.', 'الأسنان الطبيعية ليست بيضاء بلون واحد مسطح. ففيها شفافية ناعمة عند الحواف، واختلافات بسيطة بين الأسنان المتجاورة، وملمس هادئ. التصميم الذي يتبع شفتيك ووجهك ولون بشرتك يبدو وكأنه أنت في أجمل حالاتك.'),
      ] },
      { h: b('Before you decide', 'قبل أن تقرر'), p: [
        b('Ask to see the design on your own face and to try it as a mock-up. Speak, smile and look at it in daylight. If something feels too long or too white, that is the moment to change it.', 'اطلب رؤية التصميم على وجهك أنت وتجربته كنموذج. تحدث وابتسم وانظر إليه في ضوء النهار. وإن بدا شيء ما أطول أو أكثر بياضًا مما تحب، فهذه هي اللحظة المناسبة لتغييره.'),
      ] },
    ],
    takeaways: [
      b('It is a result, not a single procedure.', 'هي نتيجة وليست إجراءً واحدًا.'),
      b('The whitest shade is rarely the most natural one.', 'أكثر الدرجات بياضًا نادرًا ما تكون الأكثر طبيعية.'),
      b('Try your design before treatment begins.', 'جرب تصميمك قبل بدء العلاج.'),
    ],
    faq: [
      { q: b('Does a Hollywood smile need veneers on every tooth?', 'هل تحتاج هوليود سمايل إلى فينير لكل الأسنان؟'), a: b('No. Usually only the teeth that show when you smile are included, and some people reach the result with whitening alone.', 'لا. عادةً تشمل فقط الأسنان الظاهرة عند الابتسام، وبعض الناس يصلون إلى النتيجة بالتبييض وحده.') },
      { q: b('Is it the same as snap-on veneers?', 'هل هي نفسها الفينير المتحرك؟'), a: b('No. Snap-on covers are removable and sit over the teeth. Porcelain veneers are thin, bonded to the teeth and stay in place.', 'لا. الفينير المتحرك غطاء يُركب ويُزال فوق الأسنان، أما فينير البورسلين فرقيق ومثبت على الأسنان ويبقى في مكانه.') },
    ],
  },
  {
    slug: 'emax-vs-zirconia-veneers', date: DATE, treatment: 'porcelain-veneers', image: '/media/cases/case-07-after.jpg', readMins: 4,
    category: b('Materials', 'الخامات'),
    title: b('E-max vs. Zirconia Veneers: What Is the Difference?', 'الفرق بين فينير الإيماكس والزركونيا'),
    excerpt: b('Two excellent ceramics with different strengths. Here is how dentists choose between them.', 'خامتان ممتازتان لكل منهما نقاط قوة مختلفة. إليك كيف يختار الأطباء بينهما.'),
    answer: b(
      'E-max is a brand of lithium disilicate, a glass ceramic valued for its enamel-like translucency and strong bond to the tooth. Zirconia is generally stronger and more opaque, which helps with dark teeth, crowns and heavy bites. For front veneers on healthy teeth many dentists prefer lithium disilicate, but the right choice depends on your teeth.',
      'الإيماكس اسم تجاري لخزف زجاجي من الليثيوم ديسيليكات، يتميز بشفافية قريبة من المينا وبقوة التصاقه بالسن. أما الزركونيا فهي أقوى عمومًا وأقل شفافية، وتفيد مع الأسنان الداكنة والتيجان وقوة الإطباق العالية. يفضل كثير من الأطباء الليثيوم ديسيليكات للفينير الأمامي على الأسنان السليمة، لكن الاختيار الصحيح يعتمد على أسنانك.'),
    sections: [
      { h: b('Where lithium disilicate shines', 'متى يتفوق الإيماكس'), list: [
        b('Front teeth, where light passing through matters most.', 'الأسنان الأمامية، حيث يهم مرور الضوء أكثر من أي شيء.'),
        b('Healthy teeth with enough enamel for a strong bond.', 'الأسنان السليمة التي بها مينا كافية لالتصاق قوي.'),
      ] },
      { h: b('Where zirconia helps', 'متى تفيد الزركونيا'), list: [
        b('Crowns and bridges, especially on back teeth.', 'التيجان والجسور، خاصة على الأسنان الخلفية.'),
        b('Dark teeth or metal posts that need to be masked.', 'الأسنان الداكنة أو الدعامات المعدنية التي يجب إخفاؤها.'),
        b('People who clench or grind, alongside a night guard.', 'من يضغطون على أسنانهم، مع واقٍ ليلي.'),
      ] },
      { h: b('Material is only part of the result', 'الخامة جزء من النتيجة فقط'), p: [
        b('Newer zirconia is more translucent than it used to be, and a well-made veneer in either ceramic can look beautiful. The design, the preparation, the ceramist and the bonding matter just as much as the name of the material.', 'أصبحت أنواع الزركونيا الحديثة أكثر شفافية من السابق، ويمكن أن يبدو الفينير المتقن جميلًا بأي من الخامتين. فالتصميم والتحضير وفني الخزف وطريقة اللصق لا تقل أهمية عن اسم الخامة.'),
      ] },
    ],
    takeaways: [
      b('Lithium disilicate: more translucent, bonds very well.', 'الإيماكس: أكثر شفافية والتصاقه ممتاز.'),
      b('Zirconia: stronger and better at hiding dark colour.', 'الزركونيا: أقوى وأفضل في إخفاء اللون الداكن.'),
      b('Your teeth and bite decide, not the trend.', 'أسنانك وإطباقك هما ما يحدد الاختيار، لا الموضة.'),
    ],
    faq: [
      { q: b('Which lasts longer, E-max or zirconia?', 'أيهما يدوم أكثر، الإيماكس أم الزركونيا؟'), a: b('Both can last many years with good care. Bite, bonding and oral hygiene usually matter more than the material alone.', 'كلاهما قد يدوم سنوات طويلة مع العناية الجيدة. وعادةً يكون الإطباق وجودة اللصق ونظافة الفم أهم من الخامة وحدها.') },
      { q: b('Can I choose the material myself?', 'هل يمكنني اختيار الخامة بنفسي؟'), a: b('You can share your preference, and your dentist should explain what suits each tooth and why. Sometimes one smile uses both.', 'يمكنك أن تخبرنا بتفضيلك، وعلى طبيبك أن يشرح ما يناسب كل سن ولماذا. وأحيانًا تجمع الابتسامة الواحدة بين الخامتين.') },
    ],
  },
  {
    slug: 'travelling-to-cairo-for-veneers', date: DATE, treatment: 'porcelain-veneers', image: '/media/tour/t07.jpg', readMins: 4,
    category: b('Visiting guests', 'ضيوف من الخارج'),
    title: b('Travelling to Cairo for Veneers: How to Plan Your Visit', 'السفر إلى القاهرة لعمل الفينير: كيف تخطط لزيارتك'),
    excerpt: b('For guests flying in from abroad, and Egyptians home for the holidays: what to arrange before you land.', 'للقادمين من الخارج والمصريين العائدين في الإجازة: ما الذي ترتبه قبل الوصول.'),
    answer: b(
      'Porcelain veneers typically take 2–3 visits, so many people can plan them around a single trip. Send clear photos and any recent X-rays first, agree the likely plan and written cost, and keep a few spare days for adjustments. The exact timing is only confirmed after an examination, because fillings or gum treatment may need to come first.',
      'يحتاج فينير البورسلين عادةً من 2 إلى 3 زيارات، لذلك يستطيع كثيرون ترتيبه خلال رحلة واحدة. أرسل صورًا واضحة وأي أشعة حديثة أولًا، واتفق على الخطة المتوقعة والتكلفة المكتوبة، واترك أيامًا إضافية للتعديلات. لا يتأكد الموعد النهائي إلا بعد الفحص، فقد تحتاج إلى حشوات أو علاج لثة أولًا.'),
    sections: [
      { h: b('Before you book flights', 'قبل حجز الطيران'), list: [
        b('Message the clinic with photos of your smile and what you would like to change.', 'راسل العيادة بصور ابتسامتك وما تود تغييره.'),
        b('Share your medical history, medicines and any recent X-rays.', 'شارك تاريخك الطبي وأدويتك وأي أشعة حديثة.'),
        b('Ask how many visits are likely and how many days lie between them.', 'اسأل عن عدد الزيارات المتوقع والأيام بينها.'),
      ] },
      { h: b('What a trip can look like', 'كيف تبدو الرحلة'), list: [
        b('First visit: examination, photos, digital scan and smile design.', 'الزيارة الأولى: فحص وتصوير ومسح رقمي وتصميم الابتسامة.'),
        b('Next: mock-up approval, gentle preparation and temporaries.', 'بعدها: الموافقة على النموذج والتحضير اللطيف والتركيب المؤقت.'),
        b('Final visit: bonding, polishing and a bite check.', 'الزيارة الأخيرة: التثبيت والتلميع ومراجعة الإطباق.'),
      ] },
      { h: b('A guest’s experience', 'تجربة إحدى ضيفاتنا'), p: [
        b('Nour flew to SÉLIN from the United States for her veneers. In her video on our homepage she says the process took less than a week. Her timing is her own: yours depends on your teeth and your plan.', 'سافرت نور من الولايات المتحدة إلى سيلين لعمل الفينير، وتقول في الفيديو على صفحتنا الرئيسية إن العملية استغرقت أقل من أسبوع. هذه مدة حالتها هي، أما مدتك فتعتمد على أسنانك وخطتك.'),
      ] },
      { h: b('After you fly home', 'بعد عودتك'), p: [
        b('Ask for a record of the material and shade used, and keep it for any dentist who sees you later. Regular cleaning and a night guard, if you grind, help protect the result wherever you live.', 'اطلب بيانًا بالخامة والدرجة المستخدمة واحتفظ به لأي طبيب يتابعك لاحقًا. ويساعد التنظيف الدوري والواقي الليلي، إن كنت تضغط على أسنانك، على حماية النتيجة أينما كنت.'),
      ] },
    ],
    takeaways: [
      b('Send photos and records before you travel.', 'أرسل الصور والملفات قبل السفر.'),
      b('Leave spare days at the end of the trip.', 'اترك أيامًا إضافية في نهاية الرحلة.'),
      b('Implants need months of healing, so plan them differently.', 'الزراعة تحتاج شهورًا للالتئام، فخطط لها بشكل مختلف.'),
    ],
    faq: [
      { q: b('Can I get dental implants in one trip?', 'هل يمكن عمل زراعة الأسنان في رحلة واحدة؟'), a: b('Usually not completely. Implants commonly need 3–6 months to heal before the final crown, so expect a second visit.', 'غالبًا لا تكتمل في رحلة واحدة. تحتاج الزراعة عادةً من 3 إلى 6 أشهر للالتئام قبل التاج النهائي، فتوقع زيارة ثانية.') },
      { q: b('How far is SÉLIN from Cairo International Airport?', 'هل سيلين قريبة من مطار القاهرة الدولي؟'), a: b('The clinic is in Mivida, New Cairo, on the same eastern side of the city as the airport. Check live traffic for the drive time.', 'تقع العيادة في ميفيدا بالقاهرة الجديدة، في شرق المدينة مثل المطار. راجع حالة المرور لمعرفة زمن الطريق.') },
    ],
  },
  {
    slug: 'how-to-choose-a-cosmetic-dentist', date: DATE, treatment: 'digital-smile-design', image: '/media/tour/t02.jpg', readMins: 4,
    category: b('Planning', 'التخطيط'),
    title: b('How to Choose a Cosmetic Dentist in New Cairo: 7 Questions to Ask', 'كيف تختار طبيب تجميل الأسنان في القاهرة الجديدة: 7 أسئلة مهمة'),
    excerpt: b('A simple checklist you can take to any clinic, including ours.', 'قائمة بسيطة يمكنك استخدامها في أي عيادة، بما فيها عيادتنا.'),
    answer: b(
      'Choose a cosmetic dentist by looking at their training, their own before-and-after cases, and how they plan. Ask who will treat you, whether you can try the design first, which materials they use, how much tooth will be shaped, and for a written cost. A good dentist is comfortable with every one of these questions, and will also tell you when you need less treatment.',
      'اختر طبيب تجميل الأسنان بالنظر إلى تأهيله وحالاته الحقيقية قبل وبعد وطريقة تخطيطه. اسأل من سيعالجك، وهل يمكنك تجربة التصميم أولًا، وما الخامات المستخدمة، وما مقدار ما سيُبرد من السن، واطلب تكلفة مكتوبة. الطبيب الجيد يرحب بكل هذه الأسئلة، ويخبرك أيضًا عندما تحتاج إلى علاج أقل.'),
    sections: [
      { h: b('The seven questions', 'الأسئلة السبعة'), list: [
        b('What is your training in veneers, crowns or prosthodontics?', 'ما تأهيلك في الفينير أو التيجان أو التركيبات؟'),
        b('Can I see cases that you treated yourself?', 'هل يمكنني رؤية حالات عالجتها بنفسك؟'),
        b('Can I try my new smile as a mock-up first?', 'هل يمكنني تجربة ابتسامتي الجديدة كنموذج أولًا؟'),
        b('How much of my natural tooth will be shaped?', 'ما مقدار ما سيُبرد من أسناني الطبيعية؟'),
        b('Which material do you suggest, and why?', 'ما الخامة التي تقترحها، ولماذا؟'),
        b('What is included in the written cost?', 'ماذا تشمل التكلفة المكتوبة؟'),
        b('What does follow-up look like?', 'كيف تكون المتابعة بعد العلاج؟'),
      ] },
      { h: b('Signs to slow down', 'علامات تدعوك للتمهل'), list: [
        b('You are pressed to decide on the same day.', 'الضغط عليك لاتخاذ القرار في اليوم نفسه.'),
        b('Nobody examines your gums and bite before talking about veneers.', 'لا أحد يفحص اللثة والإطباق قبل الحديث عن الفينير.'),
        b('The clinic cannot tell you which material will be used.', 'لا تستطيع العيادة إخبارك بالخامة التي ستُستخدم.'),
      ] },
      { h: b('How we answer them at SÉLIN', 'كيف نجيب عنها في سيلين'), p: [
        b('Dr. Walid Zaki and Dr. Mohammed Khaled work in fixed prosthodontics, the field of veneers, crowns and bridges. Every plan begins with a digital design, real cases are on our Cases page, and the plan and cost are written down before anything begins.', 'يعمل د. وليد زكي ود. محمد خالد في التركيبات الثابتة، وهو تخصص الفينير والتيجان والجسور. تبدأ كل خطة بتصميم رقمي، والحالات الحقيقية معروضة في صفحة الحالات، وتُكتب الخطة والتكلفة قبل البدء بأي شيء.'),
      ] },
    ],
    takeaways: [
      b('Ask to see real cases by the same dentist.', 'اطلب رؤية حالات حقيقية للطبيب نفسه.'),
      b('Design first, treatment second.', 'التصميم أولًا ثم العلاج.'),
      b('Get the plan and cost in writing.', 'احصل على الخطة والتكلفة مكتوبة.'),
    ],
    faq: [
      { q: b('What is a prosthodontist?', 'ما هو طبيب التركيبات؟'), a: b('A dentist whose field is restoring and replacing teeth with veneers, crowns, bridges and similar work.', 'طبيب أسنان مجاله ترميم الأسنان وتعويضها بالفينير والتيجان والجسور وما يشبهها.') },
      { q: b('Are online reviews enough to choose a dentist?', 'هل تكفي التقييمات على الإنترنت لاختيار الطبيب؟'), a: b('They help, but read them alongside real cases, training and how clearly your questions are answered in person.', 'تساعدك، لكن اقرأها مع الحالات الحقيقية والتأهيل ومدى وضوح الإجابة عن أسئلتك عند الزيارة.') },
    ],
  },
];
