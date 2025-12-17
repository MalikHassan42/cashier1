import React from 'react';
import { DeviceType } from '../types';
import { LayoutDashboard, ShoppingCart, Package, FileText, Settings, Coffee, PieChart } from 'lucide-react';

interface LayoutProps {
  deviceType: DeviceType;
  activeTab: string;
  onTabChange: (tab: string) => void;
  children: React.ReactNode;
}

const MENU_ITEMS = [
  { id: 'pos', label: 'نقطة البيع', icon: ShoppingCart },
  { id: 'dashboard', label: 'الرئيسية', icon: LayoutDashboard },
  { id: 'reports', label: 'التقارير', icon: PieChart },
  { id: 'inventory', label: 'المخزون', icon: Package },
  { id: 'orders', label: 'الطلبات', icon: FileText },
];

const Layout: React.FC<LayoutProps> = ({ deviceType, activeTab, onTabChange, children }) => {
  const isMobile = deviceType === DeviceType.MOBILE;
  const isTablet = deviceType === DeviceType.TABLET;

  if (isMobile) {
    return (
      <div className="flex flex-col h-screen w-screen bg-gray-100">
        <div className="flex-1 overflow-hidden relative">
          {children}
        </div>
        <nav className="bg-white border-t border-gray-200 px-4 py-2 flex justify-between items-center pb-safe">
          {MENU_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`flex flex-col items-center gap-1 p-2 rounded-lg transition-colors ${
                activeTab === item.id ? 'text-brand-600 bg-brand-50' : 'text-gray-400'
              }`}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-[10px] font-bold">{item.label}</span>
            </button>
          ))}
        </nav>
      </div>
    );
  }

  return (
    <div className="flex h-screen w-screen bg-gray-100 overflow-hidden">
      {/* Sidebar */}
      <aside className={`${isTablet ? 'w-20' : 'w-64'} bg-white border-l border-gray-200 flex flex-col transition-all duration-300 z-30`}>
        <div className="h-20 flex items-center justify-center border-b border-gray-100">
           <div className="bg-brand-600 text-white p-2 rounded-xl">
             <Coffee className="w-8 h-8" />
           </div>
           {!isTablet && <span className="mr-3 font-bold text-xl text-brand-900">نظام ذكاء</span>}
        </div>

        <div className="flex-1 py-6 px-3 space-y-2">
          {MENU_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-center ${isTablet ? 'justify-center' : 'justify-start'} gap-3 p-3 rounded-xl transition-all ${
                activeTab === item.id 
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-200' 
                  : 'text-gray-500 hover:bg-gray-50'
              }`}
            >
              <item.icon className={`w-6 h-6 ${activeTab === item.id ? 'text-white' : 'text-gray-400'}`} />
              {!isTablet && <span className="font-medium">{item.label}</span>}
            </button>
          ))}
        </div>

        <div className="p-4 border-t border-gray-100">
          <button className={`w-full flex items-center ${isTablet ? 'justify-center' : 'justify-start'} gap-3 p-3 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-50`}>
            <Settings className="w-6 h-6" />
            {!isTablet && <span>الإعدادات</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-hidden relative shadow-inner">
        {children}
      </main>
    </div>
  );
};

export default Layout;