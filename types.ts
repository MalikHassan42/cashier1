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

export interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  sku: string;
  stock: number;
}

export interface CartItem extends Product {
  quantity: number;
  notes?: string;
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
}