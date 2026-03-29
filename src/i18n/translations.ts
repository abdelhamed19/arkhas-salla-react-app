export type Language = 'ar' | 'en';

export const translations = {
  ar: {
    // App
    appName: 'أرخص سلة 🛒',
    tagline: 'قارن أسعار منتجاتك في ثوانٍ',

    // Search
    searchPlaceholder: 'ابحث عن منتج...',

    // Filters
    filterAll: 'الكل',
    filterLowest: 'الأقل سعراً',
    filterHighest: 'الأعلى سعراً',

    // Categories
    catAll: 'الكل',
    catElectronics: 'إلكترونيات',
    catClothing: 'ملابس',
    catFood: 'طعام',
    catFurniture: 'أثاث',
    catHomeAppliances: 'أدوات منزلية',
    catSports: 'رياضة',
    catHealth: 'صحة وجمال',
    catToys: 'ألعاب',
    catCars: 'سيارات',
    catFoodBev: 'طعام وشراب',

    // Results
    products: 'منتج',
    loading: 'جاري التحميل...',

    // States
    noResults: 'لا توجد نتائج',
    noResultsSub: 'جرب تغيير الفلاتر أو كلمة البحث',
    connectionError: 'حدث خطأ في الاتصال',
    connectionErrorSub: 'تأكد من اتصالك بالإنترنت',
    retry: 'إعادة المحاولة',

    // Product card
    avgPrice: 'متوسط السعر',
    currency: 'ج.م',

    // Product detail
    backBtn: 'رجوع',
    stores: 'متاجر',
    available: 'متاح',
    lowestPrice: 'أقل سعر',
    notAvailable: 'غير متوفر',
    cheapestAt: 'أرخص سعر متاح في',
    at: 'بـ',
    pricesInStores: 'الأسعار في المتاجر',
    tapForHistory: 'اضغط لرؤية سجل الأسعار',
    priceHistory: 'سجل الأسعار',
    lastUpdated: 'آخر تحديث:',
    outOfStock: 'غير متاح',
    cheapest: 'الأرخص',
    noPrices: 'لا توجد أسعار متاحة حالياً',
    barcode: 'باركود:',

    // Tabs
    tabHome: 'الرئيسية',
    tabRecent: 'الأخيرة',
    tabAccount: 'حسابي',

    // Categories screen
    allCategories: 'كل الأقسام',
    browseCategories: 'تصفح الأقسام',
    productsInCategory: 'منتجات القسم',

    // Placeholder screens
    comingSoon: 'قريباً',
    recentSearches: 'آخر عمليات البحث',
    account: 'الحساب',
  },

  en: {
    // App
    appName: 'Arkhass Salla 🛒',
    tagline: 'Compare product prices in seconds',

    // Search
    searchPlaceholder: 'Search for a product...',

    // Filters
    filterAll: 'All',
    filterLowest: 'Lowest Price',
    filterHighest: 'Highest Price',

    // Categories
    catAll: 'All',
    catElectronics: 'Electronics',
    catClothing: 'Clothing',
    catFood: 'Food',
    catFurniture: 'Furniture',
    catHomeAppliances: 'Home Appliances',
    catSports: 'Sports',
    catHealth: 'Health & Beauty',
    catToys: 'Toys & Games',
    catCars: 'Cars',
    catFoodBev: 'Food & Beverages',

    // Results
    products: 'products',
    loading: 'Loading...',

    // States
    noResults: 'No results found',
    noResultsSub: 'Try changing filters or search term',
    connectionError: 'Connection error',
    connectionErrorSub: 'Check your internet connection',
    retry: 'Retry',

    // Product card
    avgPrice: 'Avg. price',
    currency: 'EGP',

    // Product detail
    backBtn: 'Back',
    stores: 'stores',
    available: 'available',
    lowestPrice: 'Lowest price',
    notAvailable: 'Unavailable',
    cheapestAt: 'Cheapest price available at',
    at: 'for',
    pricesInStores: 'Prices across stores',
    tapForHistory: 'Tap to see price history',
    priceHistory: 'Price history',
    lastUpdated: 'Last updated:',
    outOfStock: 'Out of stock',
    cheapest: 'Cheapest',
    noPrices: 'No prices available right now',
    barcode: 'Barcode:',

    // Tabs
    tabHome: 'Home',
    tabRecent: 'Recent',
    tabAccount: 'Account',

    // Categories screen
    allCategories: 'All Categories',
    browseCategories: 'Browse Categories',
    productsInCategory: 'Products in Category',

    // Placeholder screens
    comingSoon: 'Coming Soon',
    recentSearches: 'Recent Searches',
    account: 'Account',
  },
} as const;

export type TranslationKeys = keyof typeof translations.ar;