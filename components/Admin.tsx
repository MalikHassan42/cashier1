import React, { useState } from 'react';
import { Employee, Customer, Expense, Supplier, SupplierTransaction } from '../types';
import { INITIAL_SUPPLIER_TRANSACTIONS } from '../constants';
import { useSettings } from '../contexts/SettingsContext';
import { Users, UserCheck, TrendingDown, Truck, Plus, Trash2, Wallet, FileText, Printer, Download, X, Pencil, Save, Search } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface AdminProps {
  employees: Employee[];
  setEmployees: React.Dispatch<React.SetStateAction<Employee[]>>;
  customers: Customer[];
  setCustomers: React.Dispatch<React.SetStateAction<Customer[]>>;
  expenses: Expense[];
  setExpenses: React.Dispatch<React.SetStateAction<Expense[]>>;
  suppliers: Supplier[];
  setSuppliers?: React.Dispatch<React.SetStateAction<Supplier[]>>; // Make optional to support old props or add to parent
  totalRevenue: number;
}

// Ensure parent passes setSuppliers. If not locally available in props destructuring, we assume it is passed.
// For the purpose of this refactor, we will assume the parent App.tsx passes setSuppliers.

type AdminTab = 'overview' | 'staff' | 'crm' | 'expenses' | 'suppliers';
type ModalType = 'employee' | 'customer' | 'expense' | 'supplier' | null;

const Admin: React.FC<AdminProps> = ({ 
  employees, setEmployees, 
  customers, setCustomers, 
  expenses, setExpenses,
  suppliers, setSuppliers,
  totalRevenue
}) => {
  const { t } = useSettings();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  
  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalType, setModalType] = useState<ModalType>(null);
  const [currentItem, setCurrentItem] = useState<any>(null); // Generic item holder for editing/adding

  // Account Statement Modal State
  const [selectedSupplier, setSelectedSupplier] = useState<Supplier | null>(null);

  // Helpers for calculations
  const totalExpenses = expenses.reduce((sum, e) => sum + e.amount, 0);
  const netProfit = totalRevenue - totalExpenses;

  // --- CRUD Operations ---

  const handleOpenModal = (type: ModalType, item: any = null) => {
    setModalType(type);
    if (item) {
      setCurrentItem({ ...item }); // Edit Mode
    } else {
      // Add Mode - Initialize default values
      const defaults: any = {};
      if (type === 'employee') Object.assign(defaults, { name: '', role: 'Barista', phone: '', salary: 0, shift: 'Morning' });
      if (type === 'customer') Object.assign(defaults, { name: '', phone: '', loyaltyPoints: 0, totalSpent: 0 });
      if (type === 'expense') Object.assign(defaults, { category: '', amount: 0, description: '', date: new Date() });
      if (type === 'supplier') Object.assign(defaults, { name: '', phone: '', email: '', balance: 0 });
      setCurrentItem(defaults);
    }
    setIsModalOpen(true);
  };

  const handleSave = () => {
    if (!currentItem) return;

    // 1. Employee
    if (modalType === 'employee') {
      if (currentItem.id) {
        setEmployees(employees.map(e => e.id === currentItem.id ? currentItem : e));
      } else {
        setEmployees([...employees, { ...currentItem, id: `E${Date.now()}` }]);
      }
    }
    
    // 2. Customer
    if (modalType === 'customer') {
      if (currentItem.id) {
        setCustomers(customers.map(c => c.id === currentItem.id ? currentItem : c));
      } else {
        setCustomers([...customers, { ...currentItem, id: `C${Date.now()}`, lastVisit: new Date() }]);
      }
    }

    // 3. Expense
    if (modalType === 'expense') {
      const expenseData = {
          ...currentItem,
          amount: Number(currentItem.amount),
          date: new Date(currentItem.date) // Ensure date object
      };
      if (currentItem.id) {
        setExpenses(expenses.map(e => e.id === currentItem.id ? expenseData : e));
      } else {
        setExpenses([...expenses, { ...expenseData, id: `X${Date.now()}` }]);
      }
    }

    // 4. Supplier
    if (modalType === 'supplier' && setSuppliers) {
      const supplierData = {
          ...currentItem,
          balance: Number(currentItem.balance)
      };
      if (currentItem.id) {
        setSuppliers(suppliers.map(s => s.id === currentItem.id ? supplierData : s));
      } else {
        setSuppliers([...suppliers, { ...supplierData, id: `${Date.now()}` }]);
      }
    }

    setIsModalOpen(false);
    setModalType(null);
    setCurrentItem(null);
  };

  const handleDelete = (id: string, type: ModalType) => {
    if (!confirm('هل أنت متأكد من الحذف؟')) return;
    
    if (type === 'employee') setEmployees(employees.filter(e => e.id !== id));
    if (type === 'customer') setCustomers(customers.filter(c => c.id !== id));
    if (type === 'expense') setExpenses(expenses.filter(e => e.id !== id));
    if (type === 'supplier' && setSuppliers) setSuppliers(suppliers.filter(s => s.id !== id));
  };

  // --- Render Functions ---

  const renderOverview = () => (
    <div className="space-y-6 animate-in fade-in">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <p className="text-gray-500 dark:text-gray-400 text-sm">{t('totalExpenses')}</p>
            <p className="text-2xl font-bold text-red-600 dark:text-red-400">{totalExpenses.toLocaleString()} SAR</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <p className="text-gray-500 dark:text-gray-400 text-sm">{t('netProfit')}</p>
            <p className={`text-2xl font-bold ${netProfit >= 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-600'}`}>{netProfit.toLocaleString()} SAR</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <p className="text-gray-500 dark:text-gray-400 text-sm">عدد العملاء</p>
            <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">{customers.length}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700">
            <p className="text-gray-500 dark:text-gray-400 text-sm">الموظفين</p>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{employees.length}</p>
        </div>
        </div>

        <div className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 h-80">
        <h3 className="font-bold mb-4 text-gray-700 dark:text-gray-200">الإيرادات vs المصروفات</h3>
        <ResponsiveContainer width="100%" height="100%">
            <BarChart data={[{name: 'المالية', revenue: totalRevenue, expenses: totalExpenses}]}>
                <XAxis dataKey="name" stroke="#94a3b8" />
                <YAxis stroke="#94a3b8" />
                <Tooltip contentStyle={{backgroundColor: '#1f2937', color: '#fff', border: 'none', borderRadius: '8px'}} />
                <Bar dataKey="revenue" name="الإيرادات" fill="#10b981" radius={[4,4,0,0]} barSize={60} />
                <Bar dataKey="expenses" name="المصروفات" fill="#ef4444" radius={[4,4,0,0]} barSize={60} />
            </BarChart>
        </ResponsiveContainer>
        </div>
    </div>
  );

  const renderTable = (headers: string[], data: any[], type: ModalType, renderRow: (item: any) => React.ReactNode) => (
      <div className="space-y-4 animate-in fade-in">
          <div className="flex justify-end">
              <button 
                  onClick={() => handleOpenModal(type)} 
                  className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 flex items-center gap-2"
              >
                  <Plus className="w-4 h-4" /> إضافة جديد
              </button>
          </div>
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700">
            <table className="w-full text-right">
                <thead className="bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-300">
                    <tr>
                        {headers.map((h, i) => <th key={i} className="p-4">{h}</th>)}
                        <th className="p-4">إجراءات</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                    {data.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                            {renderRow(item)}
                            <td className="p-4 flex gap-2">
                                <button 
                                    onClick={() => handleOpenModal(type, item)} 
                                    className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
                                >
                                    <Pencil className="w-4 h-4" />
                                </button>
                                <button 
                                    onClick={() => handleDelete(item.id, type)} 
                                    className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                                >
                                    <Trash2 className="w-4 h-4" />
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            {data.length === 0 && (
                <div className="p-8 text-center text-gray-400">لا توجد بيانات لعرضها</div>
            )}
          </div>
      </div>
  );

  const renderContent = () => {
    switch (activeTab) {
        case 'overview': return renderOverview();
        
        case 'staff': return renderTable(
            ['الموظف', 'الدور', 'الوردية', 'الراتب'], 
            employees, 
            'employee',
            (emp: Employee) => (
                <>
                    <td className="p-4 font-bold text-gray-800 dark:text-white">{emp.name}</td>
                    <td className="p-4"><span className="px-2 py-1 bg-indigo-100 dark:bg-indigo-900/50 text-indigo-700 dark:text-indigo-300 rounded text-xs">{emp.role}</span></td>
                    <td className="p-4 text-gray-600 dark:text-gray-300">{emp.shift}</td>
                    <td className="p-4 text-gray-600 dark:text-gray-300">{emp.salary}</td>
                </>
            )
        );

        case 'crm': return renderTable(
            ['العميل', 'الجوال', 'النقاط', 'المشتريات'],
            customers,
            'customer',
            (cust: Customer) => (
                <>
                    <td className="p-4 font-bold text-gray-800 dark:text-white">{cust.name}</td>
                    <td className="p-4 font-mono text-gray-600 dark:text-gray-400">{cust.phone}</td>
                    <td className="p-4 text-brand-600 font-bold">{cust.loyaltyPoints}</td>
                    <td className="p-4">{cust.totalSpent}</td>
                </>
            )
        );

        case 'expenses': return renderTable(
            ['البند', 'الوصف', 'التاريخ', 'المبلغ'],
            expenses,
            'expense',
            (exp: Expense) => (
                <>
                    <td className="p-4 font-bold text-gray-800 dark:text-white">{exp.category}</td>
                    <td className="p-4 text-gray-600 dark:text-gray-400">{exp.description}</td>
                    <td className="p-4 text-sm text-gray-500">{new Date(exp.date).toLocaleDateString()}</td>
                    <td className="p-4 font-bold text-red-600">{exp.amount}</td>
                </>
            )
        );

        case 'suppliers': return (
            <div className="space-y-4 animate-in fade-in">
                <div className="flex justify-end">
                    <button 
                        onClick={() => handleOpenModal('supplier')} 
                        className="bg-brand-600 text-white px-4 py-2 rounded-lg hover:bg-brand-700 flex items-center gap-2"
                    >
                        <Plus className="w-4 h-4" /> إضافة مورد جديد
                    </button>
                </div>
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700">
                    <table className="w-full text-right">
                        <thead className="bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-300">
                            <tr>
                                <th className="p-4">المورد</th>
                                <th className="p-4">رقم الهاتف</th>
                                <th className="p-4">البريد الإلكتروني</th>
                                <th className="p-4">الرصيد المستحق</th>
                                <th className="p-4">إجراءات</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                            {suppliers.map(sup => (
                                <tr key={sup.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                                    <td className="p-4 font-bold text-gray-800 dark:text-white">{sup.name}</td>
                                    <td className="p-4 text-gray-600 dark:text-gray-400">{sup.phone}</td>
                                    <td className="p-4 text-gray-500 dark:text-gray-400 text-sm">{sup.email}</td>
                                    <td className="p-4 font-bold text-orange-600 dark:text-orange-400">{sup.balance.toLocaleString()} ريال</td>
                                    <td className="p-4 flex gap-2">
                                        <button 
                                            onClick={() => setSelectedSupplier(sup)}
                                            className="text-brand-600 hover:bg-brand-50 dark:hover:bg-brand-900/20 px-3 py-1 rounded text-sm font-bold flex items-center gap-1"
                                        >
                                            <FileText className="w-4 h-4" /> كشف حساب
                                        </button>
                                        <button 
                                            onClick={() => handleOpenModal('supplier', sup)} 
                                            className="p-2 text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg"
                                        >
                                            <Pencil className="w-4 h-4" />
                                        </button>
                                        <button 
                                            onClick={() => handleDelete(sup.id, 'supplier')} 
                                            className="p-2 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    }
  };

  return (
    <div className="h-full bg-gray-50 dark:bg-gray-900 p-6 overflow-y-auto transition-colors">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold text-gray-800 dark:text-white">{t('adminDashboard')}</h2>
      </div>

      <div className="flex gap-4 mb-6 overflow-x-auto pb-2 scrollbar-hide">
         {[
            { id: 'overview', label: 'نظرة عامة', icon: Wallet },
            { id: 'staff', label: t('staffManagement'), icon: Users },
            { id: 'crm', label: t('customersCRM'), icon: UserCheck },
            { id: 'expenses', label: t('expenses'), icon: TrendingDown },
            { id: 'suppliers', label: t('suppliers'), icon: Truck },
         ].map(tab => (
            <button
               key={tab.id}
               onClick={() => setActiveTab(tab.id as AdminTab)}
               className={`flex items-center gap-2 px-5 py-3 rounded-xl transition-all font-bold whitespace-nowrap ${
                  activeTab === tab.id 
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-200 dark:shadow-none' 
                  : 'bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
               }`}
            >
               <tab.icon className="w-5 h-5" />
               {tab.label}
            </button>
         ))}
      </div>

      {renderContent()}

      {/* --- Unified Edit/Add Modal --- */}
      {isModalOpen && currentItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-gray-800 w-full max-w-lg rounded-2xl shadow-2xl p-6 border dark:border-gray-700 animate-in zoom-in-95 duration-200">
                <div className="flex justify-between items-center mb-6 border-b dark:border-gray-700 pb-4">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                        {currentItem.id ? 'تعديل بيانات' : 'إضافة جديد'}
                    </h3>
                    <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-red-500">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="space-y-4">
                    {/* Dynamic Fields based on Modal Type */}
                    
                    {/* 1. Employee Fields */}
                    {modalType === 'employee' && (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">الاسم</label>
                                <input className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" value={currentItem.name} onChange={e => setCurrentItem({...currentItem, name: e.target.value})} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">الدور الوظيفي</label>
                                    <select className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" value={currentItem.role} onChange={e => setCurrentItem({...currentItem, role: e.target.value})}>
                                        <option value="Manager">مدير</option>
                                        <option value="Cashier">كاشير</option>
                                        <option value="Barista">باريستا</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">الراتب</label>
                                    <input type="number" className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" value={currentItem.salary} onChange={e => setCurrentItem({...currentItem, salary: e.target.value})} />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">الوردية</label>
                                <select className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" value={currentItem.shift} onChange={e => setCurrentItem({...currentItem, shift: e.target.value})}>
                                    <option value="Morning">صباحي</option>
                                    <option value="Evening">مسائي</option>
                                </select>
                            </div>
                        </>
                    )}

                    {/* 2. Customer Fields */}
                    {modalType === 'customer' && (
                        <>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">اسم العميل</label>
                                <input className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" value={currentItem.name} onChange={e => setCurrentItem({...currentItem, name: e.target.value})} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">رقم الجوال</label>
                                <input className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" value={currentItem.phone} onChange={e => setCurrentItem({...currentItem, phone: e.target.value})} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">نقاط الولاء</label>
                                    <input type="number" className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" value={currentItem.loyaltyPoints} onChange={e => setCurrentItem({...currentItem, loyaltyPoints: Number(e.target.value)})} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">إجمالي المشتريات</label>
                                    <input type="number" className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" value={currentItem.totalSpent} onChange={e => setCurrentItem({...currentItem, totalSpent: Number(e.target.value)})} />
                                </div>
                            </div>
                        </>
                    )}

                    {/* 3. Expense Fields */}
                    {modalType === 'expense' && (
                        <>
                             <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">فئة المصروف</label>
                                <input className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" placeholder="كهرباء، إيجار..." value={currentItem.category} onChange={e => setCurrentItem({...currentItem, category: e.target.value})} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">المبلغ</label>
                                <input type="number" className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" value={currentItem.amount} onChange={e => setCurrentItem({...currentItem, amount: e.target.value})} />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">الوصف</label>
                                <textarea className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" value={currentItem.description} onChange={e => setCurrentItem({...currentItem, description: e.target.value})} />
                            </div>
                        </>
                    )}

                    {/* 4. Supplier Fields (New) */}
                    {modalType === 'supplier' && (
                        <>
                             <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">اسم المورد / الشركة</label>
                                <input className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" value={currentItem.name} onChange={e => setCurrentItem({...currentItem, name: e.target.value})} />
                            </div>
                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">رقم الهاتف</label>
                                    <input className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" value={currentItem.phone} onChange={e => setCurrentItem({...currentItem, phone: e.target.value})} />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">البريد الإلكتروني</label>
                                    <input className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" value={currentItem.email} onChange={e => setCurrentItem({...currentItem, email: e.target.value})} />
                                </div>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">الرصيد الافتتاحي / الحالي</label>
                                <input type="number" className="w-full p-2 border rounded-lg dark:bg-gray-700 dark:border-gray-600 dark:text-white" value={currentItem.balance} onChange={e => setCurrentItem({...currentItem, balance: e.target.value})} />
                            </div>
                        </>
                    )}

                    <div className="pt-4 flex gap-3">
                        <button onClick={handleSave} className="flex-1 bg-brand-600 text-white py-2 rounded-lg hover:bg-brand-700 font-bold flex items-center justify-center gap-2">
                            <Save className="w-4 h-4" /> حفظ البيانات
                        </button>
                        <button onClick={() => setIsModalOpen(false)} className="px-4 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600">
                            إلغاء
                        </button>
                    </div>
                </div>
            </div>
        </div>
      )}

      {/* Account Statement Modal (Preserved functionality) */}
      {selectedSupplier && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white dark:bg-gray-800 w-full max-w-2xl rounded-2xl shadow-2xl flex flex-col max-h-[90vh]">
            {/* Header */}
            <div className="p-6 border-b border-gray-100 dark:border-gray-700 flex justify-between items-start">
                <div>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-1">كشف حساب مورد</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm">{selectedSupplier.name}</p>
                <p className="text-gray-400 dark:text-gray-500 text-xs mt-1">{selectedSupplier.email} | {selectedSupplier.phone}</p>
                </div>
                <button onClick={() => setSelectedSupplier(null)} className="text-gray-400 hover:text-red-500">
                <X className="w-6 h-6" />
                </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
                <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 mb-6 border border-gray-200 dark:border-gray-600">
                <div className="flex justify-between items-center">
                    <span className="text-gray-600 dark:text-gray-300">الرصيد الحالي المستحق</span>
                    <span className="text-2xl font-bold text-brand-600 dark:text-brand-400">{selectedSupplier.balance.toLocaleString()} ريال</span>
                </div>
                </div>

                <h4 className="font-bold text-gray-800 dark:text-white mb-4 text-sm">آخر العمليات</h4>
                <div className="border border-gray-100 dark:border-gray-700 rounded-lg overflow-hidden">
                <table className="w-full text-right text-sm">
                    <thead className="bg-gray-50 dark:bg-gray-700 text-gray-500 dark:text-gray-400">
                    <tr>
                        <th className="p-3">التاريخ</th>
                        <th className="p-3">نوع العملية</th>
                        <th className="p-3">الوصف</th>
                        <th className="p-3">مدين/دائن</th>
                    </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-100 dark:divide-gray-700 bg-white dark:bg-gray-800">
                    {INITIAL_SUPPLIER_TRANSACTIONS.filter(t => t.supplierId === selectedSupplier.id).length > 0 ? (
                        INITIAL_SUPPLIER_TRANSACTIONS.filter(t => t.supplierId === selectedSupplier.id).map(trx => (
                        <tr key={trx.id}>
                            <td className="p-3 text-gray-600 dark:text-gray-300">{trx.date.toLocaleDateString('en-GB')}</td>
                            <td className="p-3">
                            <span className={`px-2 py-1 rounded text-xs font-bold ${
                                trx.type === 'INVOICE' ? 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400' : 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400'
                            }`}>
                                {trx.type === 'INVOICE' ? 'فاتورة شراء' : 'سند صرف'}
                            </span>
                            </td>
                            <td className="p-3 text-gray-600 dark:text-gray-300">
                            <div className="font-bold text-xs">{trx.reference}</div>
                            <div className="text-[10px] text-gray-400">{trx.description}</div>
                            </td>
                            <td className={`p-3 font-bold ${trx.type === 'INVOICE' ? 'text-red-600 dark:text-red-400' : 'text-green-600 dark:text-green-400'}`}>
                            {trx.type === 'INVOICE' ? '+' : '-'} {trx.amount.toLocaleString()}
                            </td>
                        </tr>
                        ))
                    ) : (
                        <tr>
                        <td colSpan={4} className="p-8 text-center text-gray-400 dark:text-gray-500 italic">لا توجد عمليات مسجلة لهذا المورد</td>
                        </tr>
                    )}
                    </tbody>
                </table>
                </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-gray-100 dark:border-gray-700 flex gap-3 bg-gray-50 dark:bg-gray-900/50 rounded-b-2xl">
                <button className="flex-1 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                <Printer className="w-4 h-4" /> طباعة
                </button>
                <button className="flex-1 bg-brand-600 text-white py-2 rounded-lg flex items-center justify-center gap-2 hover:bg-brand-700 transition-colors shadow-sm">
                <Download className="w-4 h-4" /> تحميل PDF
                </button>
            </div>

            </div>
        </div>
        )}
    </div>
  );
};

export default Admin;
