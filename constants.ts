import { Product, Supplier, Order, OrderStatus, PaymentMethod, DeliveryProvider, Employee, Customer, Expense, SupplierTransaction, RawMaterial } from './types';

// --- Raw Materials (The Inventory Database) ---
export const INITIAL_RAW_MATERIALS: RawMaterial[] = [
  { id: 'RM-001', name: 'بن اسبريسو (Espresso Beans)', currentStock: 4250, unit: 'g', minLevel: 1000, maxLevel: 5000 }, // 5kg bag, slightly used
  { id: 'RM-002', name: 'حليب طازج (Fresh Milk)', currentStock: 8500, unit: 'ml', minLevel: 3000, maxLevel: 20000 }, // Daily delivery
  { id: 'RM-003', name: 'أكواب ورقية (Paper Cups)', currentStock: 342, unit: 'pcs', minLevel: 100, maxLevel: 1000 },
  { id: 'RM-004', name: 'سيروب فانيلا (Vanilla Syrup)', currentStock: 450, unit: 'ml', minLevel: 100, maxLevel: 750 },
  { id: 'RM-005', name: 'صوص شوكولاتة (Chocolate Sauce)', currentStock: 1200, unit: 'ml', minLevel: 500, maxLevel: 2000 },
  { id: 'RM-006', name: 'بن مختص (Filter Coffee)', currentStock: 1800, unit: 'g', minLevel: 500, maxLevel: 3000 },
];

export const CATEGORIES = [
  'الكل', 
  'مشروبات ساخنة', 
  'مشروبات باردة', 
  'مشروبات مقطرة', 
  'مشروبات الصيف', 
  'حلا', 
  'مخبوزات', 
  'فطور'
];

// Helper to create simple recipe
const r = (id: string, amount: number) => ({ rawMaterialId: id, amount });

export const INITIAL_PRODUCTS: Product[] = [
  // Hot Beverages
  { 
    id: 'h1', name: 'اسبريسو', price: 12.00, category: 'مشروبات ساخنة', 
    image: 'https://images.unsplash.com/photo-1510591509098-f4fdc6d0ff04?auto=format&fit=crop&q=80&w=400', 
    sku: 'HOT-001', stock: 150, // High stock (beans)
    recipe: [r('RM-001', 18), r('RM-003', 1)]
  },
  { 
    id: 'h2', name: 'ميكاتو', price: 14.00, category: 'مشروبات ساخنة', 
    image: 'https://images.unsplash.com/photo-1557772611-722fbe20bd6b?auto=format&fit=crop&q=80&w=400', 
    sku: 'HOT-002', stock: 145,
    recipe: [r('RM-001', 18), r('RM-002', 30), r('RM-003', 1)]
  },
  { 
    id: 'h4', name: 'كورتادو', price: 16.00, category: 'مشروبات ساخنة', 
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400', 
    sku: 'HOT-004', stock: 132, recipe: [r('RM-001', 18), r('RM-002', 100), r('RM-003', 1)] 
  },
  { 
    id: 'h5', name: 'فلات وايت', price: 18.00, category: 'مشروبات ساخنة', 
    image: 'https://images.unsplash.com/photo-1577968897966-3d4325b36b61?auto=format&fit=crop&q=80&w=400', 
    sku: 'HOT-005', stock: 128, 
    recipe: [r('RM-001', 18), r('RM-002', 120), r('RM-003', 1)] 
  },
  { 
    id: 'h6', name: 'كابتشينو', price: 18.00, category: 'مشروبات ساخنة', 
    image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&q=80&w=400', 
    sku: 'HOT-006', stock: 120,
    recipe: [r('RM-001', 18), r('RM-002', 150), r('RM-003', 1)] 
  },
  { 
    id: 'h7', name: 'لاتيه', price: 20.00, category: 'مشروبات ساخنة', 
    image: 'https://images.unsplash.com/photo-1570968992193-d6ea04ddacd4?auto=format&fit=crop&q=80&w=400', 
    sku: 'HOT-007', stock: 115,
    recipe: [r('RM-001', 18), r('RM-002', 200), r('RM-003', 1)]
  },
  { 
    id: 'h3', name: 'امريكانو', price: 14.00, category: 'مشروبات ساخنة', 
    image: 'https://images.unsplash.com/photo-1551030173-122f52d0b585?auto=format&fit=crop&q=80&w=400', 
    sku: 'HOT-003', stock: 140, recipe: [r('RM-001', 18), r('RM-003', 1)] 
  },
  { 
    id: 'h9', name: 'سبانش لاتيه', price: 24.00, category: 'مشروبات ساخنة', 
    image: 'https://images.unsplash.com/photo-1620916297397-a4a5402a3c6c?auto=format&fit=crop&q=80&w=400', 
    sku: 'HOT-009', stock: 85 
  },
  { 
    id: 'h8', name: 'موكا', price: 22.00, category: 'مشروبات ساخنة', 
    image: 'https://images.unsplash.com/photo-1578314675249-a6910f80cc4e?auto=format&fit=crop&q=80&w=400', 
    sku: 'HOT-008', stock: 90,
    recipe: [r('RM-001', 18), r('RM-002', 180), r('RM-005', 30), r('RM-003', 1)]
  },
  { 
    id: 'h13', name: 'هوت شوكلت', price: 20.00, category: 'مشروبات ساخنة', 
    image: 'https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?auto=format&fit=crop&q=80&w=400', 
    sku: 'HOT-013', stock: 65 
  },
  { 
    id: 'h11', name: 'شاي أحمر', price: 5.00, category: 'مشروبات ساخنة', 
    image: 'https://images.unsplash.com/photo-1597481499750-3e6b22637e12?auto=format&fit=crop&q=80&w=400', 
    sku: 'HOT-011', stock: 200 
  },

  // Cold Beverages
  { 
    id: 'c4', name: 'ايس لاتيه', price: 20.00, category: 'مشروبات باردة', 
    image: 'https://images.unsplash.com/photo-1461023058943-716115933d82?auto=format&fit=crop&q=80&w=400', 
    sku: 'COLD-004', stock: 110, recipe: [r('RM-001', 18), r('RM-002', 150), r('RM-003', 1)] 
  },
  { 
    id: 'c5', name: 'سبانش لاتيه (بارد)', price: 24.00, category: 'مشروبات باردة', 
    image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?auto=format&fit=crop&q=80&w=400', 
    sku: 'COLD-005', stock: 95 
  },
  { 
    id: 'c2', name: 'ايس امريكانو', price: 16.00, category: 'مشروبات باردة', 
    image: 'https://images.unsplash.com/photo-1517959105821-eaf2591984ca?auto=format&fit=crop&q=80&w=400', 
    sku: 'COLD-002', stock: 130, recipe: [r('RM-001', 18), r('RM-003', 1)] 
  },
  { 
    id: 'c3', name: 'كولد برو', price: 24.00, category: 'مشروبات باردة', 
    image: 'https://images.unsplash.com/photo-1461023058943-716115933d82?auto=format&fit=crop&q=80&w=400', 
    sku: 'COLD-003', stock: 45 // Limited batch
  },
  { 
    id: 'c6', name: 'ايس وايت موكا', price: 23.00, category: 'مشروبات باردة', 
    image: 'https://images.unsplash.com/photo-1553909489-cd47e3b23880?auto=format&fit=crop&q=80&w=400', 
    sku: 'COLD-006', stock: 88 
  },
  { 
    id: 'c1', name: 'أوروز سقنتشر (بارد)', price: 26.00, category: 'مشروبات باردة', 
    image: 'https://images.unsplash.com/photo-1517701550927-30cf4ba1dba5?auto=format&fit=crop&q=80&w=400', 
    sku: 'COLD-001', stock: 60 
  },

  // Drip Beverages (Specialty)
  { 
    id: 'd5', name: 'V-60', price: 22.00, category: 'مشروبات مقطرة', 
    image: 'https://images.unsplash.com/photo-1544380905-2b474cb4519c?auto=format&fit=crop&q=80&w=400', 
    sku: 'DRIP-005', stock: 80, recipe: [r('RM-006', 20)]
  },
  { 
    id: 'd2', name: 'كيمكس', price: 24.00, category: 'مشروبات مقطرة', 
    image: 'https://images.unsplash.com/photo-1570597148569-b5708892f39f?auto=format&fit=crop&q=80&w=400', 
    sku: 'DRIP-002', stock: 80 
  },
  { 
    id: 'd4', name: 'قهوة اليوم', price: 12.00, category: 'مشروبات مقطرة', 
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&q=80&w=400', 
    sku: 'DRIP-004', stock: 200 
  },
  { 
    id: 'd1', name: 'آيس دريب', price: 24.00, category: 'مشروبات مقطرة', 
    image: 'https://images.unsplash.com/photo-1525081905268-fc0b46e9d726?auto=format&fit=crop&q=80&w=400', 
    sku: 'DRIP-001', stock: 75 
  },

  // Summer Vibes (Mojitos)
  { 
    id: 's1', name: 'موهيتو توت مشكل', price: 19.00, category: 'مشروبات الصيف', 
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?auto=format&fit=crop&q=80&w=400', 
    sku: 'SUM-001', stock: 42 
  },
  { 
    id: 's2', name: 'موهيتو بطيخ', price: 19.00, category: 'مشروبات الصيف', 
    image: 'https://images.unsplash.com/photo-1587888637140-849b25d04c4f?auto=format&fit=crop&q=80&w=400', 
    sku: 'SUM-002', stock: 35 
  },
  { 
    id: 's5', name: 'آيس تي خوخ', price: 18.00, category: 'مشروبات الصيف', 
    image: 'https://images.unsplash.com/photo-1499638673689-79a0b5115d87?auto=format&fit=crop&q=80&w=400', 
    sku: 'SUM-005', stock: 55 
  },

  // Bakery & Dessert (Real numbers)
  { 
    id: 'ds2', name: 'سان سيباستيان', price: 28.00, category: 'حلا', 
    image: 'https://images.unsplash.com/photo-1533134242443-d4fd215305ad?auto=format&fit=crop&q=80&w=400', 
    sku: 'DST-002', stock: 12 
  },
  { 
    id: 'ds1', name: 'كوكيز كلاسيك', price: 12.00, category: 'حلا', 
    image: 'https://images.unsplash.com/photo-1499636138143-bd630f5cf386?auto=format&fit=crop&q=80&w=400', 
    sku: 'DST-001', stock: 34 
  },
  { 
    id: 'b1', name: 'فرنش توست', price: 26.00, category: 'مخبوزات', 
    image: 'https://images.unsplash.com/photo-1605886618465-950c4441c9ee?auto=format&fit=crop&q=80&w=400', 
    sku: 'BAK-001', stock: 15 
  },
  { 
    id: 'br1', name: 'كروسون زعتر', price: 14.00, category: 'فطور', 
    image: 'https://images.unsplash.com/photo-1555507036-ab1f40388085?auto=format&fit=crop&q=80&w=400', 
    sku: 'BRK-001', stock: 8 
  },
  { 
    id: 'br2', name: 'كروسون جبنة', price: 16.00, category: 'فطور', 
    image: 'https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&q=80&w=400', 
    sku: 'BRK-002', stock: 6 
  },
];

export const INITIAL_SUPPLIERS: Supplier[] = [
  { 
    id: '1', 
    name: 'بيت التحميص (The Roasting House)', 
    balance: 14500, 
    phone: '0555023136',
    email: 'orders@roastinghouse.sa' 
  },
  { 
    id: '2', 
    name: 'شركة المراعي (Almarai)', 
    balance: 2150, 
    phone: '8001242222',
    email: 'b2b@almarai.com'
  },
  { 
    id: '3', 
    name: 'سلالات القهوة (Soil)', 
    balance: 3800, 
    phone: '0599112233',
    email: 'sales@soil.sa'
  },
  { 
    id: '4', 
    name: 'محمصة الرياض', 
    balance: 0, 
    phone: '0501239999',
    email: 'info@riyadhroasters.com'
  },
];

export const INITIAL_SUPPLIER_TRANSACTIONS: SupplierTransaction[] = [
  { id: 'TRX-001', supplierId: '1', date: new Date('2025-01-10'), type: 'INVOICE', amount: 8000, reference: 'INV-2025-001', description: 'شراء بن برازيلي وكولومبي (100 كجم)' },
  { id: 'TRX-002', supplierId: '1', date: new Date('2025-01-15'), type: 'PAYMENT', amount: 4000, reference: 'PAY-BANK-102', description: 'دفعة بنكية - بنك الراجحي' },
  { id: 'TRX-003', supplierId: '1', date: new Date('2025-01-20'), type: 'INVOICE', amount: 10500, reference: 'INV-2025-040', description: 'دفعة بن إثيوبي همبيلا' },
  { id: 'TRX-004', supplierId: '2', date: new Date('2025-01-22'), type: 'INVOICE', amount: 2150, reference: 'INV-ALM-992', description: 'توريد حليب طازج وكريمة' },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-1001',
    items: [],
    total: 82.00,
    subtotal: 71.30,
    tax: 10.70,
    date: new Date(Date.now() - 7200000), // 2 hours ago
    status: OrderStatus.COMPLETED,
    paymentMethod: PaymentMethod.CARD,
  },
  {
    id: 'ORD-1002',
    items: [],
    total: 38.00,
    subtotal: 33.04,
    tax: 4.96,
    date: new Date(Date.now() - 3600000), // 1 hour ago
    status: OrderStatus.COMPLETED,
    paymentMethod: PaymentMethod.CASH,
  },
  {
    id: 'ORD-1003',
    items: [],
    total: 125.00,
    subtotal: 108.70,
    tax: 16.30,
    date: new Date(),
    status: OrderStatus.COMPLETED,
    paymentMethod: PaymentMethod.APP,
    deliveryProvider: DeliveryProvider.HUNGERSTATION
  }
];

// Realistic Sales Curve (Morning Peak 8-10, Evening Peak 8-10)
export const CHART_DATA = [
  { time: '07:00', sales: 450 },
  { time: '08:00', sales: 1800 }, // Morning Rush (Work)
  { time: '09:00', sales: 2400 },
  { time: '10:00', sales: 1900 },
  { time: '12:00', sales: 800 },  // Lunch Dip
  { time: '14:00', sales: 600 },  // Afternoon Slump
  { time: '16:00', sales: 1200 }, // Pickup
  { time: '18:00', sales: 2800 }, // Evening Social
  { time: '20:00', sales: 3500 }, // Peak Social
  { time: '22:00', sales: 2100 },
  { time: '23:00', sales: 900 },
];

// --- Mock Data for Admin ---

export const INITIAL_EMPLOYEES: Employee[] = [
  { id: 'E001', name: 'أحمد العتيبي', role: 'Manager', phone: '0505555555', salary: 6500, shift: 'Morning' },
  { id: 'E002', name: 'سارة محمد', role: 'Barista', phone: '0544444444', salary: 4500, shift: 'Evening' },
  { id: 'E003', name: 'عمر فهد', role: 'Cashier', phone: '0533333333', salary: 3800, shift: 'Evening' },
];

export const INITIAL_CUSTOMERS: Customer[] = [
  { id: 'C001', name: 'عبدالله السديري', phone: '0511111111', loyaltyPoints: 850, totalSpent: 4320, lastVisit: new Date() },
  { id: 'C002', name: 'نورة العنزي', phone: '0522222222', loyaltyPoints: 120, totalSpent: 650, lastVisit: new Date(Date.now() - 86400000 * 2) },
  { id: 'C003', name: 'فهد القحطاني', phone: '0566666666', loyaltyPoints: 340, totalSpent: 1890, lastVisit: new Date(Date.now() - 86400000 * 5) },
];

export const INITIAL_EXPENSES: Expense[] = [
  { id: 'X001', category: 'إيجار', amount: 15000, date: new Date(Date.now() - 86400000 * 15), description: 'دفعة ربع سنوية' },
  { id: 'X002', category: 'كهرباء', amount: 2400, date: new Date(Date.now() - 86400000 * 5), description: 'فاتورة شهر ديسمبر' },
  { id: 'X003', category: 'صيانة', amount: 450, date: new Date(), description: 'صيانة آلة الإسبريسو' },
];