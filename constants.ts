import { Product, Supplier, Order, OrderStatus, PaymentMethod, DeliveryProvider } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  { id: '1', name: 'لاتيه', price: 18, category: 'مشروبات ساخنة', image: 'https://picsum.photos/200/200?random=1', sku: 'COF-001', stock: 150 },
  { id: '2', name: 'كابتشينو', price: 16, category: 'مشروبات ساخنة', image: 'https://picsum.photos/200/200?random=2', sku: 'COF-002', stock: 120 },
  { id: '3', name: 'آيس أمريكانو', price: 14, category: 'مشروبات باردة', image: 'https://picsum.photos/200/200?random=3', sku: 'COF-003', stock: 200 },
  { id: '4', name: 'آيس سبانيش', price: 22, category: 'مشروبات باردة', image: 'https://picsum.photos/200/200?random=4', sku: 'COF-004', stock: 80 },
  { id: '5', name: 'كيكة العسل', price: 25, category: 'حلا', image: 'https://picsum.photos/200/200?random=5', sku: 'DS-001', stock: 30 },
  { id: '6', name: 'كرواسون زبدة', price: 12, category: 'مخبوزات', image: 'https://picsum.photos/200/200?random=6', sku: 'BK-001', stock: 45 },
  { id: '7', name: 'موهيتو فراولة', price: 20, category: 'مشروبات باردة', image: 'https://picsum.photos/200/200?random=7', sku: 'DRK-001', stock: 60 },
  { id: '8', name: 'قهوة مقطرة V60', price: 24, category: 'مشروبات ساخنة', image: 'https://picsum.photos/200/200?random=8', sku: 'COF-005', stock: 100 },
];

export const CATEGORIES = ['الكل', 'مشروبات ساخنة', 'مشروبات باردة', 'حلا', 'مخبوزات'];

export const INITIAL_SUPPLIERS: Supplier[] = [
  { id: '1', name: 'محامص الرياض', balance: 5000, phone: '0501234567' },
  { id: '2', name: 'ألبان الصافي', balance: 1200, phone: '0509876543' },
  { id: '3', name: 'مورد الأكواب', balance: 0, phone: '0555555555' },
];

export const INITIAL_ORDERS: Order[] = [
  {
    id: 'ORD-9921',
    items: [],
    total: 145,
    subtotal: 126.08,
    tax: 18.92,
    date: new Date(Date.now() - 86400000), // Yesterday
    status: OrderStatus.COMPLETED,
    paymentMethod: PaymentMethod.CARD,
  },
  {
    id: 'ORD-9922',
    items: [],
    total: 55,
    subtotal: 47.82,
    tax: 7.18,
    date: new Date(),
    status: OrderStatus.COMPLETED,
    paymentMethod: PaymentMethod.APP,
    deliveryProvider: DeliveryProvider.HUNGERSTATION
  }
];

export const CHART_DATA = [
  { time: '08:00', sales: 400 },
  { time: '10:00', sales: 1200 },
  { time: '12:00', sales: 900 },
  { time: '14:00', sales: 1800 },
  { time: '16:00', sales: 1500 },
  { time: '18:00', sales: 2400 },
  { time: '20:00', sales: 3100 },
  { time: '22:00', sales: 2800 },
];