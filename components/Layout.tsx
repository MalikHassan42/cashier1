import React, { useState, useEffect } from 'react';
import { DeviceType } from '../types';
import { LayoutDashboard, ShoppingCart, Package, FileText, Settings, Coffee, PieChart, Briefcase, Menu, X, LogOut, ChevronRight, ChevronLeft } from 'lucide-react';
import { useSettings } from '../contexts/SettingsContext';

interface LayoutProps {
  deviceType: DeviceType;
  activeTab: string;
  onTabChange: (tab: string) => void;
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ deviceType, activeTab, onTabChange, children }) => {
  const { t, language } = useSettings();
  const isMobile = deviceType === DeviceType.MOBILE;
  
  // State for the menu (Open/Closed for Mobile, Expanded/Collapsed for Desktop)
  const [isMenuOpen, setIsMenuOpen] = useState(!isMobile);

  // Close mobile menu automatically when tab changes
  useEffect(() => {
    if (isMobile) {
      setIsMenuOpen(false);
    }
  }, [activeTab, isMobile]);

  const MENU_ITEMS = [
    { id: 'pos', label: t('pos'), icon: ShoppingCart },
    { id: 'dashboard', label: t('dashboard'), icon: LayoutDashboard },
    { id: 'reports', label: t('reports'), icon: PieChart },
    { id: 'admin', label: t('admin'), icon: Briefcase },
    { id: 'inventory', label: t('inventory'), icon: Package },
    { id: 'orders', label: t('orders'), icon: FileText },
  ];

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  return (
    <div className="flex h-screen w-screen bg-gray-50 dark:bg-gray-900 overflow-hidden transition-colors relative" dir={language === 'ar' ? 'rtl' : 'ltr'}>
      
      {/* --- 1. Top Header Bar (Contains the Hamburger Button) --- */}
      <header className="fixed top-0 right-0 left-0 h-16 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 shadow-sm z-40 flex items-center justify-between px-4 transition-colors">
        <div className="flex items-center gap-4">
          <button 
            onClick={toggleMenu}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-300 transition-colors"
          >
            <Menu className="w-6 h-6" />
          </button>
          
          <div className="flex items-center gap-2">
            <div className="bg-brand-600 text-white p-1.5 rounded-lg">
               <Coffee className="w-5 h-5" />
            </div>
            <span className="font-bold text-lg text-brand-900 dark:text-brand-100 tracking-wide">{t('systemName')}</span>
          </div>
        </div>

        <div className="flex items-center gap-3">
          {/* Settings Button in Header */}
          <button 
             onClick={() => onTabChange('settings')}
             className={`p-2 rounded-lg transition-colors ${activeTab === 'settings' ? 'bg-brand-50 text-brand-600' : 'text-gray-500 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-700'}`}
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* --- 2. Sidebar (Popup/Collapsible) --- */}
      
      {/* Mobile Backdrop */}
      {isMobile && isMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm transition-opacity"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      <aside 
        className={`
          fixed top-16 bottom-0 z-50 bg-white dark:bg-gray-800 border-l border-r border-gray-200 dark:border-gray-700 
          transition-all duration-300 ease-in-out shadow-xl flex flex-col
          ${language === 'ar' ? 'right-0' : 'left-0'}
          ${isMobile 
            ? (isMenuOpen ? 'translate-x-0 w-64' : (language === 'ar' ? 'translate-x-full' : '-translate-x-full') + ' w-64') 
            : (isMenuOpen ? 'w-64' : 'w-20') // Desktop: Fold/Unfold
          }
        `}
      >
        {/* Menu Items */}
        <div className="flex-1 py-4 px-2 space-y-1 overflow-y-auto">
          {MENU_ITEMS.map(item => (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`
                w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 group
                ${activeTab === item.id 
                  ? 'bg-brand-600 text-white shadow-lg shadow-brand-200 dark:shadow-none' 
                  : 'text-gray-500 dark:text-gray-400 hover:bg-gray-50 dark:hover:bg-gray-700'
                }
                ${!isMenuOpen && !isMobile ? 'justify-center' : ''} 
              `}
              title={!isMenuOpen && !isMobile ? item.label : ''}
            >
              <item.icon className={`w-6 h-6 flex-shrink-0 ${activeTab === item.id ? 'text-white' : 'group-hover:text-brand-600 dark:group-hover:text-brand-400'}`} />
              
              {/* Text Label - Hidden when folded on Desktop */}
              <span className={`font-medium whitespace-nowrap transition-opacity duration-200 ${
                !isMenuOpen && !isMobile ? 'opacity-0 w-0 hidden' : 'opacity-100'
              }`}>
                {item.label}
              </span>
            </button>
          ))}
        </div>

        {/* Footer of Sidebar */}
        <div className="p-4 border-t border-gray-100 dark:border-gray-700">
           <div className={`flex items-center gap-3 ${!isMenuOpen && !isMobile ? 'justify-center' : ''}`}>
              <div className="w-8 h-8 rounded-full bg-gray-200 dark:bg-gray-600 flex items-center justify-center text-gray-600 dark:text-gray-300 font-bold text-xs">
                AD
              </div>
              <div className={`overflow-hidden transition-all ${!isMenuOpen && !isMobile ? 'w-0 opacity-0' : 'w-auto opacity-100'}`}>
                <p className="text-sm font-bold text-gray-800 dark:text-white truncate">Admin User</p>
                <p className="text-xs text-gray-500 truncate">Manager</p>
              </div>
           </div>
        </div>
      </aside>

      {/* --- 3. Main Content Area --- */}
      <main 
        className={`
          flex-1 flex flex-col h-full pt-16 transition-all duration-300
          ${!isMobile ? (isMenuOpen ? (language === 'ar' ? 'mr-64' : 'ml-64') : (language === 'ar' ? 'mr-20' : 'ml-20')) : ''}
        `}
      >
        <div className="flex-1 overflow-hidden relative">
          {children}
        </div>
      </main>

    </div>
  );
};

export default Layout;
