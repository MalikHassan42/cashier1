import React, { useState, useMemo } from 'react';
import { Product, CartItem, PaymentMethod, DeliveryProvider, DeviceType } from '../types';
import { Search, Plus, Minus, Trash2, CreditCard, Banknote, PauseCircle, ShoppingBag, X, Check, Thermometer, Coffee, Utensils, ShoppingCart } from 'lucide-react';
import { CATEGORIES } from '../constants';
import { useSettings } from '../contexts/SettingsContext';

interface POSProps {
  products: Product[];
  onCompleteOrder: (items: CartItem[], total: number, payment: PaymentMethod, provider?: DeliveryProvider) => void;
  deviceType: DeviceType;
}

// Option Types
type OptionGroup = {
  id: string;
  title: string;
  choices: string[];
};

const POS: React.FC<POSProps> = ({ products, onCompleteOrder, deviceType }) => {
  const { t, language } = useSettings();
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  
  // Modals State
  const [isPaymentModalOpen, setPaymentModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  
  // Product Options Modal State
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [currentOptions, setCurrentOptions] = useState<{[key: string]: string}>({});

  // Responsive columns
  const gridCols = deviceType === DeviceType.MOBILE ? 'grid-cols-2' : 
                   deviceType === DeviceType.TABLET ? 'grid-cols-4' : 'grid-cols-5 xl:grid-cols-6';

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory = activeCategory === 'الكل' || activeCategory === 'All' || p.category === activeCategory;
      const matchesSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [products, activeCategory, searchQuery]);

  // --- Logic for Product Options ---
  const getProductOptions = (product: Product): OptionGroup[] => {
    // 1. Hot Drinks Logic (Excluding Tea if needed, or keeping it)
    if (product.category === 'مشروبات ساخنة' || (product.category === 'مشروبات مقطرة' && !product.name.includes('بارد') && !product.name.includes('آيس'))) {
      return [
        { id: 'cup', title: 'نوع الكوب', choices: ['كوب ورق', 'سيراميك'] },
        { id: 'temp', title: 'درجة الحرارة', choices: ['أندر ستاندرد', 'ستاندرد', 'اكسترا هوت'] }
      ];
    }
    // 2. Cold Drinks Logic
    if (product.category === 'مشروبات باردة' || product.category === 'مشروبات الصيف' || (product.category === 'مشروبات مقطرة' && (product.name.includes('بارد') || product.name.includes('آيس')))) {
      return [
        { id: 'cup', title: 'نوع الكوب', choices: ['كوب ورق', 'كوب بلاستيك'] }
      ];
    }
    // 3. Dessert / Bakery Logic
    if (product.category === 'حلا' || product.category === 'مخبوزات' || product.category === 'فطور') {
      return [
        { id: 'dining', title: 'طريقة التقديم', choices: ['محلي', 'سفري'] }
      ];
    }
    return [];
  };

  const handleProductClick = (product: Product) => {
    const options = getProductOptions(product);
    if (options.length > 0) {
      // Open Options Modal
      setSelectedProduct(product);
      setCurrentOptions({}); // Reset options
    } else {
      // Add directly if no options needed
      addToCart(product, []);
    }
  };

  const confirmProductOptions = () => {
    if (!selectedProduct) return;
    const optionValues = Object.values(currentOptions);
    addToCart(selectedProduct, optionValues);
    setSelectedProduct(null);
    setCurrentOptions({});
  };

  const addToCart = (product: Product, options: string[]) => {
    setCart(prev => {
      // Find item with SAME ID and SAME OPTIONS
      const existingIndex = prev.findIndex(item => 
        item.id === product.id && 
        JSON.stringify(item.selectedOptions?.sort()) === JSON.stringify(options.sort())
      );

      if (existingIndex > -1) {
        const newCart = [...prev];
        newCart[existingIndex].quantity += 1;
        return newCart;
      }
      return [...prev, { ...product, quantity: 1, selectedOptions: options }];
    });
  };

  const updateQuantity = (index: number, delta: number) => {
    setCart(prev => prev.map((item, i) => {
      if (i === index) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const removeFromCart = (index: number) => {
    setCart(prev => prev.filter((_, i) => i !== index));
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const tax = subtotal * 0.15;
  const total = subtotal + tax;
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = (method: PaymentMethod, provider: DeliveryProvider = DeliveryProvider.NONE) => {
    onCompleteOrder(cart, total, method, provider);
    setCart([]);
    setPaymentModalOpen(false);
    setIsCartOpen(false);
  };

  // Helper to check if all options are selected
  const isOptionsComplete = () => {
    if (!selectedProduct) return false;
    const requiredGroups = getProductOptions(selectedProduct);
    return requiredGroups.every(group => currentOptions[group.id]);
  };

  return (
    <div className="flex h-full bg-gray-100 dark:bg-gray-900 transition-colors relative overflow-hidden">
      
      {/* --- Products Area (Full Width) --- */}
      <div className="flex-1 flex flex-col h-full overflow-hidden w-full">
        {/* Filters & Search */}
        <div className="bg-white dark:bg-gray-800 px-4 py-3 shadow-sm z-10 transition-colors border-b border-gray-200 dark:border-gray-700">
          <div className="relative mb-3 max-w-2xl mx-auto">
            <input
              type="text"
              placeholder={t('searchPlaceholder')}
              className="w-full bg-gray-100 dark:bg-gray-700 dark:text-white rounded-xl pr-10 pl-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-brand-500 border-none transition-all shadow-inner"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <Search className="absolute right-3 top-3 text-gray-400 w-5 h-5" />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide justify-start md:justify-center">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2 rounded-xl whitespace-nowrap text-sm font-bold transition-all border ${
                  activeCategory === cat 
                    ? 'bg-brand-600 text-white border-brand-600 shadow-md shadow-brand-200 dark:shadow-none scale-105' 
                    : 'bg-white dark:bg-gray-700 text-gray-600 dark:text-gray-300 border-gray-200 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-600'
                }`}
              >
                {cat === 'الكل' ? t('allCategories') : cat}
              </button>
            ))}
          </div>
        </div>

        {/* Products Grid */}
        <div className="flex-1 overflow-y-auto p-4 bg-gray-50 dark:bg-gray-900 transition-colors">
          <div className={`grid ${gridCols} gap-4 pb-24 md:pb-8`}>
            {filteredProducts.map(product => (
              <button
                key={product.id}
                onClick={() => handleProductClick(product)}
                className="group relative bg-white dark:bg-gray-800 rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 flex flex-col overflow-hidden border border-gray-100 dark:border-gray-700 active:scale-95 h-full"
              >
                {/* Image Area - Full Bleed */}
                <div className="w-full aspect-square relative overflow-hidden bg-gray-100 dark:bg-gray-700">
                   <img 
                     src={product.image} 
                     alt={product.name} 
                     className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                     loading="lazy"
                   />
                   <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                   <span className="absolute top-2 left-2 bg-white/90 dark:bg-gray-800/90 backdrop-blur-md text-gray-900 dark:text-white text-xs font-bold px-2 py-1 rounded-lg shadow-sm">
                     {product.price}
                   </span>
                   <div className="absolute bottom-2 right-2 bg-brand-600 text-white p-2 rounded-full shadow-lg transform translate-y-10 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300">
                      <Plus className="w-5 h-5" />
                   </div>
                </div>
                <div className="p-3 w-full text-center flex flex-col items-center justify-start flex-1 bg-white dark:bg-gray-800 relative z-10">
                   <h3 className="font-bold text-gray-800 dark:text-gray-200 text-sm leading-tight group-hover:text-brand-600 transition-colors line-clamp-2">
                     {product.name}
                   </h3>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* --- Floating Cart Trigger --- */}
      {!isCartOpen && (
        <button
          onClick={() => setIsCartOpen(true)}
          className="fixed bottom-6 left-6 z-30 bg-brand-600 text-white rounded-full p-4 shadow-2xl hover:bg-brand-700 hover:scale-110 transition-all flex items-center gap-3 animate-bounce-subtle group"
        >
          <div className="relative">
            <ShoppingCart className="w-7 h-7" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-[10px] font-bold w-5 h-5 flex items-center justify-center rounded-full border-2 border-brand-600">
                {totalItems}
              </span>
            )}
          </div>
          {totalItems > 0 && (
             <div className="flex flex-col items-start pr-2 border-r border-brand-500 mr-2">
               <span className="text-xs font-medium opacity-90">الإجمالي</span>
               <span className="font-bold text-sm">{total.toFixed(2)}</span>
             </div>
          )}
        </button>
      )}

      {/* --- Cart Drawer --- */}
      {isCartOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
          onClick={() => setIsCartOpen(false)}
        />
      )}
      
      <div className={`fixed top-0 bottom-0 ${language === 'ar' ? 'left-0' : 'right-0'} z-50 w-full sm:w-[450px] bg-white dark:bg-gray-900 shadow-2xl transform transition-transform duration-300 ease-in-out flex flex-col ${
        isCartOpen ? 'translate-x-0' : (language === 'ar' ? '-translate-x-full' : 'translate-x-full')
      }`}>
        <div className="p-4 border-b border-gray-100 dark:border-gray-700 flex justify-between items-center bg-gray-50 dark:bg-gray-800">
          <div className="flex items-center gap-2">
            <div className="bg-brand-100 dark:bg-brand-900/30 p-2 rounded-lg text-brand-600 dark:text-brand-400">
               <ShoppingBag className="w-6 h-6" />
            </div>
            <div>
               <h2 className="font-bold text-lg text-gray-800 dark:text-white">{t('currentCart')}</h2>
               <p className="text-xs text-gray-500 dark:text-gray-400">{totalItems} عناصر</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button className="text-gray-400 hover:text-red-500 p-2 hover:bg-red-50 rounded-lg transition-colors" onClick={() => setCart([])} title="Empty">
              <Trash2 className="w-5 h-5" />
            </button>
            <button className="text-gray-400 hover:text-gray-600 p-2 hover:bg-gray-200 rounded-lg transition-colors" onClick={() => setIsCartOpen(false)}>
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-white dark:bg-gray-900">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-gray-400">
              <div className="w-20 h-20 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center mb-4">
                  <ShoppingCart className="w-10 h-10 opacity-30" />
              </div>
              <p className="font-medium text-lg">{t('emptyCart')}</p>
            </div>
          ) : (
            cart.map((item, index) => (
              <div key={`${item.id}-${index}`} className="flex items-start justify-between bg-white dark:bg-gray-800 p-3 rounded-2xl border border-gray-100 dark:border-gray-700 shadow-sm animate-in slide-in-from-bottom-2 duration-300">
                <div className="flex items-start gap-3 flex-1">
                   <img src={item.image} alt={item.name} className="w-12 h-12 rounded-xl object-cover bg-gray-100" />
                   <div className="flex flex-col">
                      <span className="font-bold text-gray-800 dark:text-gray-100 text-sm">{item.name}</span>
                      {item.selectedOptions && item.selectedOptions.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-1">
                           {item.selectedOptions.map((opt, idx) => (
                             <span key={idx} className="text-[10px] bg-gray-100 dark:bg-gray-700 text-gray-500 dark:text-gray-300 px-1.5 py-0.5 rounded">
                               {opt}
                             </span>
                           ))}
                        </div>
                      )}
                      <span className="text-xs text-brand-600 dark:text-brand-400 font-bold mt-1">{(item.price * item.quantity).toFixed(2)}</span>
                   </div>
                </div>
                
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-700 rounded-lg p-1">
                        <button onClick={() => updateQuantity(index, -1)} className="w-7 h-7 flex items-center justify-center bg-white dark:bg-gray-600 rounded-md text-gray-600 dark:text-gray-200 shadow-sm hover:text-red-500 hover:scale-105 transition-all"><Minus className="w-3 h-3" /></button>
                        <span className="w-6 text-center text-sm font-bold dark:text-white">{item.quantity}</span>
                        <button onClick={() => updateQuantity(index, 1)} className="w-7 h-7 flex items-center justify-center bg-white dark:bg-gray-600 rounded-md text-gray-600 dark:text-gray-200 shadow-sm hover:text-green-500 hover:scale-105 transition-all"><Plus className="w-3 h-3" /></button>
                    </div>
                    <button onClick={() => removeFromCart(index)} className="text-gray-300 hover:text-red-500 transition-colors p-1">
                      <Trash2 className="w-4 h-4" />
                    </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="p-4 bg-gray-50 dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 shadow-[0_-5px_30px_rgba(0,0,0,0.1)] z-10">
          <div className="space-y-2 mb-4 text-sm">
            <div className="flex justify-between text-gray-500 dark:text-gray-400">
              <span>{t('subtotal')}</span>
              <span className="font-mono">{subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-gray-500 dark:text-gray-400">
              <span>{t('tax')}</span>
              <span className="font-mono">{tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between font-bold text-2xl text-gray-800 dark:text-white pt-3 border-t border-dashed border-gray-300 dark:border-gray-600 mt-2">
              <span>{t('total')}</span>
              <span className="font-mono text-brand-600 dark:text-brand-400">{total.toFixed(2)}</span>
            </div>
          </div>
          <button 
            disabled={cart.length === 0}
            onClick={() => setPaymentModalOpen(true)}
            className="w-full bg-brand-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-brand-200 dark:shadow-none transition-all active:scale-[0.98] flex justify-between px-6"
          >
            <span>{t('pay')}</span>
            <span>{total.toFixed(2)}</span>
          </button>
        </div>
      </div>

      {/* --- Product Customization Modal --- */}
      {selectedProduct && (
        <div className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom-10 duration-300 border border-gray-100 dark:border-gray-700">
            <div className="flex justify-between items-start mb-6">
               <div className="flex gap-4">
                  <img src={selectedProduct.image} className="w-20 h-20 rounded-2xl object-cover shadow-sm" alt={selectedProduct.name} />
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">{selectedProduct.name}</h3>
                    <p className="text-gray-500 dark:text-gray-400">{selectedProduct.category}</p>
                    <p className="text-brand-600 font-bold mt-1">{selectedProduct.price} ريال</p>
                  </div>
               </div>
               <button onClick={() => setSelectedProduct(null)} className="p-2 bg-gray-100 dark:bg-gray-700 rounded-full hover:bg-gray-200 dark:hover:bg-gray-600 text-gray-500 dark:text-gray-300">
                 <X className="w-5 h-5" />
               </button>
            </div>

            <div className="space-y-6">
              {getProductOptions(selectedProduct).map((group) => (
                <div key={group.id}>
                  <h4 className="font-bold text-gray-800 dark:text-white mb-3 flex items-center gap-2 text-sm">
                    {group.id === 'temp' && <Thermometer className="w-4 h-4 text-orange-500" />}
                    {group.id === 'cup' && <Coffee className="w-4 h-4 text-brown-500" />}
                    {group.id === 'dining' && <Utensils className="w-4 h-4 text-blue-500" />}
                    {group.title} <span className="text-red-500 text-xs">*</span>
                  </h4>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {group.choices.map(choice => (
                      <button
                        key={choice}
                        onClick={() => setCurrentOptions(prev => ({ ...prev, [group.id]: choice }))}
                        className={`py-3 px-2 rounded-xl text-sm font-bold border-2 transition-all ${
                          currentOptions[group.id] === choice
                            ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20 text-brand-700 dark:text-brand-300 shadow-sm'
                            : 'border-gray-100 dark:border-gray-700 text-gray-600 dark:text-gray-400 hover:border-brand-200 dark:hover:border-gray-600'
                        }`}
                      >
                        {choice}
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <button 
                onClick={confirmProductOptions}
                disabled={!isOptionsComplete()}
                className="w-full bg-brand-600 text-white py-4 rounded-xl font-bold text-lg hover:bg-brand-700 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-brand-200 dark:shadow-none transition-all active:scale-[0.98]"
              >
                إضافة للسلة - {(selectedProduct.price).toFixed(2)}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Payment Modal */}
      {isPaymentModalOpen && (
        <div className="fixed inset-0 bg-black/60 z-[60] flex items-end sm:items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-gray-800 w-full max-w-md rounded-3xl p-6 shadow-2xl animate-in slide-in-from-bottom-10 duration-300 border border-gray-100 dark:border-gray-700">
            <h3 className="text-xl font-bold mb-6 text-center text-gray-800 dark:text-white">{t('choosePayment')}</h3>
            
            <div className="grid grid-cols-2 gap-4 mb-6">
              <button onClick={() => handleCheckout(PaymentMethod.CASH)} className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 border-gray-100 dark:border-gray-700 hover:border-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all group">
                <div className="w-14 h-14 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Banknote className="w-7 h-7 text-green-600 dark:text-green-400" />
                </div>
                <span className="font-bold text-gray-700 dark:text-gray-300">{t('cash')}</span>
              </button>
              <button onClick={() => handleCheckout(PaymentMethod.CARD)} className="flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 border-gray-100 dark:border-gray-700 hover:border-brand-500 hover:bg-brand-50 dark:hover:bg-brand-900/20 transition-all group">
                <div className="w-14 h-14 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                    <CreditCard className="w-7 h-7 text-blue-600 dark:text-blue-400" />
                </div>
                <span className="font-bold text-gray-700 dark:text-gray-300">{t('card')}</span>
              </button>
            </div>

            <div className="border-t border-gray-100 dark:border-gray-700 pt-5">
              <p className="text-sm text-gray-500 dark:text-gray-400 mb-3 font-medium text-center">تطبيقات التوصيل</p>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { name: 'Hungerstation', id: DeliveryProvider.HUNGERSTATION, color: 'bg-[#FFCC00] text-black hover:bg-[#E6B800]' },
                  { name: 'Jahez', id: DeliveryProvider.JAHEZ, color: 'bg-[#DC2626] text-white hover:bg-[#B91C1C]' },
                  { name: 'Mrsool', id: DeliveryProvider.MRSOOL, color: 'bg-[#10B981] text-white hover:bg-[#059669]' },
                ].map(app => (
                  <button
                    key={app.id}
                    onClick={() => handleCheckout(PaymentMethod.APP, app.id)}
                    className={`${app.color} p-3 rounded-xl text-xs font-bold shadow-sm transition-all transform hover:-translate-y-1 truncate`}
                  >
                    {app.name}
                  </button>
                ))}
              </div>
            </div>

            <button onClick={() => setPaymentModalOpen(false)} className="w-full mt-6 py-4 text-gray-500 dark:text-gray-400 hover:text-gray-800 dark:hover:text-white font-bold text-sm bg-gray-50 dark:bg-gray-700/50 rounded-xl hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              {t('cancel')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default POS;