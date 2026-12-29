(() => {
  const translations = {
    'Homeopathic Physician • DHMS, BHMS': 'ہومیوپیتھک معالج • DHMS، BHMS',
    'Conditions': 'علاج کے شعبے',
    'About Doctor': 'ڈاکٹر کے بارے میں',
    'Consultation Fee': 'مشاورتی فیس',
    'Clinic Address': 'کلینک کا پتہ',
    'Open navigation menu': 'مینو کھولیں',
    'Close navigation menu': 'مینو بند کریں',
    'Primary navigation': 'مرکزی نیویگیشن',
    'Mobile navigation': 'موبائل نیویگیشن',
    'Online Consultations • Pakistan & International': 'آن لائن مشاورت • پاکستان اور بیرونِ ملک',
    'Homeopathic Care by Dr. Mudassir': 'ڈاکٹر مدثر کی ہومیوپیتھک نگہداشت',
    'Personalized homeopathic treatment based on your symptoms and health history—in Rawalpindi and online across Pakistan and worldwide.': 'آپ کی علامات اور طبی تاریخ کے مطابق انفرادی ہومیوپیتھک علاج—راولپنڈی میں اور پاکستان و دنیا بھر میں آن لائن۔',
    'Consultation Fee & Booking': 'مشاورتی فیس اور وقت لیں',
    'Explore Conditions We Treat': 'علاج کے شعبے دیکھیں',
    'Qualifications': 'تعلیمی قابلیت',
    'Clinic Location': 'کلینک کا مقام',
    'Satellite Town, Rawalpindi': 'سیٹلائٹ ٹاؤن، راولپنڈی',
    'PKR 1,399/-': '1,399 پاکستانی روپے',
    'Book Your Consultation': 'اپنی مشاورت کا وقت لیں',
    '1,399/-': '1,399/-',
    'PKR Consultation': 'مشاورت کی فیس (پاکستانی روپے)',
    'Medicine charges are separate': 'ادویات کے اخراجات الگ ہیں',
    'Online consultations across Pakistan & internationally': 'پاکستان بھر اور بیرونِ ملک آن لائن مشاورت',
    'WhatsApp: +92 320 4450966': 'واٹس ایپ: +92 320 4450966',
    'WhatsApp': 'واٹس ایپ',
    'Book on WhatsApp': 'واٹس ایپ پر وقت لیں',
    'Conditions We Treat': 'علاج کے شعبے',
    'Dr. Mudassir consults in these areas of health. Treatment is decided for each patient individually, based on symptoms and history.': 'ڈاکٹر مدثر صحت کے ان شعبوں میں مشاورت کرتے ہیں۔ علاج ہر مریض کی علامات اور طبی تاریخ کے مطابق انفرادی طور پر تجویز کیا جاتا ہے۔',
    'All (12)': 'تمام (12)',
    'Skin & Hair': 'جلد اور بال',
    'Digestive & Chest': 'نظامِ ہاضمہ اور سینہ',
    'Family & Hormones': 'خاندانی صحت اور ہارمونز',
    'Joints, Mind & Organ Care': 'جوڑ، ذہنی صحت اور اعضا',
    'Skin': 'جلد',
    'Acne': 'مہاسے',
    'Eczema': 'ایگزیما',
    'Psoriasis': 'چنبل',
    'Skin allergies': 'جلد کی الرجی',
    'Hair and scalp': 'بال اور سر کی جلد',
    'Hair fall': 'بالوں کا جھڑنا',
    'Dandruff': 'خشکی',
    'Alopecia (patchy hair loss)': 'ایلوپیشیا (جگہوں سے بال جھڑنا)',
    'Digestive health': 'نظامِ ہاضمہ',
    'Acidity': 'تیزابیت',
    'IBS': 'آئی بی ایس',
    'Constipation': 'قبض',
    'Piles': 'بواسیر',
    'Breathing and chest': 'سانس اور سینہ',
    'Asthma': 'دمہ',
    'Sinusitis': 'سائنوسائٹس',
    'Cough': 'کھانسی',
    'Allergic rhinitis': 'الرجی والی ناک کی سوزش',
    "Women's health": 'خواتین کی صحت',
    'PCOS': 'پی سی او ایس',
    'Irregular periods': 'ماہواری کی بے قاعدگی',
    'Menopause problems': 'سنِ یاس کے مسائل',
    "Children's health": 'بچوں کی صحت',
    'Recurrent colds': 'بار بار زکام ہونا',
    'Growth concerns': 'نشوونما کے مسائل',
    'Low immunity': 'کمزور مدافعت',
    'Joints and bones': 'جوڑ اور ہڈیاں',
    'Arthritis': 'گٹھیا',
    'Back pain': 'کمر درد',
    'Gout': 'گاؤٹ',
    'Hormones and metabolism': 'ہارمونز اور میٹابولزم',
    'Thyroid disorders': 'تھائیرائڈ کے امراض',
    'Diabetes (supportive care)': 'ذیابیطس (معاون نگہداشت)',
    'Weight management': 'وزن کا نظم',
    'Mental and emotional health': 'ذہنی اور جذباتی صحت',
    'Stress': 'ذہنی دباؤ',
    'Anxiety': 'بے چینی',
    'Depression': 'ڈپریشن',
    'Sleep problems': 'نیند کے مسائل',
    'Headache and nerves': 'سر درد اور اعصاب',
    'Headache': 'سر درد',
    'Migraine': 'آدھے سر کا درد',
    'Nerve problems': 'اعصابی مسائل',
    'Kidney and urinary': 'گردے اور پیشاب',
    'Kidney stones': 'گردے کی پتھری',
    'Urinary tract infection': 'پیشاب کی نالی کا انفیکشن',
    "Men's health and weakness": 'مردوں کی صحت اور کمزوری',
    "Men's health concerns": 'مردوں کی صحت کے مسائل',
    'General weakness': 'عمومی کمزوری',
    'Fatigue': 'تھکن',
    'Dr. Syed Mudassir Ali Shah is a homeopathic physician with DHMS and BHMS qualifications and more than 30 years of clinical experience.': 'ڈاکٹر سید مدثر علی شاہ DHMS اور BHMS کی قابلیت کے حامل ہومیوپیتھک معالج ہیں اور انہیں 30 سال سے زیادہ طبی تجربہ حاصل ہے۔',
    'He consults online for patients across Pakistan and internationally without needing to travel to Rawalpindi, prescribing individually based on your symptoms and health history.': 'وہ پاکستان اور بیرونِ ملک مریضوں کو راولپنڈی آئے بغیر آن لائن مشاورت دیتے ہیں اور علامات و طبی تاریخ کے مطابق انفرادی رہنمائی کرتے ہیں۔',
    'Diploma in Homeopathic Medicine and Surgery': 'ہومیوپیتھک میڈیسن اینڈ سرجری میں ڈپلومہ',
    'Bachelor of Homeopathic Medicine and Surgery': 'ہومیوپیتھک میڈیسن اینڈ سرجری میں بیچلر ڈگری',
    'Years of clinical experience': 'سال کا طبی تجربہ',
    'Visit the Clinic or Consult Online': 'کلینک آئیں یا آن لائن مشاورت لیں',
    'House # NB-74, 7th Road, Satellite Town, Rawalpindi, Pakistan': 'مکان نمبر NB-74، 7ویں روڈ، سیٹلائٹ ٹاؤن، راولپنڈی، پاکستان',
    'Open in Google Maps': 'گوگل میپس پر دیکھیں',
    'Google Maps — Satellite Town, Rawalpindi': 'گوگل میپس — سیٹلائٹ ٹاؤن، راولپنڈی',
    'House # NB-74, 7th Road • 33.645784, 73.070142': 'مکان نمبر NB-74، 7ویں روڈ • 33.645784، 73.070142',
    'Directions': 'راستہ دیکھیں',
    'Dr. Syed Mudassir Ali Shah — Homeopathic Physician (DHMS, BHMS) • Satellite Town, Rawalpindi, Pakistan': 'ڈاکٹر سید مدثر علی شاہ — ہومیوپیتھک معالج (DHMS، BHMS) • سیٹلائٹ ٹاؤن، راولپنڈی، پاکستان',
    'This website provides general information and does not replace emergency care or advice from a qualified medical professional.': 'یہ ویب سائٹ عمومی معلومات فراہم کرتی ہے؛ یہ ہنگامی طبی امداد یا مستند طبی ماہر کے مشورے کا متبادل نہیں ہے۔',
    '30+ Years of Clinical Practice': '30 سال سے زیادہ کا طبی تجربہ',
    'Homeopathic physician with DHMS and BHMS qualifications, serving patients in Rawalpindi, across Pakistan, and internationally through individualized care.': 'DHMS اور BHMS کی قابلیت کے حامل ہومیوپیتھک معالج، راولپنڈی، پاکستان بھر اور بیرونِ ملک مریضوں کو انفرادی نگہداشت فراہم کرتے ہیں۔',
    'Book Consultation (PKR 1,399/-)': 'مشاورت کا وقت لیں (1,399 پاکستانی روپے)',
    'View Conditions Treated': 'علاج کے شعبے دیکھیں',
    'Our Clinic Story': 'ہمارے کلینک کی کہانی',
    'Rooted in Satellite Town, Rawalpindi, Dr. Syed Mudassir Ali Shah has spent over 30 years guiding patients through chronic and everyday health concerns with classical homeopathy.': 'سیٹلائٹ ٹاؤن، راولپنڈی میں قائم، ڈاکٹر سید مدثر علی شاہ 30 سال سے زیادہ عرصے سے کلاسیکی ہومیوپیتھی کے ذریعے مریضوں کی دائمی اور روزمرہ صحت کی مشکلات میں رہنمائی کر رہے ہیں۔',
    'Because homeopathy treats each person individually, every consultation begins with listening carefully to your symptoms and full health history before advising a medicine.': 'چونکہ ہومیوپیتھی میں ہر فرد کا انفرادی طور پر علاج کیا جاتا ہے، اس لیے دوا تجویز کرنے سے پہلے ہر مشاورت میں آپ کی علامات اور مکمل طبی تاریخ غور سے سنی جاتی ہے۔',
    'Today, the clinic also consults online over WhatsApp, allowing patients across Pakistan and abroad to receive Dr. Mudassir’s advice without travelling to Rawalpindi.': 'اب کلینک واٹس ایپ کے ذریعے آن لائن مشاورت بھی فراہم کرتا ہے، جس سے پاکستان اور بیرونِ ملک مریض راولپنڈی آئے بغیر ڈاکٹر مدثر سے رہنمائی حاصل کر سکتے ہیں۔',
    'Qualifications & How We Consult': 'تعلیمی قابلیت اور مشاورت کا طریقہ',
    'Grounded in formal homeopathic training, transparent fees, and personal attention for every patient.': 'باقاعدہ ہومیوپیتھک تعلیم، واضح فیس اور ہر مریض کے لیے انفرادی توجہ۔',
    '30+ Years': '30 سے زیادہ سال',
    'Clinical experience across 12 areas of health': 'صحت کے 12 شعبوں میں طبی تجربہ',
    'Individualized Care': 'انفرادی نگہداشت',
    'Treatment is decided for each patient based on their specific symptoms and medical history.': 'ہر مریض کا علاج اس کی مخصوص علامات اور طبی تاریخ کے مطابق طے کیا جاتا ہے۔',
    'Clear Consultation Fee': 'مشاورت کی واضح فیس',
    'Consultation charges are PKR 1,399/-. Medicine charges are separate.': 'مشاورت کی فیس 1,399 پاکستانی روپے ہے۔ ادویات کے اخراجات الگ ہیں۔',
    'Pakistan & International': 'پاکستان اور بیرونِ ملک',
    'In-clinic visits in Satellite Town, Rawalpindi and online consultations worldwide via WhatsApp.': 'سیٹلائٹ ٹاؤن، راولپنڈی میں کلینک وزٹ اور واٹس ایپ کے ذریعے دنیا بھر میں آن لائن مشاورت۔',
    'Dr. Syed Mudassir Ali Shah': 'ڈاکٹر سید مدثر علی شاہ',
    'Dr. Syed Mudassir Ali Shah — Homeopathy Clinic': 'ڈاکٹر سید مدثر علی شاہ — ہومیوپیتھی کلینک',
    'About Dr. Syed Mudassir Ali Shah & Clinic Story — Homeopathy Clinic': 'ڈاکٹر سید مدثر علی شاہ اور کلینک کی کہانی — ہومیوپیتھی کلینک',
    'Classic amber homeopathic remedy vials and clinical ledger on a sunlit desk': 'دھوپ سے روشن میز پر ہومیوپیتھک دوا کی شیشیاں اور طبی رجسٹر',
    'Dr. Syed Mudassir Ali Shah, Homeopathic Physician': 'ڈاکٹر سید مدثر علی شاہ، ہومیوپیتھک معالج',
    'Personalized homeopathic consultations with Dr. Syed Mudassir Ali Shah in Satellite Town, Rawalpindi, across Pakistan, and internationally.': 'ڈاکٹر سید مدثر علی شاہ سے سیٹلائٹ ٹاؤن، راولپنڈی، پاکستان بھر اور بیرونِ ملک انفرادی ہومیوپیتھک مشاورت حاصل کریں۔',
    'Individualized homeopathic care in Rawalpindi and online via WhatsApp.': 'راولپنڈی میں اور واٹس ایپ کے ذریعے آن لائن انفرادی ہومیوپیتھک نگہداشت۔',
    'Clinic story, qualifications, and online consultation information.': 'کلینک کی کہانی، تعلیمی قابلیت اور آن لائن مشاورت کی معلومات۔',
    'Switch to English': 'انگریزی میں دیکھیں',
    'Filter condition categories': 'علاج کے شعبوں کی فہرست',
    'WhatsApp +923204450966': 'واٹس ایپ پر رابطہ کریں +923204450966'
  };

  const originalText = new WeakMap();
  const originalAttributes = new WeakMap();
  const languageButton = document.getElementById('language-toggle');
  const menuButton = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');
  const attributeNames = ['alt', 'title', 'aria-label', 'content'];
  let language = localStorage.getItem('clinic-language') === 'ur' ? 'ur' : 'en';

  const rememberContent = () => {
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
    }

    document.querySelectorAll('*').forEach((element) => {
      if (!originalAttributes.has(element)) {
        const values = {};
        attributeNames.forEach((name) => {
          if (element.hasAttribute(name)) values[name] = element.getAttribute(name);
        });
        originalAttributes.set(element, values);
      }
    });
  };

  const setLanguage = (nextLanguage) => {
    language = nextLanguage;
    document.documentElement.lang = language;
    document.documentElement.dir = language === 'ur' ? 'rtl' : 'ltr';

    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    while (walker.nextNode()) {
      const node = walker.currentNode;
      const english = originalText.get(node) ?? node.nodeValue;
      const key = english.trim();
      const translated = language === 'ur' ? translations[key] : key;
      if (translated) {
        const leading = english.match(/^\s*/)?.[0] ?? '';
        const trailing = english.match(/\s*$/)?.[0] ?? '';
        node.nodeValue = `${leading}${translated}${trailing}`;
      } else {
        node.nodeValue = english;
      }
    }

    document.querySelectorAll('*').forEach((element) => {
      const values = originalAttributes.get(element) ?? {};
      attributeNames.forEach((name) => {
        if (values[name]) {
          element.setAttribute(name, language === 'ur' ? (translations[values[name]] ?? values[name]) : values[name]);
        }
      });
    });

    if (languageButton) {
      languageButton.textContent = language === 'ur' ? 'English' : 'اردو';
      languageButton.setAttribute('aria-label', language === 'ur' ? 'انگریزی میں دیکھیں' : 'اردو میں دیکھیں');
    }

    if (menuButton) {
      const isOpen = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-label', language === 'ur'
        ? (isOpen ? 'مینو بند کریں' : 'مینو کھولیں')
        : (isOpen ? 'Close navigation menu' : 'Open navigation menu'));
    }

    document.title = translations[document.body.dataset.englishTitle] ?? document.title;
    if (language === 'en') {
      document.title = document.body.dataset.englishTitle;
    }
    localStorage.setItem('clinic-language', language);
  };

  rememberContent();
  document.body.dataset.englishTitle = document.title;
  if (languageButton) languageButton.addEventListener('click', () => setLanguage(language === 'en' ? 'ur' : 'en'));
  setLanguage(language);
})();
