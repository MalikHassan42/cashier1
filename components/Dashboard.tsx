import React, { useState } from 'react';
import { SalesData } from '../types';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Cell } from 'recharts';
import { Brain, DollarSign, ShoppingBag, TrendingUp, Sparkles, AlertCircle } from 'lucide-react';
import { getStrategicAnalysis } from '../services/geminiService';

interface DashboardProps {
  salesData: SalesData[];
  totalSales: number;
  orderCount: number;
}

const Dashboard: React.FC<DashboardProps> = ({ salesData, totalSales, orderCount }) => {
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

  const deliveryPerformance = [
    { name: 'هنقرستيشن', profit: 450, color: '#facc15' },
    { name: 'جاهز', profit: 320, color: '#ef4444' },
    { name: 'مرسول', profit: 210, color: '#16a34a' },
  ];

  return (
    <div className="p-6 h-full overflow-y-auto bg-gray-50">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">لوحة القيادة الذكية</h1>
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
        <div className="mb-8 bg-gradient-to-r from-indigo-50 to-purple-50 p-6 rounded-2xl border border-indigo-100 relative overflow-hidden">
           {isThinking && <div className="absolute top-0 left-0 w-full h-1 bg-indigo-200 animate-pulse"></div>}
           <h3 className="text-indigo-900 font-bold flex items-center gap-2 mb-2">
             <Sparkles className="w-4 h-4 text-indigo-600" />
             رؤية Gemini 3 Pro
           </h3>
           {isThinking ? (
             <p className="text-indigo-700 animate-pulse">يقوم النموذج بتحليل 32k رمز من البيانات للعثور على فرص نمو...</p>
           ) : (
             <p className="text-gray-800 leading-relaxed whitespace-pre-line">{analysis}</p>
           )}
        </div>
      )}

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm font-medium">إجمالي المبيعات</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">{totalSales.toFixed(0)} ريال</p>
          </div>
          <div className="bg-emerald-100 p-3 rounded-full text-emerald-600">
            <DollarSign className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm font-medium">عدد الطلبات</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">{orderCount}</p>
          </div>
          <div className="bg-blue-100 p-3 rounded-full text-blue-600">
            <ShoppingBag className="w-6 h-6" />
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center justify-between">
          <div>
            <p className="text-gray-500 text-sm font-medium">متوسط السلة</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">
              {orderCount > 0 ? (totalSales / orderCount).toFixed(1) : 0} ريال
            </p>
          </div>
          <div className="bg-amber-100 p-3 rounded-full text-amber-600">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Sales Chart */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-80">
          <h3 className="font-bold text-gray-700 mb-4">ساعات الذروة (اليوم)</h3>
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
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 h-80">
          <h3 className="font-bold text-gray-700 mb-4">صافي الربح من التطبيقات</h3>
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={deliveryPerformance} layout="vertical">
              <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} stroke="#f0f0f0" />
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" axisLine={false} tickLine={false} width={80} />
              <Tooltip cursor={{fill: 'transparent'}} contentStyle={{borderRadius: '8px'}} />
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