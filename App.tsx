import React, { useState } from 'react';
import { DeviceType, Product, Order, CartItem, PaymentMethod, DeliveryProvider, OrderStatus, Employee, Customer, Expense, Supplier, RawMaterial } from './types';
import { INITIAL_PRODUCTS, INITIAL_ORDERS, CHART_DATA, INITIAL_EMPLOYEES, INITIAL_CUSTOMERS, INITIAL_EXPENSES, INITIAL_SUPPLIERS, INITIAL_RAW_MATERIALS } from './constants';
import Layout from './components/Layout';
import POS from './components/POS';
import Dashboard from './components/Dashboard';
import Inventory from './components/Inventory';
import Orders from './components/Orders';
import Reports from './components/Reports';
import Settings from './components/Settings';
import Admin from './components/Admin';
import { SettingsProvider } from './contexts/SettingsContext';
import { Smartphone, Tablet, Monitor } from 'lucide-react';

const AppContent: React.FC = () => {
  const [deviceType, setDeviceType] = useState<DeviceType>(DeviceType.UNSET);
  const [activeTab, setActiveTab] = useState('pos');
  
  // App Data State (Mock Database)
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [orders, setOrders] = useState<Order[]>(INITIAL_ORDERS);
  
  // New Admin & Inventory States
  const [employees, setEmployees] = useState<Employee[]>(INITIAL_EMPLOYEES);
  const [customers, setCustomers] = useState<Customer[]>(INITIAL_CUSTOMERS);
  const [expenses, setExpenses] = useState<Expense[]>(INITIAL_EXPENSES);
  const [suppliers, setSuppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS);
  const [rawMaterials, setRawMaterials] = useState<RawMaterial[]>(INITIAL_RAW_MATERIALS);

  // Computed stats for dashboard
  const totalSales = orders.filter(o => o.status === OrderStatus.COMPLETED).reduce((sum, o) => sum + o.total, 0);
  const orderCount = orders.filter(o => o.status === OrderStatus.COMPLETED).length;

  const handleCreateOrder = (items: CartItem[], total: number, payment: PaymentMethod, provider?: DeliveryProvider) => {
    const newOrder: Order = {
      id: `ORD-${Math.floor(Math.random() * 9000) + 1000}`,
      items: items,
      total: total,
      subtotal: total / 1.15,
      tax: total - (total / 1.15),
      date: new Date(),
      status: OrderStatus.COMPLETED,
      paymentMethod: payment,
      deliveryProvider: provider
    };
    
    setOrders(prev => [newOrder, ...prev]);
    
    // 1. Update Ready-Made Product Stock
    setProducts(prev => prev.map(p => {
      const soldItem = items.find(i => i.id === p.id);
      if (soldItem) {
        return { ...p, stock: Math.max(0, p.stock - soldItem.quantity) };
      }
      return p;
    }));

    // 2. Deduct Raw Materials based on Recipe
    setRawMaterials(prevMaterials => {
        const newMaterials = [...prevMaterials];
        
        items.forEach(item => {
            if (item.recipe) {
                // Loop through ingredients in the product recipe
                item.recipe.forEach(ingredient => {
                    const materialIndex = newMaterials.findIndex(m => m.id === ingredient.rawMaterialId);
                    if (materialIndex > -1) {
                        // Deduct amount * qty sold
                        const deduction = ingredient.amount * item.quantity;
                        newMaterials[materialIndex] = {
                            ...newMaterials[materialIndex],
                            currentStock: Math.max(0, newMaterials[materialIndex].currentStock - deduction)
                        };
                    }
                });
            }
        });
        return newMaterials;
    });
  };

  const handleRefundOrder = (orderId: string) => {
    setOrders(prev => prev.map(o => {
        if (o.id === orderId) {
            return { ...o, status: OrderStatus.REFUNDED };
        }
        return o;
    }));
    // Note: We intentionally do NOT add back raw materials (coffee/milk) because they are wasted.
    // However, if we tracked ready-made items like Cakes, we might want to add them back if they are resellable.
    // For this implementation, we assume food safety rules prevent restocking returned F&B items.
  };

  // 1. Device Selection Screen
  if (deviceType === DeviceType.UNSET) {
    return (
      <div className="h-screen w-screen bg-gradient-to-br from-brand-900 to-gray-900 flex flex-col items-center justify-center p-4">
        <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-5 duration-700">
          <h1 className="text-4xl md:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-teal-200 to-emerald-400 mb-4">
            نظام ذكاء
          </h1>
          <p className="text-gray-400 text-lg">الجيل الجديد من نقاط البيع المدعومة بالذكاء الاصطناعي</p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-4xl">
          <button 
            onClick={() => setDeviceType(DeviceType.MOBILE)}
            className="group bg-white/10 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/20 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20 text-center flex flex-col items-center gap-4"
          >
            <div className="w-16 h-16 bg-teal-500/20 rounded-2xl flex items-center justify-center group-hover:bg-teal-500 transition-colors">
              <Smartphone className="w-8 h-8 text-teal-100" />
            </div>
            <div>
              <h3 className="text-white text-xl font-bold">جوال</h3>
              <p className="text-gray-400 text-sm mt-2">وضع الكاشير المتنقل</p>
            </div>
          </button>

          <button 
            onClick={() => setDeviceType(DeviceType.TABLET)}
            className="group bg-white/10 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/20 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20 text-center flex flex-col items-center gap-4"
          >
            <div className="w-16 h-16 bg-blue-500/20 rounded-2xl flex items-center justify-center group-hover:bg-blue-500 transition-colors">
              <Tablet className="w-8 h-8 text-blue-100" />
            </div>
            <div>
              <h3 className="text-white text-xl font-bold">تابلت</h3>
              <p className="text-gray-400 text-sm mt-2">واجهة لمس محسنة</p>
            </div>
          </button>

          <button 
            onClick={() => setDeviceType(DeviceType.DESKTOP)}
            className="group bg-white/10 backdrop-blur-md border border-white/10 p-8 rounded-3xl hover:bg-white/20 transition-all hover:scale-105 hover:shadow-2xl hover:shadow-teal-500/20 text-center flex flex-col items-center gap-4"
          >
            <div className="w-16 h-16 bg-purple-500/20 rounded-2xl flex items-center justify-center group-hover:bg-purple-500 transition-colors">
              <Monitor className="w-8 h-8 text-purple-100" />
            </div>
            <div>
              <h3 className="text-white text-xl font-bold">كمبيوتر</h3>
              <p className="text-gray-400 text-sm mt-2">إدارة كاملة</p>
            </div>
          </button>
        </div>
      </div>
    );
  }

  // 2. Main App Logic
  return (
    <Layout deviceType={deviceType} activeTab={activeTab} onTabChange={setActiveTab}>
      <div className="h-full w-full animate-in fade-in duration-300">
        {activeTab === 'pos' && (
          <POS 
            products={products} 
            deviceType={deviceType} 
            onCompleteOrder={handleCreateOrder} 
          />
        )}
        
        {activeTab === 'dashboard' && (
          <Dashboard 
            salesData={CHART_DATA} 
            totalSales={totalSales} 
            orderCount={orderCount}
            rawMaterials={rawMaterials}
          />
        )}

        {activeTab === 'admin' && (
          <Admin 
            employees={employees} setEmployees={setEmployees}
            customers={customers} setCustomers={setCustomers}
            expenses={expenses} setExpenses={setExpenses}
            suppliers={suppliers} totalRevenue={totalSales}
          />
        )}
        
        {activeTab === 'reports' && (
          <Reports />
        )}
        
        {activeTab === 'inventory' && (
          <Inventory 
            products={products} 
            setProducts={setProducts} 
            rawMaterials={rawMaterials}
            setRawMaterials={setRawMaterials}
          />
        )}
        
        {activeTab === 'orders' && (
          <Orders orders={orders} onRefundOrder={handleRefundOrder} />
        )}

        {activeTab === 'settings' && (
          <Settings />
        )}
      </div>
    </Layout>
  );
};

const App: React.FC = () => {
  return (
    <SettingsProvider>
      <AppContent />
    </SettingsProvider>
  );
};

export default App;