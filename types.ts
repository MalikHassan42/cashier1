
export enum DeviceType {
  MOBILE = 'MOBILE',
  TABLET = 'TABLET',
  DESKTOP = 'DESKTOP',
  UNSET = 'UNSET'
}

export enum PaymentMethod {
  CASH = 'CASH',
  CARD = 'CARD',
  APP = 'APP' // Delivery Apps
}

export enum DeliveryProvider {
  NONE = 'NONE',
  HUNGERSTATION = 'HUNGERSTATION',
  JAHEZ = 'JAHEZ',
  MRSOOL = 'MRSOOL',
  TOYOU = 'TOYOU'
}

export enum OrderStatus {
  COMPLETED = 'COMPLETED',
  CANCELLED = 'CANCELLED',
  REFUNDED = 'REFUNDED',
  PENDING = 'PENDING'
}

// --- New Inventory Types ---

export interface RawMaterial {
  id: string;
  name: string;
  currentStock: number; // e.g., 5000 (grams)
  unit: 'g' | 'ml' | 'pcs';
  minLevel: number; // Alert level
  maxLevel: number; // Full capacity
}

export interface RecipeItem {
  rawMaterialId: string;
  amount: number; // Amount needed per product
}

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  sku: string;
  stock: number; // Ready made items stock (like cake)
  recipe?: RecipeItem[]; // Ingredients for made-to-order items
}

export interface CartItem extends Product {
  quantity: number;
  notes?: string;
  selectedOptions?: string[]; // New: Stores "Ceramic, Extra Hot", "Takeaway", etc.
}

export interface Order {
  id: string;
  items: CartItem[];
  total: number;
  subtotal: number;
  tax: number;
  date: Date;
  status: OrderStatus;
  paymentMethod: PaymentMethod;
  deliveryProvider?: DeliveryProvider;
}

export interface SalesData {
  time: string;
  sales: number;
}

export interface Supplier {
  id: string;
  name: string;
  balance: number;
  phone: string;
  email: string;
}

export interface SupplierTransaction {
  id: string;
  supplierId: string;
  date: Date;
  type: 'INVOICE' | 'PAYMENT';
  amount: number;
  reference: string;
  description: string;
}

// --- Admin Types ---

export interface Employee {
  id: string;
  name: string;
  role: 'Manager' | 'Cashier' | 'Barista';
  phone: string;
  salary: number;
  shift: 'Morning' | 'Evening';
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  loyaltyPoints: number;
  totalSpent: number;
  lastVisit: Date;
}

export interface Expense {
  id: string;
  category: string;
  amount: number;
  date: Date;
  description: string;
}
