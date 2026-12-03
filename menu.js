// منيو ويكلي — عدّل هذا الملف لتغيير الأصناف أو الأسعار أو الصور.
//
// كل صنف:
//   ar, en   — الاسم بالعربي والإنجليزي
//   desc     — الوصف (اختياري)
//   price    — السعر بالريال
//   cal      — السعرات الحرارية (اختياري)
//   temp     — "hot" أو "iced" للصنف اللي له حالة وحدة (اختياري)
//   img      — اسم الصورة داخل مجلد img/ بدون الامتداد (اختياري؛ بدونها تطلع رسمة مؤقتة)
//   note     — ملاحظة صغيرة (اختياري)
// الصنف اللي له حار وبارد: ضع hot و iced بدل price/cal/img، وكل واحد فيه price و cal و img و ar/en إذا الاسم يختلف.
// قهوة اليوم: sizes = قائمة الأحجام.

const ADDONS = [
  { ar: "فوم بروتين إضافي", price: 10, cal: 137 },
];

const MENU = [
  {
    id: "coffee", ar: "مشروبات القهوة", en: "Coffee Drinks",
    items: [
      { ar: "قهوة اليوم", en: "Coffee of the Day",
        hot: { img: "coffee-day-hot" }, iced: { img: "coffee-day-iced" }, cal: 3,
        sizes: [["S", "7 oz", 6], ["M", "9 oz", 8], ["L", "12 oz", 12], ["XL", "16 oz", 14]] },
      { ar: "تركش كوفي", en: "Turkish Coffee", temp: "hot", price: 7, cal: 15, img: "turkish-coffee" },
      { ar: "أمريكانو", en: "Americano", hot: { ar: "أمريكانو حار", en: "Hot Americano", price: 10, cal: 3, img: "hot-americano" }, iced: { ar: "أمريكانو بارد", en: "Iced Americano", price: 10, cal: 3, img: "iced-americano" } },
      { ar: "لاتيه", en: "Latte", hot: { ar: "لاتيه حار", en: "Latte", price: 14, cal: 125, img: "latte-hot" }, iced: { ar: "آيس لاتيه", en: "Iced Latte", price: 14, cal: 137, img: "latte-iced" } },
      { ar: "آيس سبانش لاتيه", en: "Iced Spanish Latte", temp: "iced", price: 13, cal: 301, img: "iced-spanish-latte" },
      { ar: "كورتادو", en: "Cortado", temp: "hot", price: 10, cal: 67, img: "cortado" },
      { ar: "كابتشينو", en: "Cappuccino", temp: "hot", price: 13, cal: 112, img: "cappuccino" },
      { ar: "إسبريسو", en: "Espresso", temp: "hot", price: 8, cal: 4, img: "espresso" },
      { ar: "إسبريسو ماكياتو", en: "Espresso Macchiato", temp: "hot", price: 9, cal: 15, img: "espresso-macchiato" },
    ],
  },
  {
    id: "drinks", ar: "المشروبات", en: "Drinks",
    items: [
      { ar: "آيس هاواي", en: "Ice Haway", temp: "iced", price: 17, cal: 60, img: "ice-haway" },
      { ar: "آيس كركديه", en: "Iced Hibiscus", temp: "iced", price: 6, cal: 40, img: "iced-hibiscus", desc: "شاي مثلج بنكهة الكركديه المنعشة، بطعم فاكهي حامض وحلو في الوقت نفسه" },
      { ar: "ماتشا", en: "Matcha", hot: { ar: "ماتشا حار", en: "Hot Matcha", price: 13, cal: 150, img: "hot-matcha" }, iced: { ar: "ماتشا بارد", en: "Iced Matcha", price: 13, cal: 150, img: "iced-matcha" } },
      { ar: "كاتشا ماتشا", en: "Catch a Matcha", temp: "iced", price: 17, cal: 78, img: "catcha-matcha" },
      { ar: "ريد سي موهيتو", en: "Red Sea Mojito", temp: "iced", price: 14, cal: 52, img: "red-sea-mojito" },
      { ar: "آيس تي ليمون", en: "Ice Tea Lemon", temp: "iced", price: 15, cal: 51, img: "ice-tea-lemon" },
      { ar: "كولا كولد فوم", en: "Cola Cold Foam", temp: "iced", price: 12, cal: 70, img: "cola-cold-foam" },
      { ar: "ألفريدو بارد", en: "Iced Alfredo", temp: "iced", price: 12, cal: 180, img: "iced-alfredo" },
    ],
  },
  {
    id: "desserts", ar: "الحلويات", en: "Desserts",
    items: [
      { ar: "مانجو باسك تشيز كيك", en: "Mango Basque Cheesecake", price: 19, cal: 326, img: "mango-basque", desc: "تشيز كيك باسك كريمي بقوام ناعم وغني، مع نكهة المانجو المنعشة" },
      { ar: "تمر", en: "Dates", price: 9, cal: 360, img: "dates", desc: "3 حبات تمر فاخرة بحشوات وتغطيات متنوعة من الفول السوداني، البيكان، جوز الهند والحليب المحمّص، تجمع بين حلاوة التمر وغنى المكسرات", note: "فول سوداني – بيكان – حليب محموس · الحبات محددة وما تنختار" },
      { ar: "سنيكرز بودينق", en: "Snickers Pudding", price: 15, cal: 379, img: "snickers-pudding", desc: "حلى بودينق بطبقات غنية من الشوكولاتة والكريمة مع لمسات مستوحاة من شوكولاتة السنيكرز" },
      { ar: "ويكلي كيك", en: "Weekly Cake", price: 19, cal: 403, img: "weekly-cake" },
      { ar: "كوكيز ويكلي", en: "Weekly Cookies", price: 9, cal: 433, img: "weekly-cookies", desc: "كوكيز طازج بقوام هش من الخارج وطري من الداخل، محضر بنكهة الزبدة مع قطع الشوكولاتة الغنية" },
    ],
  },
  {
    id: "bites", ar: "بايتس", en: "Sweet Treats",
    items: [
      { ar: "شوكلت سابليه", en: "Chocolate Sablé", price: 16, cal: 356, img: "chocolate-sable", desc: "سابليه بالشوكلت بطبقات متناسقة وقوام غني، تجمع بين نعومة الشوكلاته وقوام السابليه الهش" },
      { ar: "بايتس الحليب المحموس", en: "Toasted Milk Bites", price: 8, cal: 52, img: "toasted-milk-bites", desc: "قاعدة من الحليب المحموس مغطاة بالشوكلاته، بمزيج متوازن من النكهات" },
      { ar: "لايم لوف كيك", en: "Lime Loaf Cake", price: 7, cal: 157, img: "lime-loaf", desc: "لوف كيك بنكهة الليمون بقوام طري وهش" },
      { ar: "كوكونت لوف كيك", en: "Coconut Loaf Cake", price: 7, cal: 265, img: "coconut-loaf", desc: "لوف كيك بنكهة جوز الهند، مغطى بالشوكلاته البيضاء ورشة جوز الهند" },
    ],
  },
  {
    id: "pastries", ar: "المخبوزات", en: "Pastries",
    items: [
      { ar: "ميني كروسون ليمون", en: "Mini Lemon Croissant", price: 9, cal: 140, img: "mini-lemon-croissant", note: "تُباع قطعتين · 70 سعرة للحبة", desc: "كرواسون صغير هش وذهبي، محشو ومغطى بلمسة من صوص الليمون المنعش" },
      { ar: "ميني كروسون شوكلت", en: "Mini Chocolate Croissant", price: 9, cal: 140, img: "mini-chocolate-croissant", note: "تُباع قطعتين · 70 سعرة للحبة", desc: "كرواسون صغير بطبقات هشة وغنية، محشو بالشوكولاتة" },
      { ar: "ميني كروسون فيتا تشيز", en: "Mini Feta Cheese Croissant", price: 9, cal: 140, img: "mini-feta-croissant", note: "تُباع قطعتين · 70 سعرة للحبة", desc: "كرواسون صغير هش محشو بجبنة الفيتا الكريمية، بنكهة مالحة وغنية ورشة نعناع" },
      { ar: "تارت السبانخ", en: "Spinach Tart", price: 10, cal: 187, img: "spinach-tart", desc: "عجينة هشة وحشوة كريمية بالسبانخ والمشروم، بسطح ذهبي محمّر" },
      { ar: "كرات البروتين", en: "Protein Balls", price: 8, cal: 51, img: "protein-balls", note: "حبتين", desc: "كرات لذيذة غنية بالبروتين" },
      { ar: "كورة الفول السوداني", en: "Peanut Ball", price: 5, cal: 182, img: "peanut-ball", desc: "كرات بنكهة الفول السوداني الغنية وقوام متماسك" },
    ],
  },
  {
    id: "sandwiches", ar: "الساندويتشات", en: "Sandwiches",
    items: [
      { ar: "برتزل دجاج", en: "Bretzel Chicken", price: 12, cal: 332, img: "bretzel-chicken", desc: "خبز برتزل طري ومحمّر بحشوة الدجاج المتوازنة واللذيذة" },
      { ar: "برتزل مكس تشيز بيستو", en: "Bretzel Mix Cheese Pesto", price: 12, cal: 312, img: "bretzel-pesto", desc: "خبز برتزل طري ومحمّر بحشوة الأجبان والبيستو" },
      { ar: "برتزل بيض", en: "Bretzel Egg", price: 12, cal: 358, img: "bretzel-egg", desc: "خبز برتزل طري ومحمّر بحشوة البيض مع الخس" },
      { ar: "برتزل تونة هالبينو", en: "Bretzel Tuna Jalapeño", price: 12, cal: 398, img: "bretzel-tuna", desc: "خبز برتزل طري ومحمّر بحشوة التونة والهالبينو، بطابع غني وحار شوي" },
    ],
  },
];
