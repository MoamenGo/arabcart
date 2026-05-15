import type { Category, Product } from "@/types";

const image = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&q=80`;

export const categories: Category[] = [
  {
    id: "cat-electronics",
    name_ar: "الإلكترونيات",
    slug: "electronics",
    description: "هواتف، سماعات، وإكسسوارات ذكية للحياة اليومية.",
    image_url: image("photo-1516321318423-f06f85e504b3"),
    is_active: true,
    created_at: "2026-01-01T10:00:00.000Z"
  },
  {
    id: "cat-fashion",
    name_ar: "الأزياء",
    slug: "fashion",
    description: "ملابس وإكسسوارات عصرية بجودة عالية.",
    image_url: image("photo-1445205170230-053b83016050"),
    is_active: true,
    created_at: "2026-01-01T10:00:00.000Z"
  },
  {
    id: "cat-home",
    name_ar: "المنزل والمطبخ",
    slug: "home-kitchen",
    description: "منتجات عملية تجعل البيت أكثر راحة وتنظيما.",
    image_url: image("photo-1556911220-bff31c812dba"),
    is_active: true,
    created_at: "2026-01-01T10:00:00.000Z"
  },
  {
    id: "cat-beauty",
    name_ar: "العناية والجمال",
    slug: "beauty",
    description: "منتجات عناية موثوقة للبشرة والشعر.",
    image_url: image("photo-1596462502278-27bfdc403348"),
    is_active: true,
    created_at: "2026-01-01T10:00:00.000Z"
  },
  {
    id: "cat-sports",
    name_ar: "الرياضة",
    slug: "sports",
    description: "أدوات رياضية وملابس مريحة للتمرين.",
    image_url: image("photo-1517836357463-d25dfeac3438"),
    is_active: true,
    created_at: "2026-01-01T10:00:00.000Z"
  },
  {
    id: "cat-kids",
    name_ar: "الأطفال",
    slug: "kids",
    description: "ألعاب ومستلزمات آمنة للأطفال.",
    image_url: image("photo-1515488042361-ee00e0ddd4e4"),
    is_active: true,
    created_at: "2026-01-01T10:00:00.000Z"
  }
];

const baseProducts: Omit<Product, "gallery" | "created_at" | "updated_at">[] = [
  ["p-001", "هاتف ذكي Nova X", "nova-x-phone", "هاتف سريع بشاشة AMOLED وكاميرا عالية الدقة.", 14999, 13499, "AC-EL-001", 18, "cat-electronics", "photo-1598327105666-5b89351aff97", true, 4.7, 91],
  ["p-002", "سماعات لاسلكية ProBeat", "probeats-earbuds", "سماعات بعلبة شحن وصوت نقي للمكالمات.", 1899, 1599, "AC-EL-002", 34, "cat-electronics", "photo-1606220945770-b5b6c2c55bf1", true, 4.5, 124],
  ["p-003", "ساعة ذكية Active 5", "active-5-watch", "تتبع النشاط والنوم مع مقاومة للماء.", 3299, null, "AC-EL-003", 8, "cat-electronics", "photo-1523275335684-37898b6baf30", false, 4.3, 44],
  ["p-004", "شاحن سريع USB-C", "fast-usbc-charger", "شاحن جداري بقدرة عالية وحماية من الحرارة.", 499, 399, "AC-EL-004", 0, "cat-electronics", "photo-1583863788434-e58a36330cf0", false, 4.1, 67],
  ["p-005", "قميص قطني كلاسيك", "classic-cotton-shirt", "قميص يومي بخامة قطنية ناعمة وقصة مريحة.", 699, 549, "AC-FA-001", 40, "cat-fashion", "photo-1521572163474-6864f9cf17ab", true, 4.4, 88],
  ["p-006", "حقيبة يد جلدية", "leather-handbag", "حقيبة عملية بتقسيمات داخلية أنيقة.", 2199, 1899, "AC-FA-002", 13, "cat-fashion", "photo-1594223274512-ad4803739b7c", true, 4.8, 71],
  ["p-007", "حذاء رياضي يومي", "daily-sneakers", "حذاء خفيف مناسب للمشي والاستخدام اليومي.", 1699, null, "AC-FA-003", 26, "cat-fashion", "photo-1542291026-7eec264c27ff", false, 4.2, 65],
  ["p-008", "ساعة يد أنيقة", "elegant-wrist-watch", "تصميم معدني بسيط مناسب للعمل والمناسبات.", 1299, 999, "AC-FA-004", 5, "cat-fashion", "photo-1524592094714-0f0654e20314", false, 4.0, 39],
  ["p-009", "خلاط كهربائي 600 وات", "electric-blender-600w", "خلاط قوي للعصائر والصلصات مع كوب زجاجي.", 1399, 1199, "AC-HO-001", 16, "cat-home", "photo-1570222094114-d054a817e56b", true, 4.6, 82],
  ["p-010", "طقم أواني ستانلس", "stainless-cookware-set", "طقم أواني متين يناسب كل أنواع المواقد.", 2899, 2499, "AC-HO-002", 10, "cat-home", "photo-1584990347449-a0a5f171a012", true, 4.5, 58],
  ["p-011", "مصباح مكتب LED", "led-desk-lamp", "مصباح بإضاءة قابلة للتعديل ومنفذ شحن.", 649, null, "AC-HO-003", 22, "cat-home", "photo-1507473885765-e6ed057f782c", false, 4.3, 43],
  ["p-012", "منظم مطبخ متعدد", "kitchen-organizer", "وحدات تخزين ذكية للأدراج والرفوف.", 349, 299, "AC-HO-004", 3, "cat-home", "photo-1556911261-6bd341186b2f", false, 4.2, 25],
  ["p-013", "سيروم فيتامين سي", "vitamin-c-serum", "سيروم خفيف لإشراقة البشرة وتوحيد المظهر.", 499, 429, "AC-BE-001", 50, "cat-beauty", "photo-1620916566398-39f1143ab7be", true, 4.7, 102],
  ["p-014", "كريم ترطيب يومي", "daily-moisturizer", "ترطيب لطيف مناسب للاستخدام اليومي.", 349, null, "AC-BE-002", 38, "cat-beauty", "photo-1571781926291-c477ebfd024b", false, 4.4, 77],
  ["p-015", "فرشاة شعر حرارية", "thermal-hair-brush", "تصفيف سريع بدرجات حرارة متعددة.", 899, 749, "AC-BE-003", 12, "cat-beauty", "photo-1522338242992-e1a54906a8da", false, 4.1, 36],
  ["p-016", "مجموعة عناية رجالية", "men-care-kit", "مجموعة حلاقة وعناية مناسبة للهدايا.", 799, 649, "AC-BE-004", 7, "cat-beauty", "photo-1580870069867-74c57ee1bb07", true, 4.3, 52],
  ["p-017", "حقيبة رياضية مقاومة للماء", "waterproof-gym-bag", "حقيبة واسعة للتمرين والسفر القصير.", 799, 649, "AC-SP-001", 21, "cat-sports", "photo-1553062407-98eeb64c6a62", true, 4.6, 68],
  ["p-018", "بساط يوغا مانع للانزلاق", "non-slip-yoga-mat", "بساط مريح بسماكة مناسبة للتمارين المنزلية.", 449, null, "AC-SP-002", 30, "cat-sports", "photo-1601925260368-ae2f83cf8b7f", false, 4.5, 82],
  ["p-019", "زجاجة ماء حرارية", "thermal-water-bottle", "تحافظ على البرودة والحرارة لساعات طويلة.", 299, 249, "AC-SP-003", 45, "cat-sports", "photo-1602143407151-7111542de6e8", false, 4.4, 96],
  ["p-020", "دمبل قابل للتعديل", "adjustable-dumbbell", "وزن قابل للتغيير للتمارين المنزلية.", 1799, 1499, "AC-SP-004", 4, "cat-sports", "photo-1576678927484-cc907957088c", false, 4.2, 31],
  ["p-021", "لعبة مكعبات تعليمية", "educational-blocks", "مكعبات آمنة لتنمية المهارات الحركية.", 399, 329, "AC-KI-001", 32, "cat-kids", "photo-1566576912321-d58ddd7a6088", true, 4.8, 110],
  ["p-022", "حقيبة مدرسة خفيفة", "light-school-bag", "حقيبة ظهر مريحة بألوان مرحة.", 599, null, "AC-KI-002", 17, "cat-kids", "photo-1588072432836-e10032774350", false, 4.3, 49],
  ["p-023", "كرسي طعام للأطفال", "kids-dining-chair", "كرسي آمن قابل للتنظيف بسهولة.", 1299, 1099, "AC-KI-003", 9, "cat-kids", "photo-1596461404969-9ae70f2830c1", false, 4.2, 28],
  ["p-024", "مجموعة ألوان للرسم", "kids-art-set", "ألوان وأدوات رسم مناسبة للمدرسة والمنزل.", 249, 199, "AC-KI-004", 60, "cat-kids", "photo-1513364776144-60967b0f800f", true, 4.7, 134]
].map((row) => {
  const [id, name_ar, slug, description_ar, price, sale_price, sku, stock_quantity, category_id, imageId, is_featured, rating, sold_count] = row as [
    string,
    string,
    string,
    string,
    number,
    number | null,
    string,
    number,
    string,
    string,
    boolean,
    number,
    number
  ];
  return {
    id,
    name_ar,
    slug,
    description_ar,
    specifications: {
      "الضمان": "عام واحد",
      "بلد المنشأ": "مستورد",
      "الحالة": "جديد"
    },
    price,
    sale_price,
    sku,
    stock_quantity,
    category_id,
    image_url: image(imageId),
    is_featured,
    is_active: true,
    rating,
    sold_count
  };
});

export const products: Product[] = baseProducts.map((product, index) => ({
  ...product,
  gallery: [product.image_url, product.image_url],
  created_at: new Date(Date.UTC(2026, 0, index + 1)).toISOString(),
  updated_at: new Date(Date.UTC(2026, 1, index + 1)).toISOString()
}));

export const getCategoryBySlug = (slug: string) => categories.find((category) => category.slug === slug);
export const getProductBySlug = (slug: string) => products.find((product) => product.slug === slug);
export const getCategoryName = (id: string) => categories.find((category) => category.id === id)?.name_ar ?? "غير مصنف";
