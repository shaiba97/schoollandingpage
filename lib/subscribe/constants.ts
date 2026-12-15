// Catalogue choices for the self-serve subscribe wizard. Kept in step with the
// backend's public-onboarding module so the browser rejects what the API would
// reject, before a request is ever sent.

export const SCHOOL_TYPES = ["PUBLIC", "PRIVATE", "INTERNATIONAL"] as const;
export type SchoolType = (typeof SCHOOL_TYPES)[number];

export const LEVEL_KEYS = [
  "KINDERGARTEN",
  "PRIMARY",
  "PREPARATORY",
  "SECONDARY",
  "UNIVERSITY",
  "COURSE_CENTER",
] as const;
export type LevelKey = (typeof LEVEL_KEYS)[number];

export const GRADED_LEVELS = [
  "KINDERGARTEN",
  "PRIMARY",
  "PREPARATORY",
  "SECONDARY",
] as const;
export type GradedLevelKey = (typeof GRADED_LEVELS)[number];

export const SECONDARY_TYPES = [
  "ACADEMIC",
  "TECHNICAL",
  "VOCATIONAL",
  "COMMERCIAL",
  "INDUSTRIAL",
] as const;
export type SecondaryType = (typeof SECONDARY_TYPES)[number];

export const MAX_GRADES_PER_LEVEL = 12;
export const MAX_TRACKS = 10;
export const MIN_GRADES_PER_LEVEL = 1;

/** Starting grade counts offered when a graded level is first selected. */
export const DEFAULT_GRADE_COUNTS: Record<GradedLevelKey, number> = {
  KINDERGARTEN: 2,
  PRIMARY: 6,
  PREPARATORY: 3,
  SECONDARY: 3,
};

export type MarketDefinition = {
  /** ISO 3166-1 alpha-2 country code. */
  iso: string;
  /** International dialling code, shown as a hint next to the phone field. */
  phoneCode: string;
  /** The country name in English and Arabic. */
  country: { en: string; ar: string };
  /** The currency the country bills in, named in both languages. */
  currency: { code: string; en: string; ar: string };
  /** IANA timezone the school runs on. */
  timezone: string;
};

export const MARKETS: MarketDefinition[] = [
  {
    iso: 'DZ',
    phoneCode: '+213',
    country: { en: 'Algeria', ar: 'الجزائر' },
    currency: { code: 'DZD', en: 'Algerian dinar', ar: 'دينار جزائري' },
    timezone: 'Africa/Algiers',
  },
  {
    iso: 'AO',
    phoneCode: '+244',
    country: { en: 'Angola', ar: 'أنغولا' },
    currency: { code: 'AOA', en: 'Angolan kwanza', ar: 'كوانزا أنغولي' },
    timezone: 'Africa/Luanda',
  },
  {
    iso: 'BJ',
    phoneCode: '+229',
    country: { en: 'Benin', ar: 'بنين' },
    currency: {
      code: 'XOF',
      en: 'West African CFA franc',
      ar: 'فرنك غرب أفريقيا (CFA)',
    },
    timezone: 'Africa/Porto-Novo',
  },
  {
    iso: 'BW',
    phoneCode: '+267',
    country: { en: 'Botswana', ar: 'بوتسوانا' },
    currency: { code: 'BWP', en: 'Botswana pula', ar: 'بولا بوتسواني' },
    timezone: 'Africa/Gaborone',
  },
  {
    iso: 'BF',
    phoneCode: '+226',
    country: { en: 'Burkina Faso', ar: 'بوركينا فاسو' },
    currency: {
      code: 'XOF',
      en: 'West African CFA franc',
      ar: 'فرنك غرب أفريقيا (CFA)',
    },
    timezone: 'Africa/Ouagadougou',
  },
  {
    iso: 'BI',
    phoneCode: '+257',
    country: { en: 'Burundi', ar: 'بوروندي' },
    currency: { code: 'BIF', en: 'Burundian franc', ar: 'فرنك بوروندي' },
    timezone: 'Africa/Bujumbura',
  },
  {
    iso: 'CV',
    phoneCode: '+238',
    country: { en: 'Cabo Verde', ar: 'الرأس الأخضر' },
    currency: {
      code: 'CVE',
      en: 'Cape Verdean escudo',
      ar: 'إسكودو الرأس الأخضر',
    },
    timezone: 'Atlantic/Cape_Verde',
  },
  {
    iso: 'CM',
    phoneCode: '+237',
    country: { en: 'Cameroon', ar: 'الكاميرون' },
    currency: {
      code: 'XAF',
      en: 'Central African CFA franc',
      ar: 'فرنك وسط أفريقيا (CFA)',
    },
    timezone: 'Africa/Douala',
  },
  {
    iso: 'CF',
    phoneCode: '+236',
    country: { en: 'Central African Republic', ar: 'جمهورية أفريقيا الوسطى' },
    currency: {
      code: 'XAF',
      en: 'Central African CFA franc',
      ar: 'فرنك وسط أفريقيا (CFA)',
    },
    timezone: 'Africa/Bangui',
  },
  {
    iso: 'TD',
    phoneCode: '+235',
    country: { en: 'Chad', ar: 'تشاد' },
    currency: {
      code: 'XAF',
      en: 'Central African CFA franc',
      ar: 'فرنك وسط أفريقيا (CFA)',
    },
    timezone: 'Africa/Ndjamena',
  },
  {
    iso: 'KM',
    phoneCode: '+269',
    country: { en: 'Comoros', ar: 'جزر القمر' },
    currency: { code: 'KMF', en: 'Comorian franc', ar: 'فرنك قمري' },
    timezone: 'Indian/Comoro',
  },
  {
    iso: 'CG',
    phoneCode: '+242',
    country: { en: 'Congo', ar: 'الكونغو' },
    currency: {
      code: 'XAF',
      en: 'Central African CFA franc',
      ar: 'فرنك وسط أفريقيا (CFA)',
    },
    timezone: 'Africa/Brazzaville',
  },
  {
    iso: 'CD',
    phoneCode: '+243',
    country: {
      en: 'Democratic Republic of the Congo',
      ar: 'جمهورية الكونغو الديمقراطية',
    },
    currency: { code: 'CDF', en: 'Congolese franc', ar: 'فرنك كونغولي' },
    timezone: 'Africa/Kinshasa',
  },
  {
    iso: 'CI',
    phoneCode: '+225',
    country: { en: "Côte d'Ivoire", ar: 'ساحل العاج' },
    currency: {
      code: 'XOF',
      en: 'West African CFA franc',
      ar: 'فرنك غرب أفريقيا (CFA)',
    },
    timezone: 'Africa/Abidjan',
  },
  {
    iso: 'DJ',
    phoneCode: '+253',
    country: { en: 'Djibouti', ar: 'جيبوتي' },
    currency: { code: 'DJF', en: 'Djiboutian franc', ar: 'فرنك جيبوتي' },
    timezone: 'Africa/Djibouti',
  },
  {
    iso: 'EG',
    phoneCode: '+20',
    country: { en: 'Egypt', ar: 'مصر' },
    currency: { code: 'EGP', en: 'Egyptian pound', ar: 'جنيه مصري' },
    timezone: 'Africa/Cairo',
  },
  {
    iso: 'GQ',
    phoneCode: '+240',
    country: { en: 'Equatorial Guinea', ar: 'غينيا الاستوائية' },
    currency: {
      code: 'XAF',
      en: 'Central African CFA franc',
      ar: 'فرنك وسط أفريقيا (CFA)',
    },
    timezone: 'Africa/Malabo',
  },
  {
    iso: 'ER',
    phoneCode: '+291',
    country: { en: 'Eritrea', ar: 'إريتريا' },
    currency: { code: 'ERN', en: 'Eritrean nakfa', ar: 'ناكفا إريتري' },
    timezone: 'Africa/Asmara',
  },
  {
    iso: 'SZ',
    phoneCode: '+268',
    country: { en: 'Eswatini', ar: 'إسواتيني' },
    currency: { code: 'SZL', en: 'Swazi lilangeni', ar: 'ليلانغيني سوازي' },
    timezone: 'Africa/Mbabane',
  },
  {
    iso: 'ET',
    phoneCode: '+251',
    country: { en: 'Ethiopia', ar: 'إثيوبيا' },
    currency: { code: 'ETB', en: 'Ethiopian birr', ar: 'بير إثيوبي' },
    timezone: 'Africa/Addis_Ababa',
  },
  {
    iso: 'GA',
    phoneCode: '+241',
    country: { en: 'Gabon', ar: 'الغابون' },
    currency: {
      code: 'XAF',
      en: 'Central African CFA franc',
      ar: 'فرنك وسط أفريقيا (CFA)',
    },
    timezone: 'Africa/Libreville',
  },
  {
    iso: 'GM',
    phoneCode: '+220',
    country: { en: 'Gambia', ar: 'غامبيا' },
    currency: { code: 'GMD', en: 'Gambian dalasi', ar: 'دالاسي غامبي' },
    timezone: 'Africa/Banjul',
  },
  {
    iso: 'GH',
    phoneCode: '+233',
    country: { en: 'Ghana', ar: 'غانا' },
    currency: { code: 'GHS', en: 'Ghanaian cedi', ar: 'سيدي غاني' },
    timezone: 'Africa/Accra',
  },
  {
    iso: 'GN',
    phoneCode: '+224',
    country: { en: 'Guinea', ar: 'غينيا' },
    currency: { code: 'GNF', en: 'Guinean franc', ar: 'فرنك غيني' },
    timezone: 'Africa/Conakry',
  },
  {
    iso: 'GW',
    phoneCode: '+245',
    country: { en: 'Guinea-Bissau', ar: 'غينيا بيساو' },
    currency: {
      code: 'XOF',
      en: 'West African CFA franc',
      ar: 'فرنك غرب أفريقيا (CFA)',
    },
    timezone: 'Africa/Bissau',
  },
  {
    iso: 'KE',
    phoneCode: '+254',
    country: { en: 'Kenya', ar: 'كينيا' },
    currency: { code: 'KES', en: 'Kenyan shilling', ar: 'شلن كيني' },
    timezone: 'Africa/Nairobi',
  },
  {
    iso: 'LS',
    phoneCode: '+266',
    country: { en: 'Lesotho', ar: 'ليسوتو' },
    currency: { code: 'LSL', en: 'Lesotho loti', ar: 'لوتي ليسوتو' },
    timezone: 'Africa/Maseru',
  },
  {
    iso: 'LR',
    phoneCode: '+231',
    country: { en: 'Liberia', ar: 'ليبيريا' },
    currency: { code: 'LRD', en: 'Liberian dollar', ar: 'دولار ليبيري' },
    timezone: 'Africa/Monrovia',
  },
  {
    iso: 'LY',
    phoneCode: '+218',
    country: { en: 'Libya', ar: 'ليبيا' },
    currency: { code: 'LYD', en: 'Libyan dinar', ar: 'دينار ليبي' },
    timezone: 'Africa/Tripoli',
  },
  {
    iso: 'MG',
    phoneCode: '+261',
    country: { en: 'Madagascar', ar: 'مدغشقر' },
    currency: { code: 'MGA', en: 'Malagasy ariary', ar: 'أرياري مدغشقري' },
    timezone: 'Indian/Antananarivo',
  },
  {
    iso: 'MW',
    phoneCode: '+265',
    country: { en: 'Malawi', ar: 'مالاوي' },
    currency: { code: 'MWK', en: 'Malawian kwacha', ar: 'كواشا مالاوي' },
    timezone: 'Africa/Blantyre',
  },
  {
    iso: 'ML',
    phoneCode: '+223',
    country: { en: 'Mali', ar: 'مالي' },
    currency: {
      code: 'XOF',
      en: 'West African CFA franc',
      ar: 'فرنك غرب أفريقيا (CFA)',
    },
    timezone: 'Africa/Bamako',
  },
  {
    iso: 'MR',
    phoneCode: '+222',
    country: { en: 'Mauritania', ar: 'موريتانيا' },
    currency: {
      code: 'MRU',
      en: 'Mauritanian ouguiya',
      ar: 'أوقية موريتانية',
    },
    timezone: 'Africa/Nouakchott',
  },
  {
    iso: 'MU',
    phoneCode: '+230',
    country: { en: 'Mauritius', ar: 'موريشيوس' },
    currency: {
      code: 'MUR',
      en: 'Mauritian rupee',
      ar: 'روبية موريشيوسية',
    },
    timezone: 'Indian/Mauritius',
  },
  {
    iso: 'MA',
    phoneCode: '+212',
    country: { en: 'Morocco', ar: 'المغرب' },
    currency: { code: 'MAD', en: 'Moroccan dirham', ar: 'درهم مغربي' },
    timezone: 'Africa/Casablanca',
  },
  {
    iso: 'MZ',
    phoneCode: '+258',
    country: { en: 'Mozambique', ar: 'موزمبيق' },
    currency: {
      code: 'MZN',
      en: 'Mozambican metical',
      ar: 'متكال موزمبيقي',
    },
    timezone: 'Africa/Maputo',
  },
  {
    iso: 'NA',
    phoneCode: '+264',
    country: { en: 'Namibia', ar: 'ناميبيا' },
    currency: { code: 'NAD', en: 'Namibian dollar', ar: 'دولار ناميبي' },
    timezone: 'Africa/Windhoek',
  },
  {
    iso: 'NE',
    phoneCode: '+227',
    country: { en: 'Niger', ar: 'النيجر' },
    currency: {
      code: 'XOF',
      en: 'West African CFA franc',
      ar: 'فرنك غرب أفريقيا (CFA)',
    },
    timezone: 'Africa/Niamey',
  },
  {
    iso: 'NG',
    phoneCode: '+234',
    country: { en: 'Nigeria', ar: 'نيجيريا' },
    currency: { code: 'NGN', en: 'Nigerian naira', ar: 'نايرا نيجيري' },
    timezone: 'Africa/Lagos',
  },
  {
    iso: 'RW',
    phoneCode: '+250',
    country: { en: 'Rwanda', ar: 'رواندا' },
    currency: { code: 'RWF', en: 'Rwandan franc', ar: 'فرنك رواندي' },
    timezone: 'Africa/Kigali',
  },
  {
    iso: 'ST',
    phoneCode: '+239',
    country: { en: 'São Tomé and Príncipe', ar: 'ساو تومي وبرينسيبي' },
    currency: {
      code: 'STN',
      en: 'São Tomé and Príncipe dobra',
      ar: 'دوبرا ساو تومي وبرينسيبي',
    },
    timezone: 'Africa/Sao_Tome',
  },
  {
    iso: 'SN',
    phoneCode: '+221',
    country: { en: 'Senegal', ar: 'السنغال' },
    currency: {
      code: 'XOF',
      en: 'West African CFA franc',
      ar: 'فرنك غرب أفريقيا (CFA)',
    },
    timezone: 'Africa/Dakar',
  },
  {
    iso: 'SC',
    phoneCode: '+248',
    country: { en: 'Seychelles', ar: 'سيشل' },
    currency: { code: 'SCR', en: 'Seychellois rupee', ar: 'روبية سيشلية' },
    timezone: 'Indian/Mahe',
  },
  {
    iso: 'SL',
    phoneCode: '+232',
    country: { en: 'Sierra Leone', ar: 'سيراليون' },
    currency: {
      code: 'SLE',
      en: 'Sierra Leonean leone',
      ar: 'ليون سيراليوني',
    },
    timezone: 'Africa/Freetown',
  },
  {
    iso: 'SO',
    phoneCode: '+252',
    country: { en: 'Somalia', ar: 'الصومال' },
    currency: { code: 'SOS', en: 'Somali shilling', ar: 'شلن صومالي' },
    timezone: 'Africa/Mogadishu',
  },
  {
    iso: 'ZA',
    phoneCode: '+27',
    country: { en: 'South Africa', ar: 'جنوب أفريقيا' },
    currency: { code: 'ZAR', en: 'South African rand', ar: 'راند جنوب أفريقي' },
    timezone: 'Africa/Johannesburg',
  },
  {
    iso: 'SS',
    phoneCode: '+211',
    country: { en: 'South Sudan', ar: 'جنوب السودان' },
    currency: {
      code: 'SSP',
      en: 'South Sudanese pound',
      ar: 'جنيه جنوب سوداني',
    },
    timezone: 'Africa/Juba',
  },
  {
    iso: 'SD',
    phoneCode: '+249',
    country: { en: 'Sudan', ar: 'السودان' },
    currency: { code: 'SDG', en: 'Sudanese pound', ar: 'جنيه سوداني' },
    timezone: 'Africa/Khartoum',
  },
  {
    iso: 'TZ',
    phoneCode: '+255',
    country: { en: 'Tanzania', ar: 'تنزانيا' },
    currency: { code: 'TZS', en: 'Tanzanian shilling', ar: 'شلن تنزاني' },
    timezone: 'Africa/Dar_es_Salaam',
  },
  {
    iso: 'TG',
    phoneCode: '+228',
    country: { en: 'Togo', ar: 'توغو' },
    currency: {
      code: 'XOF',
      en: 'West African CFA franc',
      ar: 'فرنك غرب أفريقيا (CFA)',
    },
    timezone: 'Africa/Lome',
  },
  {
    iso: 'TN',
    phoneCode: '+216',
    country: { en: 'Tunisia', ar: 'تونس' },
    currency: { code: 'TND', en: 'Tunisian dinar', ar: 'دينار تونسي' },
    timezone: 'Africa/Tunis',
  },
  {
    iso: 'UG',
    phoneCode: '+256',
    country: { en: 'Uganda', ar: 'أوغندا' },
    currency: { code: 'UGX', en: 'Ugandan shilling', ar: 'شلن أوغندي' },
    timezone: 'Africa/Kampala',
  },
  {
    iso: 'ZM',
    phoneCode: '+260',
    country: { en: 'Zambia', ar: 'زامبيا' },
    currency: { code: 'ZMW', en: 'Zambian kwacha', ar: 'كواشا زامبي' },
    timezone: 'Africa/Lusaka',
  },
  {
    iso: 'ZW',
    phoneCode: '+263',
    country: { en: 'Zimbabwe', ar: 'زيمبابوي' },
    currency: { code: 'ZWG', en: 'Zimbabwe Gold', ar: 'ذهب زيمبابوي' },
    timezone: 'Africa/Harare',
  },
  {
    iso: 'SA',
    phoneCode: '+966',
    country: { en: 'Saudi Arabia', ar: 'المملكة العربية السعودية' },
    currency: { code: 'SAR', en: 'Saudi riyal', ar: 'ريال سعودي' },
    timezone: 'Asia/Riyadh',
  },
  {
    iso: 'AE',
    phoneCode: '+971',
    country: { en: 'United Arab Emirates', ar: 'الإمارات العربية المتحدة' },
    currency: { code: 'AED', en: 'UAE dirham', ar: 'درهم إماراتي' },
    timezone: 'Asia/Dubai',
  },
  {
    iso: 'QA',
    phoneCode: '+974',
    country: { en: 'Qatar', ar: 'قطر' },
    currency: { code: 'QAR', en: 'Qatari riyal', ar: 'ريال قطري' },
    timezone: 'Asia/Qatar',
  },
  {
    iso: 'KW',
    phoneCode: '+965',
    country: { en: 'Kuwait', ar: 'الكويت' },
    currency: { code: 'KWD', en: 'Kuwaiti dinar', ar: 'دينار كويتي' },
    timezone: 'Asia/Kuwait',
  },
  {
    iso: 'BH',
    phoneCode: '+973',
    country: { en: 'Bahrain', ar: 'البحرين' },
    currency: { code: 'BHD', en: 'Bahraini dinar', ar: 'دينار بحريني' },
    timezone: 'Asia/Bahrain',
  },
  {
    iso: 'OM',
    phoneCode: '+968',
    country: { en: 'Oman', ar: 'سلطنة عمان' },
    currency: { code: 'OMR', en: 'Omani rial', ar: 'ريال عماني' },
    timezone: 'Asia/Muscat',
  },
];

export function isSchoolType(value: string): value is SchoolType {
  return (SCHOOL_TYPES as readonly string[]).includes(value);
}

export function isLevelKey(value: string): value is LevelKey {
  return (LEVEL_KEYS as readonly string[]).includes(value);
}

export function isGradedLevel(value: string): value is GradedLevelKey {
  return (GRADED_LEVELS as readonly string[]).includes(value);
}

export function isSecondaryType(value: string): value is SecondaryType {
  return (SECONDARY_TYPES as readonly string[]).includes(value);
}

export function marketByIso(iso: string): MarketDefinition | undefined {
  const normalized = iso.trim().toUpperCase();
  return MARKETS.find((market) => market.iso === normalized);
}

const ARABIC_ORDINALS = [
  "الأول",
  "الثاني",
  "الثالث",
  "الرابع",
  "الخامس",
  "السادس",
  "السابع",
  "الثامن",
  "التاسع",
  "العاشر",
  "الحادي عشر",
  "الثاني عشر",
];

/** Generic grade names matching the backend's onboarding-academic helpers. */
export function gradeName(gradeNumber: number, locale: "en" | "ar"): string {
  if (locale === "ar") {
    const ordinal = ARABIC_ORDINALS[gradeNumber - 1] ?? String(gradeNumber);
    return `الصف ${ordinal}`;
  }
  return `Grade ${gradeNumber}`;
}

export function gradeNamesFor(
  level: GradedLevelKey,
  gradeCounts: Partial<Record<GradedLevelKey, number>>,
  locale: "en" | "ar",
): string[] {
  const count = gradeCounts[level] ?? 0;
  const names: string[] = [];
  for (let grade = 1; grade <= count; grade += 1) {
    names.push(gradeName(grade, locale));
  }
  return names;
}
