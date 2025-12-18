export const translations = {
  ar: {
    // Menu
    pos: 'نقطة البيع',
    dashboard: 'الرئيسية',
    reports: 'التقارير',
    inventory: 'المخزون',
    orders: 'الطلبات',
    settings: 'الإعدادات',
    admin: 'الإدارة',
    systemName: 'نظام ذكاء',
    
    // Admin
    adminDashboard: 'لوحة التحكم الإدارية',
    staffManagement: 'الموظفين',
    customersCRM: 'العملاء (CRM)',
    expenses: 'المصروفات',
    suppliers: 'الموردين',
    addEmployee: 'إضافة موظف',
    addExpense: 'تسجيل مصروف',
    netProfit: 'صافي الربح',
    totalExpenses: 'إجمالي المصروفات',
    
    // Settings
    settingsTitle: 'إعدادات النظام',
    appearance: 'المظهر',
    darkMode: 'الوضع الليلي',
    darkModeDesc: 'استخدام ألوان داكنة مريحة للعين',
    language: 'اللغة',
    languageDesc: 'تغيير لغة النظام (العربية/English)',
    arabic: 'العربية',
    english: 'English',
    
    // POS
    searchPlaceholder: 'بحث عن منتج...',
    allCategories: 'الكل',
    currentCart: 'السلة الحالية',
    emptyCart: 'أضف منتجات للسلة',
    subtotal: 'المجموع الفرعي',
    tax: 'الضريبة (15%)',
    total: 'الإجمالي',
    pay: 'دفع',
    choosePayment: 'اختر طريقة الدفع',
    cash: 'نقد (Cash)',
    card: 'شبكة (Card)',
    cancel: 'إلغاء'
  },
  en: {
    // Menu
    pos: 'POS',
    dashboard: 'Dashboard',
    reports: 'Reports',
    inventory: 'Inventory',
    orders: 'Orders',
    settings: 'Settings',
    admin: 'Admin',
    systemName: 'Thakaa System',

    // Admin
    adminDashboard: 'Admin Dashboard',
    staffManagement: 'Staff',
    customersCRM: 'CRM',
    expenses: 'Expenses',
    suppliers: 'Suppliers',
    addEmployee: 'Add Employee',
    addExpense: 'Add Expense',
    netProfit: 'Net Profit',
    totalExpenses: 'Total Expenses',

    // Settings
    settingsTitle: 'System Settings',
    appearance: 'Appearance',
    darkMode: 'Dark Mode',
    darkModeDesc: 'Use dark colors to reduce eye strain',
    language: 'Language',
    languageDesc: 'Change system language (Arabic/English)',
    arabic: 'العربية',
    english: 'English',

    // POS
    searchPlaceholder: 'Search for products...',
    allCategories: 'All',
    currentCart: 'Current Cart',
    emptyCart: 'Add items to cart',
    subtotal: 'Subtotal',
    tax: 'Tax (15%)',
    total: 'Total',
    pay: 'Pay',
    choosePayment: 'Choose Payment Method',
    cash: 'Cash',
    card: 'Card',
    cancel: 'Cancel'
  }
};

export type Language = 'ar' | 'en';
export type TranslationKey = keyof typeof translations.ar;
