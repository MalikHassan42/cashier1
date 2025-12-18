import React, { useState } from 'react';
import { Product, RawMaterial } from '../types';
import { Plus, Image as ImageIcon, MessageSquare, Send, Sparkles, X, Beaker, Package } from 'lucide-react';
import { generateProductImage, getInventoryAdvice } from '../services/geminiService';

interface InventoryProps {
  products: Product[];
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  rawMaterials?: RawMaterial[];
  setRawMaterials?: React.Dispatch<React.SetStateAction<RawMaterial[]>>;
}

type Tab = 'products' | 'raw';

const Inventory: React.FC<InventoryProps> = ({ products, setProducts, rawMaterials = [], setRawMaterials }) => {
  const [activeTab, setActiveTab] = useState<Tab>('products');
  const [showAddModal, setShowAddModal] = useState(false);
  const [showChat, setShowChat] = useState(false);
  
  // New Product State
  const [newProduct, setNewProduct] = useState<Partial<Product>>({
    name: '', category: 'مشروبات ساخنة', price: 0, stock: 0, sku: '', image: ''
  });
  const [imagePrompt, setImagePrompt] = useState('');
  const [isGeneratingImage, setIsGeneratingImage] = useState(false);

  // Chat State
  const [chatQuery, setChatQuery] = useState('');
  const [chatHistory, setChatHistory] = useState<{role: 'user'|'ai', text: string}[]>([]);
  const [isChatting, setIsChatting] = useState(false);

  const handleGenerateImage = async () => {
    if (!imagePrompt) return;
    setIsGeneratingImage(true);
    const base64Image = await generateProductImage(imagePrompt + ", professional food photography, 4k, studio lighting, isolated on simple background");
    if (base64Image) {
      setNewProduct(prev => ({ ...prev, image: base64Image }));
    }
    setIsGeneratingImage(false);
  };

  const handleAddProduct = () => {
    if (!newProduct.name || !newProduct.price) return;
    const product: Product = {
      id: Math.random().toString(36).substr(2, 9),
      name: newProduct.name!,
      price: Number(newProduct.price),
      category: newProduct.category!,
      sku: newProduct.sku || `SKU-${Math.floor(Math.random() * 1000)}`,
      stock: Number(newProduct.stock),
      image: newProduct.image || 'https://picsum.photos/200'
    };
    setProducts(prev => [...prev, product]);
    setShowAddModal(false);
    setNewProduct({ name: '', category: 'مشروبات ساخنة', price: 0, stock: 0, sku: '', image: '' });
    setImagePrompt('');
  };

  const handleChatSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatQuery.trim()) return;

    const userMsg = chatQuery;
    setChatHistory(prev => [...prev, { role: 'user', text: userMsg }]);
    setChatQuery('');
    setIsChatting(true);

    const answer = await getInventoryAdvice(userMsg, products);
    setChatHistory(prev => [...prev, { role: 'ai', text: answer }]);
    setIsChatting(false);
  };

  const updateRawStock = (id: string, delta: number) => {
    if(setRawMaterials) {
        setRawMaterials(prev => prev.map(r => r.id === id ? {...r, currentStock: r.currentStock + delta} : r));
    }
  }

  return (
    <div className="flex h-full bg-gray-50 dark:bg-gray-900 relative">
      {/* Main List */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">إدارة المخزون</h2>
          <div className="flex gap-3">
             <button 
              onClick={() => setShowChat(!showChat)}
              className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <MessageSquare className="w-5 h-5" />
              مساعد المخزون
            </button>
            <button 
              onClick={() => setShowAddModal(true)}
              className="bg-brand-600 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-brand-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
              منتج جديد
            </button>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-2 mb-6 border-b border-gray-200 dark:border-gray-700 pb-1">
            <button 
                onClick={() => setActiveTab('products')}
                className={`px-4 py-2 rounded-t-lg font-medium flex items-center gap-2 transition-colors ${activeTab === 'products' ? 'bg-white dark:bg-gray-800 border-b-2 border-brand-500 text-brand-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
                <Package className="w-4 h-4" /> المنتجات الجاهزة
            </button>
            <button 
                onClick={() => setActiveTab('raw')}
                className={`px-4 py-2 rounded-t-lg font-medium flex items-center gap-2 transition-colors ${activeTab === 'raw' ? 'bg-white dark:bg-gray-800 border-b-2 border-brand-500 text-brand-600' : 'text-gray-500 hover:text-gray-700'}`}
            >
                <Beaker className="w-4 h-4" /> المواد الخام (Recipes)
            </button>
        </div>

        {activeTab === 'products' && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
            <table className="w-full text-right">
                <thead className="bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-300 text-sm font-medium border-b border-gray-200 dark:border-gray-600">
                <tr>
                    <th className="p-4">المنتج</th>
                    <th className="p-4">SKU</th>
                    <th className="p-4">التصنيف</th>
                    <th className="p-4">السعر</th>
                    <th className="p-4">الكمية</th>
                    <th className="p-4">الحالة</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {products.map(product => (
                    <tr key={product.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                    <td className="p-4 flex items-center gap-3">
                        <img src={product.image} className="w-10 h-10 rounded-lg object-cover bg-gray-100 dark:bg-gray-600" alt="" />
                        <span className="font-medium text-gray-800 dark:text-gray-200">{product.name}</span>
                    </td>
                    <td className="p-4 text-gray-500 dark:text-gray-400 font-mono text-xs">{product.sku}</td>
                    <td className="p-4 text-gray-600 dark:text-gray-400">{product.category}</td>
                    <td className="p-4 font-bold text-gray-800 dark:text-gray-200">{product.price} ريال</td>
                    <td className="p-4 text-gray-700 dark:text-gray-300">{product.stock}</td>
                    <td className="p-4">
                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                        product.stock > 20 ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' : 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                        }`}>
                        {product.stock > 20 ? 'متوفر' : 'منخفض'}
                        </span>
                    </td>
                    </tr>
                ))}
                </tbody>
            </table>
            </div>
        )}

        {activeTab === 'raw' && (
             <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
             <table className="w-full text-right">
                 <thead className="bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-300 text-sm font-medium border-b border-gray-200 dark:border-gray-600">
                 <tr>
                     <th className="p-4">المادة الخام</th>
                     <th className="p-4">المخزون الحالي</th>
                     <th className="p-4">السعة القصوى</th>
                     <th className="p-4">نسبة الامتلاء</th>
                     <th className="p-4">تحديث سريع</th>
                 </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                 {rawMaterials.map(raw => {
                     const percent = Math.min(100, (raw.currentStock / raw.maxLevel) * 100);
                     return (
                     <tr key={raw.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                     <td className="p-4 font-bold text-gray-800 dark:text-gray-200">{raw.name}</td>
                     <td className="p-4 font-mono text-brand-600 dark:text-brand-400 font-bold">
                         {raw.currentStock} <span className="text-xs text-gray-500">{raw.unit}</span>
                     </td>
                     <td className="p-4 text-gray-600 dark:text-gray-400">{raw.maxLevel} {raw.unit}</td>
                     <td className="p-4">
                         <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-2.5">
                            <div className={`h-2.5 rounded-full ${percent < 20 ? 'bg-red-500' : 'bg-green-500'}`} style={{ width: `${percent}%` }}></div>
                         </div>
                     </td>
                     <td className="p-4 flex gap-2">
                        <button onClick={() => updateRawStock(raw.id, 100)} className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs hover:bg-green-200">+100</button>
                        <button onClick={() => updateRawStock(raw.id, 1000)} className="px-2 py-1 bg-green-100 text-green-700 rounded text-xs hover:bg-green-200">+1000</button>
                     </td>
                     </tr>
                 )})}
                 </tbody>
             </table>
             </div>
        )}
      </div>

      {/* Chat Sidebar */}
      {showChat && (
        <div className="w-80 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 shadow-xl flex flex-col animate-in slide-in-from-left duration-300 z-20">
          <div className="p-4 border-b border-gray-200 dark:border-gray-700 bg-brand-50 dark:bg-brand-900/20">
            <h3 className="font-bold text-brand-900 dark:text-brand-100 flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              مساعد المخزون الذكي
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
             {chatHistory.length === 0 && (
               <div className="text-center text-gray-400 text-sm mt-10">
                 اسألني عن النواقص أو الاقتراحات للطلبيات القادمة.
               </div>
             )}
             {chatHistory.map((msg, idx) => (
               <div key={idx} className={`p-3 rounded-lg text-sm ${
                 msg.role === 'user' ? 'bg-gray-100 dark:bg-gray-700 mr-8 text-gray-800 dark:text-gray-200' : 'bg-brand-50 dark:bg-brand-900/30 ml-8 text-brand-900 dark:text-brand-200 border border-brand-100 dark:border-brand-800'
               }`}>
                 {msg.text}
               </div>
             ))}
             {isChatting && <div className="text-xs text-gray-400 animate-pulse px-4">جاري الكتابة...</div>}
          </div>
          <form onSubmit={handleChatSubmit} className="p-3 border-t border-gray-200 dark:border-gray-700 flex gap-2">
            <input 
              value={chatQuery}
              onChange={(e) => setChatQuery(e.target.value)}
              placeholder="اكتب سؤالك..."
              className="flex-1 bg-gray-100 dark:bg-gray-700 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-1 focus:ring-brand-500 dark:text-white"
            />
            <button type="submit" className="p-2 bg-brand-600 text-white rounded-lg hover:bg-brand-700">
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Add Product Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-2xl p-6 shadow-2xl border dark:border-gray-700">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-bold dark:text-white">إضافة منتج جديد</h3>
              <button onClick={() => setShowAddModal(false)}><X className="text-gray-400 hover:text-red-500" /></button>
            </div>
            
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">اسم المنتج</label>
                  <input type="text" className="w-full border dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-700 dark:text-white" 
                    value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">السعر</label>
                  <input type="number" className="w-full border dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-700 dark:text-white" 
                    value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: Number(e.target.value)})} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">الكمية</label>
                  <input type="number" className="w-full border dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-700 dark:text-white" 
                    value={newProduct.stock} onChange={e => setNewProduct({...newProduct, stock: Number(e.target.value)})} />
                </div>
                <div>
                   <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">SKU</label>
                   <input type="text" className="w-full border dark:border-gray-600 rounded-lg p-2 bg-gray-50 dark:bg-gray-700 dark:text-white" 
                    value={newProduct.sku} onChange={e => setNewProduct({...newProduct, sku: e.target.value})} />
                </div>
              </div>

              {/* AI Image Generation Section */}
              <div className="border border-indigo-100 dark:border-indigo-900 bg-indigo-50 dark:bg-indigo-900/20 rounded-xl p-4 mt-2">
                <label className="block text-sm font-bold text-indigo-800 dark:text-indigo-300 mb-2 flex items-center gap-2">
                   <Sparkles className="w-4 h-4" />
                   توليد صورة بالذكاء الاصطناعي
                </label>
                <div className="flex gap-2 mb-2">
                  <input 
                    type="text" 
                    placeholder="وصف الصورة (مثلاً: كابتشينو برسمة ورقة شجر)" 
                    className="flex-1 border border-indigo-200 dark:border-indigo-700 rounded-lg p-2 text-sm focus:ring-indigo-500 bg-white dark:bg-gray-700 dark:text-white"
                    value={imagePrompt}
                    onChange={(e) => setImagePrompt(e.target.value)}
                  />
                  <button 
                    onClick={handleGenerateImage}
                    disabled={isGeneratingImage || !imagePrompt}
                    className="bg-indigo-600 text-white px-3 py-2 rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
                  >
                    {isGeneratingImage ? 'جاري التوليد...' : 'توليد'}
                  </button>
                </div>
                {newProduct.image && newProduct.image.startsWith('data:') && (
                  <div className="w-20 h-20 rounded-lg overflow-hidden border border-indigo-200 mx-auto bg-white">
                    <img src={newProduct.image} className="w-full h-full object-cover" alt="Generated" />
                  </div>
                )}
              </div>

              <button onClick={handleAddProduct} className="w-full bg-brand-600 text-white py-3 rounded-xl font-bold mt-4 hover:bg-brand-700">
                حفظ المنتج
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;