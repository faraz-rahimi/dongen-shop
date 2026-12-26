export const productCategories = [
  "آویز کلید",
  "گوشواره",
  "گردنبند",
  "آویز موبایل",
  "دستبند",
] as const;

export type ProductCategory = (typeof productCategories)[number];

export type Product = {
  id: string;
  name: string;
  category: ProductCategory;
  description: string;
  price: number;
  badge?: string;
};

// Dummy data until the database is connected.
export const products: Product[] = [
  {
    id: "lucky-clover-keychain",
    name: "آویز کلید شبدر شانس",
    category: "آویز کلید",
    description:
      "آویز کلید کوچک با شبدر چهارپر برای آویز کردن به کلیدها و کیف.",
    price: 320000,
    badge: "پرفروش",
  },
  {
    id: "silver-moon-earrings",
    name: "گوشواره ماه نقره‌ای",
    category: "گوشواره",
    description:
      "گوشواره‌های ظریف با هلال ماه و ستاره‌های کوچک برای روزهای خاص.",
    price: 480000,
    badge: "جدید",
  },
  {
    id: "turquoise-eye-necklace",
    name: "گردنبند چشم فیروزه‌ای",
    category: "گردنبند",
    description:
      "گردنبند ظریف با سنگ فیروزه‌ای برای کامل کردن استایل روزمره.",
    price: 520000,
    badge: "محبوب",
  },
  {
    id: "shooting-star-phone-charm",
    name: "آویز موبایل ستاره دنباله‌دار",
    category: "آویز موبایل",
    description:
      "آویز موبایل سبک با ستاره‌های کوچک برای همراهی همیشگی.",
    price: 190000,
  },
  {
    id: "magic-heart-bracelet",
    name: "دستبند قلب جادویی",
    category: "دستبند",
    description:
      "دستبند ظریف با قلب کوچک؛ یک هدیه‌ی کیوت و دوست‌داشتنی.",
    price: 350000,
  },
  {
    id: "forest-leaf-keychain",
    name: "آویز کلید برگ درخت",
    category: "آویز کلید",
    description:
      "آویز کلید سبز و کوچک با طرح برگ برای همراه داشتن حس طبیعت.",
    price: 240000,
  },
  {
    id: "little-sun-earrings",
    name: "گوشواره خورشید کوچک",
    category: "گوشواره",
    description:
      "گوشواره‌های طلایی کوچک با طرح خورشید برای روزهای آفتابی.",
    price: 410000,
    badge: "جدید",
  },
  {
    id: "rainy-cloud-necklace",
    name: "گردنبند ابر بارانی",
    category: "گردنبند",
    description:
      "گردنبند ظریف با طرح ابر و قطره‌های باران برای روزهای آرام.",
    price: 380000,
  },
  {
    id: "cute-bear-phone-charm",
    name: "آویز موبایل خرس کیوت",
    category: "آویز موبایل",
    description:
      "آویز موبایل کوچک با عروسک خرس کیوت که همیشه همراهت است.",
    price: 170000,
    badge: "پرفروش",
  },
  {
    id: "butterfly-bracelet",
    name: "دستبند پروانه‌ای",
    category: "دستبند",
    description:
      "دستبند نازک با پروانه‌های ریز و براق برای استایل دخترانه.",
    price: 310000,
  },
  {
    id: "magic-cat-keychain",
    name: "آویز کلید گربه جادویی",
    category: "آویز کلید",
    description:
      "آویز کلید بامزه با طرح گربه و چشم‌های درشت و براق.",
    price: 280000,
  },
  {
    id: "pearl-earrings",
    name: "گوشواره مرواریدی",
    category: "گوشواره",
    description:
      "گوشواره‌های ظریف با مرواریدهای کوچک و درخشان.",
    price: 450000,
  },
];
