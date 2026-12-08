export type Category = {
  slug: string;
  name: string;
  short: string;
  icon: "car" | "suv" | "truck" | "factory" | "gear" | "wheel" | "tractor" | "chain";
  count: string;
  description: string;
  tags: string[];
  tint: "red" | "gold" | "blue";
};

export type Brand = {
  slug: string;
  name: string;
  fa: string;
  country: string;
  color: string;
  description: string;
};

export type Product = {
  slug: string;
  name: string;
  brand: string;
  category: string;
  size: string;
  width: string;
  ratio: string;
  diameter: string;
  loadIndex: string;
  speed: string;
  year: string;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  art: "front" | "angle" | "suv" | "sport" | "truck";
  badges: string[];
  featured?: boolean;
  isNew?: boolean;
  description: string;
  features: string[];
};

export const categories: Category[] = [
  {
    slug: "passenger-tire",
    name: "لاستیک سواری و اسپرت",
    short: "سواری",
    icon: "car",
    count: "بیش از ۴۵۰ مدل",
    description:
      "متناسب با پژو، پراید، سمند، دنا، تارا، شاهین و خودروهای وارداتی؛ از لاستیک شهری تا اسپرت.",
    tags: ["طرح اسپرت", "کم‌صدا", "رادیال شهری"],
    tint: "red",
  },
  {
    slug: "suv-tire",
    name: "شاسی‌بلند، کراس‌اوور و آفرود",
    short: "شاسی‌بلند",
    icon: "suv",
    count: "بیش از ۲۸۰ مدل",
    description:
      "مخصوص سانتافه، اسپورتیج، تیگوان، پاجرو و انواع SUV؛ با آج‌های چهارفصل و گل‌جنگی.",
    tags: ["چهارفصل AT", "گل‌جنگی MT", "تقویت‌شده XL"],
    tint: "gold",
  },
  {
    slug: "van-pickup-tire",
    name: "لاستیک وانت، ون و باری سبک",
    short: "وانت و ون",
    icon: "truck",
    count: "بیش از ۱۶۰ مدل",
    description:
      "برای نیسان، زامیاد، فوتون، ریچ و وانت‌های دوکابین؛ با تحمل بار بالا و آج مقاوم.",
    tags: ["۸ و ۱۰ لایه", "تحمل بار سنگین", "سایش کم"],
    tint: "blue",
  },
  {
    slug: "tbr",
    name: "تایر سنگین، باری و اتوبوسی",
    short: "باری و اتوبوسی",
    icon: "factory",
    count: "بیش از ۱۲۰ مدل",
    description:
      "انواع تایر کامیون، اتوبوس و تریلر برای مسیرهای شهری و جاده‌ای با دوام بالا.",
    tags: ["فرمان", "دیفرانسیل", "تریلر"],
    tint: "blue",
  },
  {
    slug: "otr",
    name: "لاستیک راه‌سازی و معدنی",
    short: "راه‌سازی",
    icon: "gear",
    count: "بیش از ۶۰ مدل",
    description:
      "تایر ماشین‌آلات سنگین، لودر، بیل مکانیکی و دامپتراک برای شرایط سخت کاری.",
    tags: ["OTR", "ضد سایش", "بار سنگین"],
    tint: "gold",
  },
  {
    slug: "agriculture-tire",
    name: "لاستیک کشاورزی",
    short: "کشاورزی",
    icon: "tractor",
    count: "بیش از ۴۰ مدل",
    description:
      "تایر تراکتور و ادوات کشاورزی با آج عمیق برای زمین‌های نرم و گل‌آلود.",
    tags: ["آج عمیق", "تراکتور", "چهارفصل"],
    tint: "gold",
  },
  {
    slug: "light-truck-tire",
    name: "لاستیک باری سبک و کامیونت",
    short: "باری سبک",
    icon: "truck",
    count: "بیش از ۷۰ مدل",
    description:
      "مناسب کامیونت، نیسان و وانت‌های باری سبک؛ با دیواره مقاوم و تحمل بار بالا.",
    tags: ["باری سبک", "دیواره مقاوم", "دوام بالا"],
    tint: "blue",
  },
  {
    slug: "off-the-road-tire",
    name: "لاستیک خارج جاده و آفرود",
    short: "خارج جاده",
    icon: "suv",
    count: "بیش از ۸۰ مدل",
    description:
      "آج‌های گل‌جنگی و نیمه‌گل برای مسیرهای خاکی، سنگی و خارج از جاده.",
    tags: ["MT", "AT", "مقاوم"],
    tint: "gold",
  },
  {
    slug: "ambulance-tire",
    name: "لاستیک آمبولانس",
    short: "آمبولانس",
    icon: "truck",
    count: "بیش از ۲۰ مدل",
    description:
      "تایرهای ویژه آمبولانس و خودروهای امدادی با چسبندگی و پایداری بالا.",
    tags: ["امدادی", "چسبندگی", "ایمنی"],
    tint: "red",
  },
  {
    slug: "snow-chain",
    name: "زنجیر چرخ",
    short: "زنجیر چرخ",
    icon: "chain",
    count: "بیش از ۱۵ مدل",
    description:
      "زنجیر چرخ مقاوم برای مسیرهای برفی و یخ‌زده؛ با نصب آسان و اتصالات تقویت‌شده.",
    tags: ["مسیر برفی", "نصب آسان", "مقاوم"],
    tint: "blue",
  },
  {
    slug: "approved-rate",
    name: "لاستیک با نرخ مصوب",
    short: "نرخ مصوب",
    icon: "factory",
    count: "بیش از ۱۲۰ مدل",
    description:
      "محصولات عرضه‌شده با نرخ مصوب دولتی و فاکتور رسمی.",
    tags: ["نرخ مصوب", "فاکتور رسمی", "ضمانت"],
    tint: "red",
  },
  {
    slug: "بایاس",
    name: "لاستیک بایاس",
    short: "بایاس",
    icon: "gear",
    count: "بیش از ۳۰ مدل",
    description:
      "تایرهای بایاس برای کاربری‌های خاص باری و راه‌سازی با ساختار مقاوم.",
    tags: ["بایاس", "مقاوم", "باری"],
    tint: "gold",
  },
  {
    slug: "special-sale",
    name: "فروش فوق‌العاده",
    short: "فروش فوق‌العاده",
    icon: "chain",
    count: "بیش از ۵۰ مدل",
    description:
      "تخفیف‌های دوره‌ای روی مدل‌های پرفروش، تا پایان موجودی.",
    tags: ["تخفیف", "محدود", "ارسال سریع"],
    tint: "red",
  },
  {
    slug: "offroad",
    name: "لاستیک آفرود",
    short: "آفرود",
    icon: "suv",
    count: "بیش از ۶۰ مدل",
    description:
      "انتخاب تایر آفرود برای سفرهای خارج از جاده و مسیرهای سخت.",
    tags: ["گل‌جنگی", "خارج جاده", "دوام"],
    tint: "gold",
  },
  {
    slug: "corporative-approved-rate",
    name: "نرخ مصوب سازمانی",
    short: "نرخ سازمانی",
    icon: "factory",
    count: "بیش از ۸۰ مدل",
    description:
      "خرید سازمانی لاستیک با نرخ مصوب و شرایط ویژه شرکت‌ها.",
    tags: ["سازمانی", "نرخ مصوب", "فاکتور"],
    tint: "blue",
  },
  {
    slug: "offer",
    name: "پیشنهاد ویژه",
    short: "پیشنهاد ویژه",
    icon: "chain",
    count: "بیش از ۴۰ مدل",
    description:
      "پیشنهادهای محدود تایرستان روی سایزها و برندهای منتخب.",
    tags: ["پیشنهاد", "تخفیف", "محدود"],
    tint: "gold",
  },
  {
    slug: "wheel",
    name: "رینگ چرخ و رینگ اسپرت",
    short: "رینگ",
    icon: "wheel",
    count: "بیش از ۹۰ مدل",
    description:
      "رینگ فولادی و آلومینیومی در سایزهای ۱۳ تا ۲۰ اینچ با ضمانت اصالت.",
    tags: ["آلومینیوم", "فولادی", "اسپرت"],
    tint: "red",
  },
  {
    slug: "irani",
    name: "لاستیک ایرانی",
    short: "ایرانی",
    icon: "factory",
    count: "بیش از ۱۸۰ مدل",
    description:
      "عرضه رسمی محصولات کویر تایر، بارز، ایران تایر، یزد تایر و پتلاس با قیمت مصوب.",
    tags: ["قیمت مصوب", "ضمانت اصالت", "تحویل سریع"],
    tint: "red",
  },
  {
    slug: "special-offer",
    name: "فروش ویژه و تخفیف‌دار",
    short: "فروش ویژه",
    icon: "chain",
    count: "۴۰ مدل",
    description: "تخفیف‌های هفتگی روی مدل‌های پرفروش، تا زمان پایان موجودی.",
    tags: ["تخفیف", "محدود", "ارسال رایگان"],
    tint: "gold",
  },
];

export const brands: Brand[] = [
  { slug: "bridgestone", name: "Bridgestone", fa: "بریجستون", country: "ژاپن", color: "#c8102e", description: "یکی از بزرگ‌ترین تولیدکنندگان تایر جهان با تمرکز بر ایمنی و دوام." },
  { slug: "michelin", name: "Michelin", fa: "میشلن", country: "فرانسه", color: "#27509b", description: "کیفیت بالا در تایرهای سواری و اسپرت با فناوری‌های نوین." },
  { slug: "pirelli", name: "Pirelli", fa: "پیرلی", country: "ایتالیا", color: "#e30613", description: "تایر اسپرت و عملکرد بالا، انتخاب برندهای خودروهای لوکس." },
  { slug: "continental", name: "Continental", fa: "کنتیننتال", country: "آلمان", color: "#f7a600", description: "مهندسی آلمانی با تمرکز بر ترمزگیری کوتاه و رانندگی ایمن." },
  { slug: "goodyear", name: "Goodyear", fa: "گودیر", country: "آمریکا", color: "#003087", description: "تایرهای همه‌فصل با دوام بالا برای مسافت‌های طولانی." },
  { slug: "hankook", name: "Hankook", fa: "هانکوک", country: "کره", color: "#ff6a13", description: "تعادل قیمت و کیفیت در تایرهای سواری و شاسی‌بلند." },
  { slug: "kumho", name: "Kumho", fa: "کومهو", country: "کره", color: "#e4002b", description: "محصولات اقتصادی با کیفیت ساخت مناسب جاده‌های شهری." },
  { slug: "nexen", name: "Nexen", fa: "نکسن", country: "کره", color: "#00a3e0", description: "تایرهای نرم و کم‌صدا با راندمان مناسب برای خودروهای آسیایی." },
  { slug: "nankang", name: "Nankang", fa: "نانکنگ", country: "تایوان", color: "#e60012", description: "مدل‌های مقاوم با تنوع سایز گسترده و قیمت رقابتی." },
  { slug: "maxxis", name: "Maxxis", fa: "مکسیس", country: "تایوان", color: "#ffb81c", description: "تخصص در تایرهای آفرود و شاسی‌بلند با آج‌های مقاوم." },
  { slug: "sumitomo", name: "Sumitomo", fa: "سومیتومو", country: "ژاپن", color: "#009639", description: "دوام و پایداری ژاپنی با قیمتی متعادل." },
  { slug: "dunlop", name: "Dunlop", fa: "دانلوپ", country: "ژاپن", color: "#ffd100", description: "سابقه طولانی در مسابقات و تایرهای عملکرد بالا." },
  { slug: "lassa", name: "Lassa", fa: "لاسا", country: "ترکیه", color: "#0055a5", description: "محصولات خوش‌قیمت با کیفیت مناسب مسیرهای شهری." },
  { slug: "barz", name: "Barz", fa: "بارز", country: "ایران", color: "#0f7b3f", description: "تولیدکننده تایرهای سواری و باری با خدماتی گسترده." },
  { slug: "kavir", name: "Kavir Tire", fa: "کویر تایر", country: "ایران", color: "#d71920", description: "تنوع بالای سایز و عرضه سراسری در بازار ایران." },
  { slug: "iran-tire", name: "Iran Tire", fa: "ایران تایر", country: "ایران", color: "#1b5e20", description: "یکی از قدیمی‌ترین تولیدکنندگان تایر در ایران." },
  { slug: "yazd-tire", name: "Yazd Tire", fa: "یزد تایر", country: "ایران", color: "#f9a11b", description: "تایرهای باری و سواری با قیمت مصوب و ضمانت اصالت." },
  { slug: "petlas", name: "Petlas", fa: "پتلاس", country: "ترکیه", color: "#e4002b", description: "انتخاب اقتصادی برای خودروهای شهری و شاسی‌بلند." },
  { slug: "landsail", name: "Landsail", fa: "لندسیل", country: "چین", color: "#004b93", description: "مدل‌های سواری و شاسی‌بلند با کیفیت روبه‌رشد." },
  { slug: "triangle", name: "Triangle", fa: "تراینگل", country: "چین", color: "#0057a3", description: "تایرهای بادوام با قیمت مناسب برای مصرف روزانه." },
  { slug: "gt", name: "GT Radial", fa: "جی‌تی", country: "اندونزی", color: "#e2231a", description: "تنوع خوب در سایزهای رایج بازار ایران." },
  { slug: "roadcruza", name: "Roadcruza", fa: "رودکروزا", country: "چین", color: "#0066b3", description: "تخصص در تایرهای آفرود و گل‌جنگی اقتصادی." },
  { slug: "sonar", name: "Sonar", fa: "سونار", country: "تایوان", color: "#f26722", description: "زیرمجموعه نانکنگ با تمرکز بر بازارهای صادراتی." },
  { slug: "comforzer", name: "Comforzer", fa: "کامفورزر", country: "چین", color: "#2e7d32", description: "گزینه اقتصادی برای خودروهای سواری پرتردد." },
  { slug: "trazano", name: "Trazano", fa: "ترازانو", country: "چین", color: "#1f6f43", description: "تنوع مناسب در سایزهای شاسی‌بلند و سواری با قیمت رقابتی." },
  { slug: "jay-planet", name: "Jay Planet", fa: "جی‌پلنت", country: "چین", color: "#0f5c8c", description: "مدل‌های سواری و شاسی‌بلند با کیفیت ساخت مناسب." },
  { slug: "razi-tire", name: "Razi Tire", fa: "رازی تایر", country: "ایران", color: "#2f6b2f", description: "تولیدکننده تایرهای سواری و باری با عرضه سراسری." },
  { slug: "kinforest", name: "Kinforest", fa: "کین‌فارست", country: "چین", color: "#2b7a4b", description: "تایرهای سواری و آفرود با قیمت اقتصادی." },
  { slug: "lucini", name: "Lucini", fa: "لوچینی", country: "چین", color: "#8a5a2b", description: "مدل‌های سواری با تمرکز بر رانندگی شهری." },
  { slug: "starmax", name: "Starmax", fa: "استارمکس", country: "تایوان", color: "#b3541e", description: "تایرهای سواری و شاسی‌بلند با تنوع سایز." },
  { slug: "kenex", name: "Kenex", fa: "کنکس", country: "چین", color: "#4b5d8a", description: "گزینه اقتصادی برای خودروهای سواری." },
  { slug: "mashhad-wheel", name: "Mashhad Wheel", fa: "مشهد رینگ", country: "ایران", color: "#6b6f2a", description: "رینگ فولادی و آلومینیومی برای خودروهای داخلی." },
  { slug: "saipa-rim", name: "Saipa Rim", fa: "رینگ‌سازی سایپا", country: "ایران", color: "#2e5f8a", description: "رینگ‌های استاندارد و اسپرت با ضمانت اصالت." },
];

const p = (
  slug: string,
  name: string,
  brand: string,
  category: string,
  size: string,
  loadIndex: string,
  speed: string,
  year: string,
  price: number,
  art: Product["art"],
  rating: number,
  reviews: number,
  extras: Partial<Product> = {},
): Product => {
  const match = size.match(/^(\d+)\/(\d+)[A-Z]?(\d+)/i);
  const flotation = size.match(/^([\d.]+)R(\d+)/i);
  const width = match?.[1] ?? flotation?.[1] ?? size;
  const ratio = match?.[2] ?? "—";
  const diameter = match?.[3] ?? flotation?.[2] ?? size;
  const load = loadIndex.replace(/[^0-9]/g, "") || "—";
  return {
    slug,
    name,
    brand,
    category,
    size,
    width,
    ratio,
    diameter,
    loadIndex: load,
    speed,
    year,
    price,
    art,
    rating,
    reviews,
    badges: [],
    description:
      "این تایر با ترکیب آج بهینه و ترکیبات لاستیک مقاوم، چسبندگی مطمئن و رانندگی آرام را در جاده‌های شهری و برون‌شهری فراهم می‌کند. مناسب استفاده روزمره با ضمانت اصالت و تاریخ تولید معتبر.",
    features: ["ضمانت اصالت کالا", "تاریخ تولید معتبر", "ارسال سریع", "مشاوره رایگان انتخاب سایز"],
    ...extras,
  };
};

export const products: Product[] = [
  p("nankang-sp9-195-55r15", "لاستیک ۱۹۵/۵۵R15 نانکنگ SP-9", "nankang", "passenger-tire", "195/55R15", "85V", "V", "2025", 13500000, "front", 4.7, 48, { badges: ["پرفروش"], featured: true }),
  p("jplanet-cp672-225-55r18", "لاستیک ۲۲۵/۵۵R18 جی‌پلنت CP672", "gt", "passenger-tire", "225/55R18", "98V", "V", "2025", 24000000, "angle", 4.6, 31, { badges: ["پیشنهاد ویژه"], featured: true }),
  p("bridgestone-ep150-205-55r16", "لاستیک ۲۰۵/۵۵R16 بریجستون EP150", "bridgestone", "passenger-tire", "205/55R16", "91V", "V", "2025", 18750000, "front", 4.9, 126, { badges: ["اصل"], featured: true }),
  p("michelin-primacy4-215-60r16", "لاستیک ۲۱۵/۶۰R16 میشلن پریماسی ۴", "michelin", "passenger-tire", "215/60R16", "95H", "H", "2024", 26900000, "front", 4.8, 87, { featured: true }),
  p("pirelli-pzero-245-40r18", "لاستیک ۲۴۵/۴۰R18 پیرلی P Zero", "pirelli", "passenger-tire", "245/40R18", "97Y", "Y", "2025", 41500000, "sport", 4.9, 42, { badges: ["اسپرت"], isNew: true }),
  p("continental-cc7-195-65r15", "لاستیک ۱۹۵/۶۵R15 کنتیننتال CC7", "continental", "passenger-tire", "195/65R15", "91H", "H", "2025", 21300000, "front", 4.8, 64, {}),
  p("hankook-kinergy-205-60r16", "لاستیک ۲۰۵/۶۰R16 هانکوک کینرژی", "hankook", "passenger-tire", "205/60R16", "92H", "H", "2025", 16900000, "front", 4.6, 55, {}),
  p("nexen-nblue-185-65r15", "لاستیک ۱۸۵/۶۵R15 نکسن NBlue", "nexen", "passenger-tire", "185/65R15", "88H", "H", "2024", 11800000, "front", 4.5, 73, { oldPrice: 12900000 }),
  p("kavir-185-65r15", "لاستیک ۱۸۵/۶۵R15 کویر تایر", "kavir", "irani", "185/65R15", "88H", "H", "2025", 7650000, "front", 4.3, 210, { badges: ["ایرانی"] }),
  p("barz-205-60r16", "لاستیک ۲۰۵/۶۰R16 بارز", "barz", "irani", "205/60R16", "92V", "V", "2025", 8900000, "front", 4.2, 164, { badges: ["ایرانی"] }),
  p("iran-tire-185-65r14", "لاستیک ۱۸۵/۶۵R14 ایران تایر", "iran-tire", "irani", "185/65R14", "86T", "T", "2025", 6150000, "front", 4.1, 198, { badges: ["ایرانی"] }),
  p("yazd-tire-195-65r15", "لاستیک ۱۹۵/۶۵R15 یزد تایر", "yazd-tire", "irani", "195/65R15", "91H", "H", "2025", 7350000, "front", 4.2, 143, { badges: ["ایرانی"] }),
  p("maxxis-bravo-265-65r17", "لاستیک ۲۶۵/۶۵R17 مکسیس براوو AT", "maxxis", "suv-tire", "265/65R17", "112T", "T", "2025", 32800000, "suv", 4.8, 58, { badges: ["آفرود"], featured: true }),
  p("dunlop-grandtrek-235-60r18", "لاستیک ۲۳۵/۶۰R18 دانلوپ گرندترک", "dunlop", "suv-tire", "235/60R18", "107V", "V", "2025", 29400000, "suv", 4.7, 36, {}),
  p("sumitomo-suv-225-65r17", "لاستیک ۲۲۵/۶۵R17 سومیتومو", "sumitomo", "suv-tire", "225/65R17", "102H", "H", "2024", 24600000, "suv", 4.6, 29, {}),
  p("roadcruza-ra1100-245-75r16", "لاستیک ۲۴۵/۷۵R16 رودکروزا گل‌جنگی", "roadcruza", "suv-tire", "245/75R16", "120Q", "Q", "2025", 19800000, "suv", 4.5, 44, { badges: ["MT"] }),
  p("lassa-215-65r16", "لاستیک ۲۱۵/۶۵R16 لاسا", "lassa", "suv-tire", "215/65R16", "98H", "H", "2024", 15200000, "suv", 4.4, 51, { oldPrice: 16400000 }),
  p("bridgestone-dueler-265-60r18", "لاستیک ۲۶۵/۶۰R18 بریجستون دیولر", "bridgestone", "suv-tire", "265/60R18", "110H", "H", "2025", 38500000, "suv", 4.9, 22, { isNew: true }),
  p("hankook-vantra-215-70r16", "لاستیک ۲۱۵/۷۰R16 هانکوک وانت‌را", "hankook", "van-pickup-tire", "215/70R16", "108T", "T", "2025", 17400000, "truck", 4.6, 38, {}),
  p("kumho-195-70r15c", "لاستیک ۱۹۵/۷۰R15 کومهو باری", "kumho", "van-pickup-tire", "195/70R15C", "104R", "R", "2024", 12600000, "truck", 4.4, 66, {}),
  p("petlas-185-75r16c", "لاستیک ۱۸۵/۷۵R16 پتلاس ون", "petlas", "van-pickup-tire", "185/75R16C", "104R", "R", "2025", 10400000, "truck", 4.3, 71, {}),
  p("triangle-tr918-750r16", "لاستیک ۷.۵۰R16 تراینگل باری", "triangle", "tbr", "7.50R16", "122L", "L", "2025", 22100000, "truck", 4.5, 27, {}),
  p("sonar-sa302-225-45r17", "لاستیک ۲۲۵/۴۵R17 سونار SA302", "sonar", "passenger-tire", "225/45R17", "94W", "W", "2025", 14200000, "sport", 4.4, 33, { oldPrice: 15600000 }),
  p("comforzer-175-70r13", "لاستیک ۱۷۵/۷۰R13 کامفورزر", "comforzer", "passenger-tire", "175/70R13", "82T", "T", "2025", 5200000, "front", 4.1, 92, {}),
  p("landsail-ls388-215-55r17", "لاستیک ۲۱۵/۵۵R17 لندسیل LS388", "landsail", "passenger-tire", "215/55R17", "94V", "V", "2025", 13900000, "front", 4.4, 47, {}),
  p("mashhad-wheel-15", "رینگ آلومینیومی ۱۵ اینچ مشهد رینگ", "kavir", "wheel", "15", "—", "—", "2025", 9200000, "sport", 4.5, 19, { badges: ["رینگ"] }),
  p("snow-chain-16", "زنجیر چرخ سواری سایز ۱۶", "comforzer", "snow-chain", "16", "—", "—", "2025", 1850000, "truck", 4.2, 61, {}),
  p("lassa-light-truck-195-75r16c", "لاستیک ۱۹۵/۷۵R16 لاسا باری سبک", "lassa", "light-truck-tire", "195/75R16C", "107R", "R", "2025", 14300000, "truck", 4.4, 25, {}),
  p("roadcruza-otr-265-75r16", "لاستیک ۲۶۵/۷۵R16 رودکروزا خارج جاده", "roadcruza", "off-the-road-tire", "265/75R16", "123Q", "Q", "2025", 21800000, "suv", 4.5, 18, { badges: ["MT"] }),
  p("petlas-ambulance-215-75r16c", "لاستیک ۲۱۵/۷۵R16 پتلاس آمبولانس", "petlas", "ambulance-tire", "215/75R16C", "113R", "R", "2025", 19700000, "truck", 4.6, 12, {}),
  p("kavir-approved-185-65r15", "لاستیک ۱۸۵/۶۵R15 کویر نرخ مصوب", "kavir", "approved-rate", "185/65R15", "88H", "H", "2025", 7850000, "front", 4.3, 96, { badges: ["نرخ مصوب"] }),
  p("barz-bias-750r16", "لاستیک ۷.۵۰R16 بارز بایاس", "barz", "بایاس", "7.50R16", "118L", "L", "2025", 16800000, "truck", 4.2, 22, {}),
  p("nankang-sale-205-55r16", "لاستیک ۲۰۵/۵۵R16 نانکنگ فروش ویژه", "nankang", "special-sale", "205/55R16", "91V", "V", "2025", 15900000, "front", 4.6, 41, { oldPrice: 18100000 }),
  p("maxxis-offroad-285-75r16", "لاستیک ۲۸۵/۷۵R16 مکسیس آفرود", "maxxis", "offroad", "285/75R16", "126Q", "Q", "2025", 34700000, "suv", 4.8, 17, { badges: ["آفرود"] }),
  p("yazd-corporative-195-65r15", "لاستیک ۱۹۵/۶۵R15 یزد نرخ سازمانی", "yazd-tire", "corporative-approved-rate", "195/65R15", "91H", "H", "2025", 7450000, "front", 4.2, 54, {}),
  p("bridgestone-offer-205-55r16", "لاستیک ۲۰۵/۵۵R16 بریجستون پیشنهاد ویژه", "bridgestone", "offer", "205/55R16", "91V", "V", "2025", 17900000, "front", 4.9, 63, { oldPrice: 19800000 }),
  p("trazano-sl369-235-60r16", "لاستیک ۲۳۵/۶۰R16 ترازانو SL369", "trazano", "suv-tire", "235/60R16", "100H", "H", "2025", 17600000, "suv", 4.4, 19, {}),
  p("jayplanet-cp672-215-55r17", "لاستیک ۲۱۵/۵۵R17 جی‌پلنت CP672", "jay-planet", "passenger-tire", "215/55R17", "94V", "V", "2025", 16400000, "front", 4.5, 27, {}),
  p("razi-185-65r14", "لاستیک ۱۸۵/۶۵R14 رازی تایر", "razi-tire", "irani", "185/65R14", "86T", "T", "2025", 5950000, "front", 4.0, 88, { badges: ["ایرانی"] }),
  p("kinforest-215-60r16", "لاستیک ۲۱۵/۶۰R16 کین‌فارست", "kinforest", "passenger-tire", "215/60R16", "95H", "H", "2024", 13200000, "front", 4.2, 35, {}),
  p("lucini-175-70r13", "لاستیک ۱۷۵/۷۰R13 لوچینی", "lucini", "passenger-tire", "175/70R13", "82T", "T", "2025", 4950000, "front", 4.0, 44, {}),
  p("starmax-205-55r16", "لاستیک ۲۰۵/۵۵R16 استارمکس", "starmax", "passenger-tire", "205/55R16", "91V", "V", "2025", 12800000, "front", 4.3, 39, {}),
  p("kenex-185-65r15", "لاستیک ۱۸۵/۶۵R15 کنکس", "kenex", "passenger-tire", "185/65R15", "88H", "H", "2024", 9700000, "front", 4.1, 31, {}),
  p("mashhad-wheel-steel-14", "رینگ فولادی ۱۴ اینچ مشهد رینگ", "mashhad-wheel", "wheel", "14", "—", "—", "2025", 4300000, "front", 4.4, 23, { badges: ["رینگ"] }),
  p("saipa-rim-15", "رینگ آلومینیومی ۱۵ اینچ رینگ‌سازی سایپا", "saipa-rim", "wheel", "15", "—", "—", "2025", 8700000, "sport", 4.3, 17, { badges: ["رینگ"] }),
];

export const findBrand = (slug: string) => brands.find((b) => b.slug === slug);
export const findCategory = (slug: string) => categories.find((c) => c.slug === slug);
export const findProduct = (slug: string) => products.find((item) => item.slug === slug);

export const getByCategory = (slug: string) =>
  products.filter((item) => item.category === slug || (slug === "irani" && item.category === "irani"));
