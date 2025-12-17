import React, { useState } from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { 
  FileText, TrendingUp, Truck, Package, ShieldAlert, Calculator, 
  Download, Brain, ChevronRight, AlertTriangle 
} from 'lucide-react';
import { analyzeReportData } from '../services/geminiService';
import { exportSingleSheet, exportMultiSheet } from '../services/excelService';

// --- MOCK DATA ---
const HOURLY_SALES_DATA = [
  { hour: '08:00', sales: 450 },
  { hour: '10:00', sales: 1200 },
  { hour: '12:00', sales: 2100 },
  { hour: '14:00', sales: 1800 },
  { hour: '16:00', sales: 1500 },
  { hour: '18:00', sales: 3200 }, 
  { hour: '20:00', sales: 2800 },
  { hour: '22:00', sales: 1900 },
];

const DELIVERY_APPS_DATA = [
  { name: 'Hungerstation', value: 45, color: '#FFCC00' },
  { name: 'Jahez', value: 30, color: '#DC2626' },
  { name: 'Mrsool', value: 15, color: '#10B981' },
  { name: 'Toyou', value: 10, color: '#6366F1' },
];

const PAYMENT_METHODS_DATA = [
  { name: 'Cash', value: 2000, count: 40 },
  { name: 'Mada', value: 5500, count: 110 },
  { name: 'Visa/Master', value: 3000, count: 50 },
  { name: 'STC Pay', value: 500, count: 15 },
];

const VOID_LOGS = [
  { time: '14:30', cashier: 'Ahmed', item: 'Latte', reason: 'Customer changed mind', amount: 18 },
  { time: '16:15', cashier: 'Sarah', item: 'Cheesecake', reason: 'Wrong Entry', amount: 25 },
];

const LOW_STOCK_DATA = [
  { item: 'Coffee Beans (Colombian)', stock: 2.5, unit: 'kg', min: 5 },
  { item: 'Vanilla Syrup', stock: 1, unit: 'bottle', min: 3 },
  { item: 'Paper Cups (Large)', stock: 40, unit: 'pcs', min: 100 },
];

const CATEGORIES = [
  { id: 'operational', name: 'الكاشير والورديات', icon: FileText, desc: 'Z-Report, العجز والزيادة' },
  { id: 'sales', name: 'المبيعات والأداء', icon: TrendingUp, desc: 'تحليل الساعات, الأصناف' },
  { id: 'delivery', name: 'تطبيقات التوصيل', icon: Truck, desc: 'العمولات, المقارنة' },
  { id: 'inventory', name: 'المخزون والمستودع', icon: Package, desc: 'الهالك, النواقص' },
  { id: 'audit', name: 'المراقبة والأمان', icon: ShieldAlert, desc: 'المرتجعات, الإلغاء' },
  { id: 'financial', name: 'المالية والضريبة', icon: Calculator, desc: 'VAT, الإقرار الضريبي' },
];

const Reports: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState('operational');
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = async (reportName: string, data: string) => {
    setIsAnalyzing(true);
    setAiAnalysis(null);
    const result = await analyzeReportData(reportName, data);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  // --- EXPORT LOGIC (ENGLISH FORMAT) ---
  const getOperationalData = () => [
      { "Category": "Summary", "Metric": "Gross Sales", "Value": 12450.00 },
      { "Category": "Summary", "Metric": "Tax (15%)", "Value": 1623.91 },
      { "Category": "Summary", "Metric": "Net Sales", "Value": 10826.09 },
      { "Category": "Payment", "Metric": "Cash", "Value": 2000, "Count": 40 },
      { "Category": "Payment", "Metric": "Mada", "Value": 5500, "Count": 110 },
      { "Category": "Payment", "Metric": "Visa/Master", "Value": 3000, "Count": 50 },
      { "Category": "Discrepancy", "Metric": "Cash Shortage", "Value": -15.00 },
  ];

  const getSalesData = () => HOURLY_SALES_DATA.map(h => ({
      "Hour": h.hour,
      "Total Sales (SAR)": h.sales
  }));

  const getDeliveryData = () => DELIVERY_APPS_DATA.map(d => ({
      "App Name": d.name,
      "Sales Share (%)": d.value
  }));

  const getInventoryData = () => LOW_STOCK_DATA.map(i => ({
      "Item Name": i.item,
      "Current Stock": i.stock,
      "Unit": i.unit,
      "Minimum Level": i.min,
      "Status": "Low Stock"
  }));

  const getAuditData = () => VOID_LOGS.map(v => ({
      "Time": v.time,
      "Cashier": v.cashier,
      "Item": v.item,
      "Reason": v.reason,
      "Voided Amount": v.amount
  }));

  const getFinancialData = () => [
      { "Description": "Taxable Sales", "Amount": 12450.00, "Type": "Output" },
      { "Description": "Output Tax (15%)", "Amount": 18675.00, "Type": "Output" },
      { "Description": "Taxable Purchases", "Amount": 60000.00, "Type": "Input" },
      { "Description": "Input Tax (Refund)", "Amount": 9000.00, "Type": "Input" },
      { "Description": "Net VAT Due", "Amount": 9675.00, "Type": "Net" }
  ];

  const handleExportCategory = (category: string) => {
    switch(category) {
      case 'operational': exportSingleSheet("Operational_Report", getOperationalData(), "Z-Report"); break;
      case 'sales': exportSingleSheet("Sales_Report", getSalesData(), "Hourly Sales"); break;
      case 'delivery': exportSingleSheet("Delivery_Apps_Report", getDeliveryData(), "App Performance"); break;
      case 'inventory': exportSingleSheet("Inventory_Alerts", getInventoryData(), "Low Stock"); break;
      case 'audit': exportSingleSheet("Audit_Logs", getAuditData(), "Void Logs"); break;
      case 'financial': exportSingleSheet("VAT_Report", getFinancialData(), "Tax Return"); break;
    }
  };

  const handleExportFullReport = () => {
    const sheets = [
      { name: "Z-Report (Operational)", data: getOperationalData() },
      { name: "Sales Analysis", data: getSalesData() },
      { name: "Delivery Apps", data: getDeliveryData() },
      { name: "Inventory Alerts", data: getInventoryData() },
      { name: "Audit & Voids", data: getAuditData() },
      { name: "VAT & Tax", data: getFinancialData() }
    ];
    exportMultiSheet("Thakaa_POS_Full_Report", sheets);
  };

  const renderContent = () => {
    switch (activeCategory) {
      case 'operational':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b pb-2">
               <h3 className="text-xl font-bold text-gray-800">تقرير إغلاق الوردية (Z-Report)</h3>
               <button onClick={() => handleExportCategory('operational')} className="flex items-center gap-2 text-sm bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded hover:bg-green-100 transition-colors">
                 <Download className="w-4 h-4" /> Export Excel
               </button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                <p className="text-gray-500 text-xs">إجمالي المبيعات (Gross)</p>
                <p className="text-2xl font-bold text-gray-900">12,450.00</p>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                <p className="text-gray-500 text-xs">الضريبة (15%)</p>
                <p className="text-2xl font-bold text-red-600">1,623.91</p>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                <p className="text-gray-500 text-xs">الصافي (Net Sales)</p>
                <p className="text-2xl font-bold text-emerald-600">10,826.09</p>
              </div>
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                <p className="text-gray-500 text-xs">عدد العمليات</p>
                <p className="text-2xl font-bold text-blue-600">342</p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                <h4 className="font-bold mb-4 text-sm text-gray-700">تفاصيل المدفوعات</h4>
                <div className="space-y-3">
                  {PAYMENT_METHODS_DATA.map((method, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm border-b border-gray-50 pb-2">
                      <span>{method.name} ({method.count})</span>
                      <span className="font-mono font-bold">{method.value.toLocaleString()} SAR</span>
                    </div>
                  ))}
                  <div className="flex justify-between items-center pt-2 font-bold bg-gray-50 p-2 rounded">
                    <span>المجموع المتوقع</span>
                    <span>11,000.00 SAR</span>
                  </div>
                  <div className="flex justify-between items-center text-red-500 text-xs">
                     <span>العجز/الزيادة</span>
                     <span>- 15.00 SAR (عجز)</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-indigo-50 p-4 rounded-xl border border-indigo-100 flex flex-col justify-center items-center text-center">
                 <Brain className="w-12 h-12 text-indigo-500 mb-3" />
                 <p className="text-sm text-indigo-800 mb-4">هل تريد تحليل أداء الوردية ومطابقة الصندوق؟</p>
                 <button 
                   onClick={() => handleAnalyze("تقرير إغلاق الوردية", JSON.stringify(PAYMENT_METHODS_DATA) + " العجز: 15 ريال")}
                   disabled={isAnalyzing}
                   className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 w-full"
                 >
                   {isAnalyzing ? "جاري التحليل..." : "تحليل الوردية ذكياً"}
                 </button>
              </div>
            </div>
          </div>
        );

      case 'sales':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b pb-2">
                <h3 className="text-xl font-bold text-gray-800">تحليل المبيعات الشامل</h3>
                <button onClick={() => handleExportCategory('sales')} className="flex items-center gap-2 text-sm bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded hover:bg-green-100 transition-colors">
                 <Download className="w-4 h-4" /> Export Excel
               </button>
            </div>
            
            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200 h-80">
              <div className="flex justify-between items-center mb-4">
                 <h4 className="font-bold text-sm text-gray-700">ساعات الذروة (Heatmap)</h4>
                 <button 
                   onClick={() => handleAnalyze("تقرير ساعات الذروة", JSON.stringify(HOURLY_SALES_DATA))}
                   className="text-indigo-600 text-xs hover:underline flex items-center gap-1"
                 >
                   <Brain className="w-3 h-3" /> تحليل
                 </button>
              </div>
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={HOURLY_SALES_DATA}>
                  <CartesianGrid strokeDasharray="3 3" vertical={false} />
                  <XAxis dataKey="hour" fontSize={12} />
                  <YAxis fontSize={12} />
                  <Tooltip cursor={{fill: '#f3f4f6'}} />
                  <Bar dataKey="sales" fill="#0d9488" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
               <h4 className="font-bold text-sm text-gray-700 mb-4">الأصناف الأكثر مبيعاً (Top Items)</h4>
               <table className="w-full text-right text-sm">
                 <thead className="bg-gray-50 text-gray-500">
                   <tr>
                     <th className="p-2">الصنف</th>
                     <th className="p-2">الكمية المباعة</th>
                     <th className="p-2">الإيراد</th>
                     <th className="p-2">الربح التقديري</th>
                   </tr>
                 </thead>
                 <tbody>
                   <tr className="border-b">
                     <td className="p-2">سبانيش لاتيه</td>
                     <td className="p-2">120</td>
                     <td className="p-2">2,640</td>
                     <td className="p-2 text-emerald-600">1,800</td>
                   </tr>
                   <tr className="border-b">
                     <td className="p-2">V60 أثيوبي</td>
                     <td className="p-2">85</td>
                     <td className="p-2">1,870</td>
                     <td className="p-2 text-emerald-600">1,400</td>
                   </tr>
                 </tbody>
               </table>
            </div>
          </div>
        );

      case 'delivery':
        return (
          <div className="space-y-6">
             <div className="flex justify-between items-center border-b pb-2">
                <h3 className="text-xl font-bold text-gray-800">تقرير تطبيقات التوصيل</h3>
                <button onClick={() => handleExportCategory('delivery')} className="flex items-center gap-2 text-sm bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded hover:bg-green-100 transition-colors">
                  <Download className="w-4 h-4" /> Export Excel
                </button>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 h-80 flex flex-col items-center">
                   <h4 className="font-bold text-sm text-gray-700 mb-2">توزيع المبيعات حسب التطبيق</h4>
                   <ResponsiveContainer width="100%" height="100%">
                     <PieChart>
                       <Pie data={DELIVERY_APPS_DATA} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                         {DELIVERY_APPS_DATA.map((entry, index) => (
                           <Cell key={`cell-${index}`} fill={entry.color} />
                         ))}
                       </Pie>
                       <Legend />
                       <Tooltip />
                     </PieChart>
                   </ResponsiveContainer>
                </div>

                <div className="space-y-4">
                  <div className="bg-yellow-50 p-4 rounded-xl border border-yellow-100">
                     <h4 className="font-bold text-yellow-800 text-sm mb-2">تحليل العمولات</h4>
                     <div className="flex justify-between text-sm mb-1">
                       <span>إجمالي مبيعات التطبيقات:</span>
                       <span className="font-bold">4,500 ريال</span>
                     </div>
                     <div className="flex justify-between text-sm mb-1 text-red-600">
                       <span>متوسط عمولة التطبيقات (20%):</span>
                       <span className="font-bold">- 900 ريال</span>
                     </div>
                     <div className="flex justify-between text-sm pt-2 border-t border-yellow-200 font-bold text-emerald-700">
                       <span>الصافي المقدر:</span>
                       <span>3,600 ريال</span>
                     </div>
                  </div>
                  
                  <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                    <h4 className="font-bold text-sm text-gray-700 mb-2">المطابقة (Reconciliation)</h4>
                    <p className="text-xs text-gray-500 mb-2">الفواتير المستحقة للدفع من قبل التطبيقات:</p>
                    <ul className="text-sm space-y-2">
                       <li className="flex justify-between">
                         <span>هنقرستيشن (يناير)</span>
                         <span className="text-orange-500">غير مدفوع</span>
                       </li>
                       <li className="flex justify-between">
                         <span>جاهز (يناير)</span>
                         <span className="text-green-500">تم التحويل</span>
                       </li>
                    </ul>
                  </div>
                </div>
             </div>
          </div>
        );

      case 'inventory':
        return (
           <div className="space-y-6">
             <div className="flex justify-between items-center border-b pb-2">
               <h3 className="text-xl font-bold text-gray-800">تقارير المخزون والنواقص</h3>
               <button onClick={() => handleExportCategory('inventory')} className="flex items-center gap-2 text-sm bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded hover:bg-green-100 transition-colors">
                  <Download className="w-4 h-4" /> Export Excel
               </button>
             </div>
             
             <div className="bg-red-50 border border-red-100 p-4 rounded-xl">
               <h4 className="font-bold text-red-800 flex items-center gap-2 mb-3">
                 <AlertTriangle className="w-5 h-5" />
                 تنبيهات انخفاض المخزون
               </h4>
               <table className="w-full text-right text-sm">
                 <thead>
                   <tr className="text-red-700">
                     <th className="pb-2">الصنف</th>
                     <th className="pb-2">المتوفر</th>
                     <th className="pb-2">الحد الأدنى</th>
                     <th className="pb-2">الإجراء</th>
                   </tr>
                 </thead>
                 <tbody>
                   {LOW_STOCK_DATA.map((item, idx) => (
                     <tr key={idx} className="border-b border-red-100 last:border-0">
                       <td className="py-2 text-gray-800 font-medium">{item.item}</td>
                       <td className="py-2 text-red-600 font-bold">{item.stock} {item.unit}</td>
                       <td className="py-2 text-gray-500">{item.min} {item.unit}</td>
                       <td className="py-2">
                         <button className="bg-red-600 text-white px-3 py-1 rounded text-xs hover:bg-red-700">طلب شراء</button>
                       </td>
                     </tr>
                   ))}
                 </tbody>
               </table>
             </div>

             <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                   <h4 className="font-bold text-gray-700 mb-2">قيمة المخزون الحالي</h4>
                   <p className="text-3xl font-bold text-gray-900">45,230 ريال</p>
                   <p className="text-xs text-gray-500">بسعر التكلفة</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                   <h4 className="font-bold text-gray-700 mb-2">الهالك (Waste) هذا الشهر</h4>
                   <p className="text-3xl font-bold text-red-600">320 ريال</p>
                   <p className="text-xs text-gray-500">بسبب انتهاء الصلاحية</p>
                </div>
             </div>
           </div>
        );

      case 'audit':
        return (
          <div className="space-y-6">
             <div className="flex justify-between items-center border-b pb-2">
               <h3 className="text-xl font-bold text-gray-800">سجل المراقبة والعمليات الحساسة</h3>
               <button onClick={() => handleExportCategory('audit')} className="flex items-center gap-2 text-sm bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded hover:bg-green-100 transition-colors">
                  <Download className="w-4 h-4" /> Export Excel
               </button>
             </div>
             
             <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
               <h4 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
                 <ShieldAlert className="w-5 h-5 text-orange-500" />
                 سجل الإلغاءات (Void Log)
               </h4>
               <table className="w-full text-right text-sm">
                 <thead className="bg-gray-50 text-gray-500">
                   <tr>
                     <th className="p-3">الوقت</th>
                     <th className="p-3">الموظف</th>
                     <th className="p-3">الصنف</th>
                     <th className="p-3">السبب</th>
                     <th className="p-3">القيمة</th>
                   </tr>
                 </thead>
                 <tbody className="divide-y divide-gray-100">
                   {VOID_LOGS.map((log, idx) => (
                     <tr key={idx} className="hover:bg-gray-50">
                       <td className="p-3 font-mono text-xs">{log.time}</td>
                       <td className="p-3">{log.cashier}</td>
                       <td className="p-3">{log.item}</td>
                       <td className="p-3 text-gray-600">{log.reason}</td>
                       <td className="p-3 font-bold text-red-600">{log.amount}</td>
                     </tr>
                   ))}
                 </tbody>
               </table>
               <div className="mt-4 pt-4 border-t flex justify-end">
                  <button 
                    onClick={() => handleAnalyze("تقرير الإلغاءات المشبوهة", JSON.stringify(VOID_LOGS))}
                    className="text-indigo-600 text-sm hover:underline flex items-center gap-1"
                  >
                    <Brain className="w-4 h-4" /> تحليل السلوك المشبوه
                  </button>
               </div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                   <h4 className="font-bold text-gray-700 mb-2">فتح الدرج بدون بيع</h4>
                   <p className="text-4xl font-bold text-gray-800 mt-2">3</p>
                   <p className="text-xs text-gray-500 mt-1">مرات اليوم</p>
                </div>
                <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-200">
                   <h4 className="font-bold text-gray-700 mb-2">خصومات يدوية</h4>
                   <p className="text-4xl font-bold text-gray-800 mt-2">120 ريال</p>
                   <p className="text-xs text-gray-500 mt-1">إجمالي الخصم الممنوح</p>
                </div>
             </div>
          </div>
        );

      case 'financial':
        return (
          <div className="space-y-6">
            <div className="flex justify-between items-center border-b pb-2">
               <h3 className="text-xl font-bold text-gray-800">التقارير المالية والضريبية</h3>
               <button onClick={() => handleExportCategory('financial')} className="flex items-center gap-2 text-sm bg-green-50 text-green-700 border border-green-200 px-3 py-1 rounded hover:bg-green-100 transition-colors">
                  <Download className="w-4 h-4" /> Export Excel
               </button>
            </div>
            
            <div className="bg-gradient-to-l from-gray-50 to-white p-6 rounded-xl border border-gray-200">
              <div className="flex justify-between items-start">
                 <div>
                   <h4 className="text-lg font-bold text-gray-900 mb-1">الإقرار الضريبي التقريبي (VAT)</h4>
                   <p className="text-sm text-gray-500 mb-6">الربع الرابع - 2025</p>
                 </div>
                 <button className="bg-gray-900 text-white px-4 py-2 rounded-lg text-sm flex items-center gap-2 hover:bg-gray-800">
                   <Download className="w-4 h-4" /> تصدير PDF
                 </button>
              </div>

              <div className="space-y-4 max-w-lg">
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">المبيعات الخاضعة للضريبة</span>
                  <span className="font-bold">124,500.00 ريال</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">ضريبة المخرجات (15%)</span>
                  <span className="font-bold text-red-600">+ 18,675.00 ريال</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">المشتريات الخاضعة للضريبة</span>
                  <span className="font-bold">60,000.00 ريال</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-100">
                  <span className="text-gray-600">ضريبة المدخلات (استرداد)</span>
                  <span className="font-bold text-green-600">- 9,000.00 ريال</span>
                </div>
                <div className="flex justify-between items-center py-3 bg-gray-50 px-2 rounded font-bold text-lg">
                  <span>صافي الضريبة المستحقة</span>
                  <span>9,675.00 ريال</span>
                </div>
              </div>
            </div>
            
            <div className="bg-indigo-50 p-6 rounded-xl border border-indigo-100">
              <h4 className="font-bold text-indigo-900 mb-2 flex items-center gap-2">
                <Brain className="w-5 h-5" />
                المحاسب الذكي
              </h4>
              <p className="text-sm text-indigo-700 mb-4">اطلب تحليل القوائم المالية أو التحقق من التناقضات.</p>
              <button 
                 onClick={() => handleAnalyze("تقرير الضريبة", "مخرجات: 18675، مدخلات: 9000، الصافي: 9675")}
                 className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700"
              >
                تدقيق التقرير الضريبي
              </button>
            </div>
          </div>
        );

      default:
        return <div>Select a category</div>;
    }
  };

  return (
    <div className="flex h-full bg-gray-50">
      {/* Sidebar for Reports */}
      <div className="w-64 bg-white border-l border-gray-200 h-full flex flex-col">
        <div className="p-4 border-b border-gray-100">
          <h2 className="font-bold text-lg text-gray-800">مركز التقارير</h2>
          <p className="text-xs text-gray-500">تقارير شاملة ومفصلة</p>
        </div>

        {/* Full Report Button in Sidebar */}
        <div className="p-2">
          <button 
            onClick={handleExportFullReport}
            className="w-full bg-brand-600 text-white p-3 rounded-lg flex items-center justify-center gap-2 hover:bg-brand-700 transition-colors shadow-sm mb-2"
          >
            <Download className="w-4 h-4" />
            <span className="text-sm font-bold">تقرير كامل لكل شي</span>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-2 space-y-1">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setAiAnalysis(null); }}
              className={`w-full text-right p-3 rounded-lg flex items-center gap-3 transition-colors ${
                activeCategory === cat.id 
                  ? 'bg-brand-50 text-brand-700 border border-brand-100' 
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <cat.icon className={`w-5 h-5 ${activeCategory === cat.id ? 'text-brand-600' : 'text-gray-400'}`} />
              <div>
                <span className="block text-sm font-bold">{cat.name}</span>
                <span className="block text-[10px] text-gray-400 truncate">{cat.desc}</span>
              </div>
              {activeCategory === cat.id && <ChevronRight className="w-4 h-4 mr-auto text-brand-600" />}
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto p-6 relative">
        {renderContent()}

        {/* AI Analysis Overlay/Drawer */}
        {aiAnalysis && (
          <div className="mt-8 bg-gradient-to-r from-indigo-50 to-white p-6 rounded-2xl border border-indigo-200 shadow-lg animate-in slide-in-from-bottom-5 fade-in duration-500">
             <div className="flex items-start gap-4">
               <div className="bg-indigo-100 p-3 rounded-full">
                 <Brain className="w-6 h-6 text-indigo-600" />
               </div>
               <div className="flex-1">
                 <h4 className="font-bold text-indigo-900 text-lg mb-2">تحليل المحاسب الذكي</h4>
                 <div className="prose prose-sm text-gray-700 whitespace-pre-line leading-relaxed">
                   {aiAnalysis}
                 </div>
                 <button onClick={() => setAiAnalysis(null)} className="mt-4 text-xs text-gray-400 hover:text-gray-600 underline">
                   إغلاق التحليل
                 </button>
               </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Reports;