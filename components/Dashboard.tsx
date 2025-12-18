import React, { useState } from 'react';
import { SalesData, RawMaterial } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Brain, DollarSign, ShoppingBag, TrendingUp, Sparkles, AlertCircle, Coffee, Droplets } from 'lucide-react';
import { getStrategicAnalysis } from '../services/geminiService';

interface DashboardProps {
  salesData: SalesData[];
  totalSales: number;
  orderCount: number;
  rawMaterials?: RawMaterial[];
}

const Dashboard: React.FC<DashboardProps> = ({ salesData, totalSales, orderCount, rawMaterials = [] }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [isThinking, setIsThinking] = useState(false);

  const handleSmartAnalysis = async () => {
    setIsThinking(true);
    setAnalysis(null);
    try {
      const result = await getStrategicAnalysis(salesData, totalSales);
      setAnalysis(result);
    } catch (e) {
      setAnalysis("حدث خطأ في الاتصال");
    } finally {
      setIsThinking(false);
    }
  };

  // Realistic delivery app stats (Total Sales - ~20% Commission)
  // Example: Hungerstation sales 2000 -> Profit ~1600
  const deliveryPerformance = [
    { name: 'هنقرستيشن', profit: 1850, color: '#facc15' },
    { name: 'جاهز', profit: 1420, color: '#ef4444' },
    { name: 'مرسول', profit: 980, color: '#16a34a' },
  ];

  // Raw Material Gauges (Simple Visual)
  const coffee = rawMaterials.find(r => r.name.includes('بن')) || { currentStock: 0, maxLevel: 1, unit: 'g' };
  const milk = rawMaterials.find(r => r.name.includes('حليب')) || { currentStock: 0, maxLevel: 1, unit: 'ml' };
  
  const coffeePercent = Math.min(100, Math.max(0, (coffee.currentStock / coffee.maxLevel) * 100));
  const milkPercent = Math.min(100, Math.max(0, (milk.currentStock / milk.maxLevel) * 100));

  return (
    <div className="p-6 h-full overflow-y-auto bg-gray-50 dark:bg-gray-900">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white">لوحة القيادة الذكية</h1>
        <button 
          onClick={handleSmartAnalysis}
          disabled={isThinking}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg text-white shadow-lg transition-all ${
            isThinking ? 'bg-indigo-400 cursor-wait' : 'bg-indigo-600 hover:bg-indigo-700'
          }`}
        >
          {isThinking ? (
            <>
              <Sparkles className="w-5 h-5 animate-spin" />
              <span>جاري التفكير بعمق...</span>
            </>
          ) : (
            <>
              <Brain className="w-5 h-5" />
              <span>المحلل الاستراتيجي</span>
            </>
          )}
        </button>
      </div>

      {/* Gemini Analysis Result */}
      {(analysis || isThinking) && (
        <div className="mb-8 bg-gradient-to-r from-indigo-50 to-purple-50 dark:from-indigo-900/30 dark:to-purple-900/30 p-6 rounded-2xl border border-indigo-100 dark:border-indigo-800 relative overflow-hidden">
           {isThinking && <div className="absolute top-0 left-0 w-full h-1 bg-indigo-200 animate-pulse"></div>}
           <h3 className="text-indigo-900 dark:text-indigo-200 font-bold flex items-center gap-2 mb-2">
             <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
             رؤية Gemini 3 Pro
           </h3>
           {isThinking ? (
             <p className="text-indigo-700 dark:text-indigo-300 animate-pulse">يقوم النموذج بتحليل 32k رمز من البيانات للعثور على فرص نمو...</p>
           ) : (
             <p className="text-gray-800 dark:text-gray-200 leading-relaxed whitespace-pre-line">{analysis}</p>
           )}
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between">
          <div>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">إجمالي المبيعات</p>
            <p className="text-3xl font-bold text-gray-800 dark:text-white mt-1">{totalSales.toLocaleString()} ريال</p>
          </div>
          <div className="bg-emerald-100 dark:bg-emerald-900/30 p-3 rounded-full text-emerald-600 dark:text-emerald-400">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 flex items-center justify-between">
          <div>
            <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">عدد الطلبات</p>
            <p className="text-3xl font-bold text-gray-800 dark:text-white mt-1">{orderCount}</p>
          </div>
          <div className="bg-blue-100 dark:bg-blue-900/30 p-3 rounded-full text-blue-600 dark:text-blue-400">
            <ShoppingBag className="w-6 h-6" />
          </div>
        </div>
        
        {/* Raw Material Inventory Cards */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden">
          <div className="flex justify-between items-start mb-2 relative z-10">
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">مخزون البن</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">{(coffee.currentStock / 1000).toFixed(1)} <span className="text-sm text-gray-400">كجم</span></p>
            </div>
            <div className="bg-orange-100 dark:bg-orange-900/30 p-2 rounded-full text-orange-600 dark:text-orange-400">
              <Coffee className="w-5 h-5" />
            </div>
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mb-1">
            <div className="bg-orange-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${coffeePercent}%` }}></div>
          </div>
          <p className="text-xs text-right text-gray-400">{coffeePercent.toFixed(0)}%</p>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 relative overflow-hidden">
          <div className="flex justify-between items-start mb-2 relative z-10">
            <div>
              <p className="text-gray-500 dark:text-gray-400 text-sm font-medium">مخزون الحليب</p>
              <p className="text-2xl font-bold text-gray-800 dark:text-white mt-1">{(milk.currentStock / 1000).toFixed(1)} <span className="text-sm text-gray-400">لتر</span></p>
            </div>
            <div className="bg-sky-100 dark:bg-sky-900/30 p-2 rounded-full text-sky-600 dark:text-sky-400">
              <Droplets className="w-5 h-5" />
            </div>
          </div>
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5 mb-1">
            <div className="bg-sky-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${milkPercent}%` }}></div>
          </div>
          <p className="text-xs text-right text-gray-400">{milkPercent.toFixed(0)}%</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 h-80">
          <h3 className="font-bold text-gray-700 dark:text-gray-200 mb-4">ساعات الذروة (اليوم)</h3>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={salesData}>
              <defs>
                <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0d9488" stopOpacity={0.2}/>
                  <stop offset="95%" stopColor="#0d9488" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <Tooltip contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 12px rgba(0,0,0,0.1)'}} />
              <Area type="monotone" dataKey="sales" stroke="#0d9488" strokeWidth={3} fillOpacity={1} fill="url(#colorSales)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        {/* Delivery Apps Performance */}
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 h-80">
          <h3 className="font-bold text-gray-700 dark:text-gray-200 mb-4">صافي الربح من التطبيقات</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={deliveryPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f0f0f0" />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={80} stroke="#94a3b8" />
              <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '8px', border: 'none'}} />
              <Bar dataKey="profit" radius={[0, 8, 8, 0]} barSize={30}>
                {deliveryPerformance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;