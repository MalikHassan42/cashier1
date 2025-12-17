import React, { useState, useMemo } from 'react';
import { Product, CartItem, PaymentMethod, DeliveryProvider, DeviceType } from '../types';
import { Search, Plus, Minus, Trash2, CreditCard, Banknote, Truck, PauseCircle } from 'lucide-react';
import { CATEGORIES } from '../constants';

interface POSProps {
  products: Product[];
  onCompleteOrder: (items: CartItem[], total: number, payment: PaymentMethod, provider?: DeliveryProvider) => void;
  deviceType: DeviceType;
}

const POS: React.FC<POSProps> = ({ products, onCompleteOrder, deviceType }) => {
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
  
  // Responsive columns based on device
  const gridCols = deviceType === DeviceType.MOBILE ? 'grid-cols-2' : 
                   deviceType === DeviceType.TABLET ? 'grid-cols-3' : 'grid-cols-4';

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = activeCategory === 'الكل' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchQuery]);

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.15;
  const total = subtotal + tax;

  const handleCheckout = (method: PaymentMethod, provider: DeliveryProvider = DeliveryProvider.NONE) => {
    onCompleteOrder(cart, total, method, provider);
    setCart([]);
    setPaymentModalOpen(false);
  };

  return (
    <div className={`flex h-full bg-gray-100 ${deviceType === DeviceType.MOBILE ? 'flex-col' : 'flex-row'}`}>
      
      {/* Products Area */}
      <div className={`flex-1 flex flex-col h-full overflow-hidden ${deviceType === DeviceType.MOBILE ? 'w-full' : ''}`}>
        {/* Filters & Search */}
        <div className="bg-white p-4 shadow-sm z-10">
          <div className="relative mb-3">
            <input
              type="text"
              placeholder="بحث عن منتج..."
              className="w-full bg-gray-100 rounded-lg pr-10 pl-4 py-2 focus:outline-none focus:ring-2 focus:ring-brand-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute right-3 top-2.5 text-gray-400 w-5 h-5" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${
                  activeCategory === cat 
                    ? 'bg-brand-600 text-white shadow-md' 
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex-1 overflow-y-auto p-4">
          <div className={`grid ${gridCols} gap-4`}>
            {filteredProducts.map(product => (
              <button
                key={product.id}
                onClick={() => addToCart(product)}
                className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-3 flex flex-col items-center text-center group active:scale-95"
              >
                <div className="relative w-full aspect-square mb-2 rounded-lg overflow-hidden bg-gray-100">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" />
                  <span className="absolute bottom-1 right-1 bg-black/50 text-white text-xs px-2 py-0.5 rounded-md backdrop-blur-sm">
                    {product.price} ريال
                  </span>
                </div>
                <h3 className="font-semibold text-gray-800 text-sm line-clamp-1">{product.name}</h3>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Cart Area */}
      <div className={`bg-white shadow-xl flex flex-col z-20 ${
        deviceType === DeviceType.MOBILE 
          ? 'h-[40vh] rounded-t-2xl border-t border-gray-200' 
          : 'w-96 border-r border-gray-200 h-full'
      }`}>
        <div className="p-4 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h2 className="font-bold text-lg text-gray-800">السلة الحالية</h2>
          <div className="flex gap-2">
            <button className="text-gray-400 hover:text-red-500" onClick={() => setCart([])} title="إفراغ">
              <Trash2 className="w-5 h-5" />
            </button>
            <button className="text-gray-400 hover:text-amber-500" title="تعليق">
              <PauseCircle className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <Search className="w-12 h-12 mb-2 opacity-20" />
              <p>أضف منتجات للسلة</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="flex items-center justify-between bg-gray-50 p-2 rounded-lg border border-gray-100">
                <div className="flex flex-col flex-1">
                  <span className="font-medium text-gray-800">{item.name}</span>
                  <span className="text-xs text-brand-600 font-bold">{(item.price * item.quantity).toFixed(2)} ريال</span>
                </div>
                <div className="flex items-center gap-2 bg-white rounded-lg shadow-sm border border-gray-200 px-1 py-1">
                  <button onClick={() => updateQuantity(item.id, -1)} className="p-1 hover:bg-gray-100 rounded text-gray-600"><Minus className="w-4 h-4" /></button>
                  <span className="w-6 text-center text-sm font-semibold">{item.quantity}</span>
                  <button onClick={() => updateQuantity(item.id, 1)} className="p-1 hover:bg-gray-100 rounded text-gray-600"><Plus className="w-4 h-4" /></button>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="mr-2 text-red-400 hover:text-red-600">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>

        <div className="p-4 bg-gray-50 border-t border-gray-200">
          <div className="space-y-1 mb-4 text-sm">
            <div className="flex justify-between text-gray-500">
              <span>المجموع الفرعي</span>
              <span>{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-500">
              <span>الضريبة (15%)</span>
              <span>{tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-xl text-gray-800 pt-2 border-t border-gray-200">
              <span>الإجمالي</span>
              <span>{total.toFixed(2)} ريال</span>
            </div>
          </div>
          <button 
            disabled={cart.length === 0}
            onClick={() => setPaymentModalOpen(true)}
            className="w-full bg-brand-600 text-white py-3 rounded-xl font-bold text-lg hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg transition-colors"
          >
            دفع {total.toFixed(2)}
          </button>
        </div>
      </div>

      {/* Payment Modal */}
      {isPaymentModalOpen && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-end sm:items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white w-full max-w-md rounded-2xl p-6 shadow-2xl animate-in slide-in-from-bottom-10 fade-in duration-300">
            <h3 className="text-xl font-bold mb-6 text-center text-gray-800">اختر طريقة الدفع</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <button onClick={() => handleCheckout(PaymentMethod.CASH)} className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 border-gray-100 hover:border-brand-500 hover:bg-brand-50 transition-all">
                <Banknote className="w-8 h-8 text-green-600" />
                <span className="font-bold text-gray-700">نقد (Cash)</span>
              </button>
              <button onClick={() => handleCheckout(PaymentMethod.CARD)} className="flex flex-col items-center justify-center gap-2 p-4 rounded-xl border-2 border-gray-100 hover:border-brand-500 hover:bg-brand-50 transition-all">
                <CreditCard className="w-8 h-8 text-blue-600" />
                <span className="font-bold text-gray-700">شبكة (Card)</span>
              </button>
            </div>

            <div className="border-t border-gray-100 pt-4">
              <p className="text-sm text-gray-500 mb-3 font-medium">تطبيقات التوصيل</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { name: 'هنقرستيشن', id: DeliveryProvider.HUNGERSTATION, color: 'bg-yellow-400' },
                  { name: 'جاهز', id: DeliveryProvider.JAHEZ, color: 'bg-red-500 text-white' },
                  { name: 'مرسول', id: DeliveryProvider.MRSOOL, color: 'bg-green-600 text-white' },
                ].map(app => (
                  <button
                    key={app.id}
                    onClick={() => handleCheckout(PaymentMethod.APP, app.id)}
                    className={`${app.color} p-2 rounded-lg text-xs font-bold shadow-sm hover:opacity-90 transition-opacity truncate`}
                  >
                    {app.name}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={() => setPaymentModalOpen(false)} className="w-full mt-6 py-3 text-gray-500 hover:text-gray-800 font-medium">
              إلغاء
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default POS;