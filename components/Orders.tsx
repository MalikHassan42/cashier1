import React, { useState } from 'react';
import { Order, OrderStatus, PaymentMethod } from '../types';
import { FileText, Printer, RotateCcw, Search, Download } from 'lucide-react';

interface OrdersProps {
  orders: Order[];
  onRefundOrder: (orderId: string) => void;
}

const Orders: React.FC<OrdersProps> = ({ orders, onRefundOrder }) => {
  const [filter, setFilter] = useState('all');
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  const filteredOrders = orders.filter(o => {
    if (filter === 'all') return true;
    return o.status === filter;
  });

  const handleRefundClick = (orderId: string) => {
    if (confirm('هل أنت متأكد من استرجاع هذا الطلب؟')) {
        onRefundOrder(orderId);
        setSelectedOrder(null);
    }
  };

  return (
    <div className="flex h-full bg-gray-50 dark:bg-gray-900">
      {/* Order List */}
      <div className="flex-1 p-6 overflow-y-auto">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white">سجل الطلبات</h2>
          <div className="flex gap-2">
            <button className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 dark:hover:bg-gray-700 flex gap-2 items-center text-gray-700 dark:text-gray-300">
              <Download className="w-4 h-4" /> تصدير Excel
            </button>
          </div>
        </div>

        <div className="flex gap-2 mb-4">
          <button onClick={() => setFilter('all')} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === 'all' ? 'bg-brand-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300'}`}>الكل</button>
          <button onClick={() => setFilter(OrderStatus.COMPLETED)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === OrderStatus.COMPLETED ? 'bg-brand-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300'}`}>مكتمل</button>
          <button onClick={() => setFilter(OrderStatus.REFUNDED)} className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${filter === OrderStatus.REFUNDED ? 'bg-brand-600 text-white' : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300'}`}>مرتجع</button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
          <table className="w-full text-right">
            <thead className="bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-300 text-sm font-medium border-b border-gray-200 dark:border-gray-600">
              <tr>
                <th className="p-4">رقم الطلب</th>
                <th className="p-4">التاريخ</th>
                <th className="p-4">الإجمالي</th>
                <th className="p-4">الدفع</th>
                <th className="p-4">الحالة</th>
                <th className="p-4">إجراء</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
              {filteredOrders.map(order => (
                <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <td className="p-4 font-mono font-medium text-gray-700 dark:text-gray-300">{order.id}</td>
                  <td className="p-4 text-gray-500 dark:text-gray-400 text-sm">{order.date.toLocaleTimeString('ar-SA')} - {order.date.toLocaleDateString('ar-SA')}</td>
                  <td className="p-4 font-bold text-gray-800 dark:text-gray-200">{order.total.toFixed(2)}</td>
                  <td className="p-4 text-sm text-gray-600 dark:text-gray-400">
                    {order.paymentMethod === PaymentMethod.CASH && 'نقدي'}
                    {order.paymentMethod === PaymentMethod.CARD && 'شبكة'}
                    {order.paymentMethod === PaymentMethod.APP && 'تطبيق'}
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      order.status === OrderStatus.COMPLETED ? 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400' :
                      order.status === OrderStatus.REFUNDED ? 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400' : 'bg-gray-100 dark:bg-gray-700'
                    }`}>
                      {order.status === OrderStatus.COMPLETED ? 'مكتمل' : 'مرتجع'}
                    </span>
                  </td>
                  <td className="p-4">
                    <button 
                      onClick={() => setSelectedOrder(order)}
                      className="text-brand-600 dark:text-brand-400 hover:text-brand-800 dark:hover:text-brand-200 text-sm font-medium hover:underline"
                    >
                      عرض التفاصيل
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Receipt Preview Modal / Panel */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 w-full max-w-sm rounded-none shadow-2xl relative">
             <button 
                onClick={() => setSelectedOrder(null)} 
                className="absolute -top-10 right-0 text-white hover:text-gray-200"
             >
                إغلاق
             </button>
             
             {/* Thermal Receipt Design */}
             <div className="p-8 font-mono text-center bg-white text-gray-900 border-b-2 border-dashed border-gray-300">
                <div className="mb-4">
                  <h1 className="text-2xl font-bold mb-1">قهوة ثراء</h1>
                  <p className="text-xs text-gray-500">الرياض - شارع العليا</p>
                  <p className="text-xs text-gray-500">الرقم الضريبي: 300123456700003</p>
                </div>
                
                <div className="flex justify-between text-xs mb-4 border-b border-gray-200 pb-2">
                   <span>رقم: {selectedOrder.id}</span>
                   <span>{selectedOrder.date.toLocaleTimeString('ar-SA')}</span>
                </div>

                <div className="text-left mb-4">
                   {selectedOrder.items.length === 0 ? <p className="text-center text-gray-400 italic">لا توجد عناصر</p> : (
                     <div className="space-y-2 text-sm">
                        {selectedOrder.items.map((item, idx) => (
                          <div key={idx} className="flex justify-between">
                             <span>{item.quantity}x {item.name}</span>
                             <span>{(item.price * item.quantity).toFixed(2)}</span>
                          </div>
                        ))}
                     </div>
                   )}
                </div>

                <div className="border-t border-dashed border-gray-300 pt-2 space-y-1 text-sm">
                   <div className="flex justify-between">
                      <span>المجموع</span>
                      <span>{selectedOrder.subtotal.toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between">
                      <span>الضريبة (15%)</span>
                      <span>{selectedOrder.tax.toFixed(2)}</span>
                   </div>
                   <div className="flex justify-between font-bold text-lg mt-2">
                      <span>الإجمالي</span>
                      <span>{selectedOrder.total.toFixed(2)}</span>
                   </div>
                </div>

                <div className="mt-6 text-xs text-gray-500">
                   <p>شكراً لزيارتكم</p>
                   <p>Thank you for visiting</p>
                </div>
             </div>

             <div className="p-4 bg-gray-50 dark:bg-gray-700 flex gap-2">
                <button className="flex-1 bg-brand-600 text-white py-2 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-brand-700">
                   <Printer className="w-4 h-4" /> طباعة
                </button>
                {selectedOrder.status !== OrderStatus.REFUNDED && (
                  <button 
                    onClick={() => handleRefundClick(selectedOrder.id)}
                    className="flex-1 bg-red-50 text-red-600 border border-red-200 py-2 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-red-100"
                  >
                    <RotateCcw className="w-4 h-4" /> استرجاع
                  </button>
                )}
             </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Orders;